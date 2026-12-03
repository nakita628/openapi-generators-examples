import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HmacKeyMetadataSchema,
  HmacKeySchema,
  HmacKeysMetadataSchema,
  ServiceAccountSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsProjectIdHmacKeys: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        projectId: 'string',
        'maxResults?': 'number.integer >= 0',
        'pageToken?': 'string',
        'serviceAccountEmail?': 'string',
        'showDeletedKeys?': 'boolean',
        'userProject?': 'string',
      }),
    )
    .output(HmacKeysMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdHmacKeys: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        projectId: 'string',
        serviceAccountEmail: 'string',
        'userProject?': 'string',
      }),
    )
    .output(HmacKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        projectId: 'string',
        accessId: 'string',
        'userProject?': 'string',
      }),
    )
    .output(HmacKeyMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        projectId: 'string',
        accessId: 'string',
        'userProject?': 'string',
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the HMAC key.'),
        'id?': type('string').describe(
          'The ID of the HMAC key, including the Project ID and the Access ID.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
        ),
        'selfLink?': type('string').describe('The link to this resource.'),
        'serviceAccountEmail?': type('string').describe(
          "The email address of the key's associated service account.",
        ),
        'state?': type('string').describe(
          'The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.',
        ),
        'timeCreated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the HMAC key in RFC 3339 format.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The last modification time of the HMAC key metadata in RFC 3339 format.'),
      }),
    )
    .output(HmacKeyMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        projectId: 'string',
        accessId: 'string',
        'userProject?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdServiceAccount: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        projectId: 'string',
        'userProject?': 'string',
      }),
    )
    .output(ServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
