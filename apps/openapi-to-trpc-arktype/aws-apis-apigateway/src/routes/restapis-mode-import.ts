import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RestApiSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const restapisModeImportRouter = t.router({
  postRestapisModeImport: t.procedure
    .input(
      type({
        'failonwarnings?': 'boolean',
        'parameters?': type({ '[string]': StringSchema }),
        mode: "'import'",
        body: type('string').describe(
          'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        ),
      }),
    )
    .output(RestApiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
