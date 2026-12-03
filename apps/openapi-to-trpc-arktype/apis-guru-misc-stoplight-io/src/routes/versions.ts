import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const versionsRouter = t.router({
  postVersionsPublishAnon: t.procedure
    .input(type({ 'specData?': type(type({})).or('string'), 'url?': 'string' }))
    .output(type({ url: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionsVersionIdExportFormat: t.procedure
    .input(
      type({
        versionId: 'string',
        format:
          "'oas.json' | 'oas.yaml' | 'raml08.yaml' | 'raml10.yaml' | 'stoplight.json' | 'stoplight.yaml'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVersionsVersionIdImport: t.procedure
    .input(
      type({
        versionId: 'string',
        'options?': type({
          'removeExtraEndpoints?': type('boolean').describe('Default: false.'),
          'removeExtraSchemas?': type('boolean').describe('Default: false.'),
          'removeExtraTextSections?': type('boolean').describe('Default: false.'),
          'removeExtraTraits?': type('boolean').describe('Default: false.'),
        }),
        'specData?': type(type({})).or('string'),
        'url?': 'string',
      }),
    )
    .output(
      type({
        data: type({
          endpointCount: 'number',
          format: "'RAML08' | 'RAML10' | 'SWAGGER' | 'STOPLIGHTX'",
          projectId: 'string',
          schemaCount: 'number',
          testCount: 'number',
          textSectionCount: 'number',
          traitCount: 'number',
          versionId: 'string',
          workspaceId: 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionsVersionIdPublish: t.procedure
    .input(type({ versionId: 'string' }))
    .output(type({ 'customDomain?': 'string', url: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVersionsVersionIdUnpublish: t.procedure
    .input(type({ versionId: 'string' }))
    .output(type({ 'data?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
