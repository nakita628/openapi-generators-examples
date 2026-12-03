import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  ConflictResponse,
  DeletedObjectResponse,
  WaitlistEntriesResponse,
  WaitlistEntryResponse,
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

export const waitlistEntriesHandler = new Hono()
  .get(
    '/waitlist_entries',
    describeRoute({
      operationId: 'ListWaitlistEntries',
      summary: 'List all waitlist entries',
      description:
        'Retrieve a list of waitlist entries for the instance.\nEntries are ordered by creation date in descending order by default.\nSupports filtering by email address or status and pagination with limit and offset parameters.',
      tags: ['Waitlist Entries'],
      responses: { '200': WaitlistEntriesResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          query: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('invited'),
              Type.Literal('completed'),
              Type.Literal('rejected'),
            ]),
          ),
          order_by: Type.Optional(Type.String({ default: '-created_at' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries',
    describeRoute({
      operationId: 'CreateWaitlistEntry',
      summary: 'Create a waitlist entry',
      description:
        'Creates a new waitlist entry for the given email address.\nIf the email address is already on the waitlist, no new entry will be created and the existing waitlist entry will be returned.',
      tags: ['Waitlist Entries'],
      responses: {
        '200': WaitlistEntryResponse,
        '400': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email_address: Type.String({ description: 'The email address to add to the waitlist' }),
          notify: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
                default: true,
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/waitlist_entries/:waitlist_entry_id',
    describeRoute({
      operationId: 'DeleteWaitlistEntry',
      summary: 'Delete a pending waitlist entry',
      description: 'Delete a pending waitlist entry.',
      tags: ['Waitlist Entries'],
      responses: {
        '200': DeletedObjectResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ waitlist_entry_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/invite',
    describeRoute({
      operationId: 'InviteWaitlistEntry',
      summary: 'Invite a waitlist entry',
      description: 'Send an invite to the email address in a waitlist entry.',
      tags: ['Waitlist Entries'],
      responses: {
        '200': WaitlistEntryResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ waitlist_entry_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/reject',
    describeRoute({
      operationId: 'RejectWaitlistEntry',
      summary: 'Reject a waitlist entry',
      description: 'Reject a waitlist entry.',
      tags: ['Waitlist Entries'],
      responses: {
        '200': WaitlistEntryResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ waitlist_entry_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
