import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  DeletedObjectResponse,
  InvitationListResponse,
  InvitationResponse,
  InvitationRevokedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('accepted'),
              Type.Literal('revoked'),
              Type.Literal('expired'),
            ]),
          ),
          query: Type.Optional(Type.String()),
          email_address: Type.Optional(Type.Array(Type.String())),
          order_by: Type.Optional(Type.String({ default: '-created_at' })),
          paginated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            email_address: Type.String({
              description: 'The email address the invitation will be sent to',
            }),
            public_metadata: Type.Optional(
              Type.Any({
                description:
                  "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
              }),
            ),
            redirect_url: Type.Optional(
              Type.String({
                description:
                  "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
              }),
            ),
            notify: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
                  default: true,
                }),
                Type.Null(),
              ]),
            ),
            ignore_existing: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
                  default: false,
                }),
                Type.Null(),
              ]),
            ),
            expires_in_days: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 365,
                  description:
                    'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
                }),
                Type.Null(),
              ]),
            ),
            template_slug: Type.Optional(
              Type.Union([Type.Literal('invitation'), Type.Literal('waitlist_invitation')], {
                description: 'The slug of the email template to use for the invitation email.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
      toStandardSchemaV1(
        Type.Array(
          Type.Object(
            {
              email_address: Type.String({
                description: 'The email address the invitation will be sent to',
              }),
              public_metadata: Type.Optional(
                Type.Union([
                  Type.Any({
                    description:
                      "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
                  }),
                  Type.Null(),
                ]),
              ),
              redirect_url: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
                  }),
                  Type.Null(),
                ]),
              ),
              notify: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description:
                      'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
                    default: true,
                  }),
                  Type.Null(),
                ]),
              ),
              ignore_existing: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description:
                      "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
                    default: false,
                  }),
                  Type.Null(),
                ]),
              ),
              expires_in_days: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    maximum: 365,
                    description:
                      'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
                  }),
                  Type.Null(),
                ]),
              ),
              template_slug: Type.Optional(
                Type.Union([Type.Literal('invitation'), Type.Literal('waitlist_invitation')], {
                  description: 'The slug of the email template to use for the invitation email.',
                  default: 'invitation',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          { minItems: 1, maxItems: 10 },
        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ invitation_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ invitation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
