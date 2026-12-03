import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  getApplicationsApplicationIdAuthorizations: t.procedure
    .input(type({ applicationId: 'string.uuid' }))
    .output(
      type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
      ).and(
        type({
          '_embedded?': type(
            type({
              'activity?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('name of the activity'),
              'allowedRoles?': type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('description of the role'),
                  'id?': type('string.uuid')
                    .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                    .describe('The unique identifier of an object (GUID/UUID)'),
                }),
              )
                .array()
                .describe(
                  'Authorization is done based on a OR principle. The user has to have one of the listed roles the have access to the activity.',
                ),
              'displayName?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('description of the activity'),
              'id?': type('string.uuid')
                .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                .describe('The unique identifier of an object (GUID/UUID)'),
              'requiredEmployerModules?': type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('description of the authorization (recht in loket)'),
                  'id?': type('string.uuid')
                    .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                    .describe('The unique identifier of an object (GUID/UUID)'),
                }),
              )
                .array()
                .describe(
                  'Authorization is done based on a OR principle. The employer has to have one of the listed modules the have access to the activity.',
                ),
              'requiredUserAuthorizations?': type(
                type({
                  'availableForEmployerUser?': type('boolean').describe(
                    'Indicates if the authorization is available for an employer user',
                  ),
                  'description?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('description of the authorization (recht in loket)'),
                  'id?': type('string.uuid')
                    .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                    .describe('The unique identifier of an object (GUID/UUID)'),
                }),
              )
                .array()
                .describe(
                  'Authorization is done based on a OR principle. The user has to have one of the listed authorizations the have access to the activity.',
                ),
            }),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdLogo: t.procedure
    .input(type({ applicationId: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
