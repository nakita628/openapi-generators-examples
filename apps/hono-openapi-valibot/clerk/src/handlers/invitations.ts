import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  DeletedObjectResponse,
  InvitationListResponse,
  InvitationResponse,
  InvitationRevokedResponse,
} from '../components'

export const invitationsHandler = new Hono()
  .get(
    '/invitations',
    describeRoute({
      summary: 'List all invitations',
      description:
        'Returns non-revoked invitations for your application, sorted by creation date.\nWithout `limit`, `offset` or `paginated=true`, returns at most 500 invitations.',
      operationId: 'ListInvitations',
      tags: ['Invitations'],
      responses: { '200': InvitationListResponse },
    }),
    validator(
      'query',
      v.object({
        status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
        query: v.optional(v.string()),
        email_address: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.string(), '-created_at'),
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations',
    describeRoute({
      operationId: 'CreateInvitation',
      summary: 'Create an invitation',
      description:
        'Creates a new invitation for the given email address and sends the invitation email.\nKeep in mind that you cannot create an invitation if there is already one for the given email address.\nAlso, trying to create an invitation for an email address that already exists in your application will result to an error.',
      tags: ['Invitations'],
      responses: {
        '200': InvitationResponse,
        '400': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      v.strictObject({
        email_address: v.pipe(
          v.string(),
          v.description('The email address the invitation will be sent to'),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
            ),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
            ),
          ),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          ),
        ),
        ignore_existing: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          ),
        ),
        expires_in_days: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
            v.description(
              'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
            ),
          ),
        ),
        template_slug: v.optional(
          v.pipe(
            v.picklist(['invitation', 'waitlist_invitation']),
            v.description('The slug of the email template to use for the invitation email.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/bulk',
    describeRoute({
      operationId: 'CreateBulkInvitations',
      summary: 'Create multiple invitations',
      description:
        'Use this API operation to create multiple invitations for the provided email addresses. You can choose to send the\ninvitations as emails by setting the `notify` parameter to `true`. There cannot be an existing invitation for any\nof the email addresses you provide unless you set `ignore_existing` to `true` for specific email addresses. Please\nnote that there must be no existing user for any of the email addresses you provide, and this rule cannot be bypassed.\n\nThis endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.',
      tags: ['Invitations'],
      responses: {
        '200': InvitationListResponse,
        '400': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      v.pipe(
        v.array(
          v.strictObject({
            email_address: v.pipe(
              v.string(),
              v.description('The email address the invitation will be sent to'),
            ),
            public_metadata: v.optional(
              v.pipe(
                v.nullable(v.any()),
                v.description(
                  "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
                ),
              ),
            ),
            redirect_url: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
                ),
              ),
            ),
            notify: v.pipe(
              v.optional(v.nullable(v.boolean()), true),
              v.description(
                'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
              ),
            ),
            ignore_existing: v.pipe(
              v.optional(v.nullable(v.boolean()), false),
              v.description(
                "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
              ),
            ),
            expires_in_days: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
                v.description(
                  'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
                ),
              ),
            ),
            template_slug: v.pipe(
              v.optional(v.picklist(['invitation', 'waitlist_invitation']), 'invitation'),
              v.description('The slug of the email template to use for the invitation email.'),
            ),
          }),
        ),
        v.minLength(1),
        v.maxLength(10),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invitations/:invitation_id',
    describeRoute({
      operationId: 'DeleteInvitation',
      summary: 'Delete an invitation',
      description:
        'Permanently deletes the given invitation and the copies of the invitation email Clerk stored for its recipient.\nUnlike revoking, deleting removes the invitation record itself, which helps honor a data erasure request from someone who was invited but never signed up.\nOther records that contain the same email address, such as users or organization invitations, are not affected.\nInvitations of any status can be deleted.',
      tags: ['Invitations'],
      responses: { '200': DeletedObjectResponse, '404': ResourceNotFoundResponse },
    }),
    validator('param', v.object({ invitation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invitations/:invitation_id/revoke',
    describeRoute({
      operationId: 'RevokeInvitation',
      summary: 'Revokes an invitation',
      description:
        "Revokes the given invitation.\nRevoking an invitation will prevent the user from using the invitation link that was sent to them.\nHowever, it doesn't prevent the user from signing up if they follow the sign up flow.\nOnly active (i.e. non-revoked) invitations can be revoked.",
      tags: ['Invitations'],
      responses: {
        '200': InvitationRevokedResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', v.object({ invitation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
