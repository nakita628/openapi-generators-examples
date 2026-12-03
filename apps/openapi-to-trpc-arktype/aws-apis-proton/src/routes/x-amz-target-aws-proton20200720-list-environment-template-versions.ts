import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListEnvironmentTemplateVersionsOutputSchema,
  ResourceNameSchema,
  TemplateVersionPartSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentTemplateVersions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'majorVersion?': type(TemplateVersionPartSchema).and(
          type('unknown').describe(
            '<p>To view a list of minor of versions under a major version of an environment template, include <code>major Version</code>.</p> <p>To view a list of major versions of an environment template, <i>exclude</i> <code>major Version</code>.</p>',
          ),
        ),
        templateName: type(ResourceNameSchema).and(
          type('unknown').describe('The name of the environment template.'),
        ),
      }),
    )
    .output(ListEnvironmentTemplateVersionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
