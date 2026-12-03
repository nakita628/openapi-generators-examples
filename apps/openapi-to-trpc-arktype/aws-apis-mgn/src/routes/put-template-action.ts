import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SsmExternalParameterSchema,
  SsmParameterStoreParametersSchema,
  TemplateActionDocumentSchema,
} from '../components'

const t = initTRPC.create()

export const PutTemplateActionRouter = t.router({
  postPutTemplateAction: t.procedure
    .input(
      type({
        actionID: type('string')
          .and(/[0-9a-zA-Z]$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Template post migration custom action ID.'),
        actionName: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Template post migration custom action name.'),
        'active?': type('boolean').describe('Template post migration custom action active status.'),
        'category?': type(
          "'DISASTER_RECOVERY' | 'OPERATING_SYSTEM' | 'LICENSE_AND_SUBSCRIPTION' | 'VALIDATION' | 'OBSERVABILITY' | 'SECURITY' | 'NETWORKING' | 'CONFIGURATION' | 'BACKUP' | 'OTHER'",
        ).describe('Template post migration custom action category.'),
        'description?': type('string')
          .and(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Template post migration custom action description.'),
        documentIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Template post migration custom action document identifier.'),
        'documentVersion?': type('string')
          .and(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
          .describe('Template post migration custom action document version.'),
        'externalParameters?': type({ '[string]': SsmExternalParameterSchema }).describe(
          'Template post migration custom action external parameters.',
        ),
        launchConfigurationTemplateID: type('string')
          .and(/^lct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Launch configuration template ID.'),
        'mustSucceedForCutover?': type('boolean').describe(
          'Template post migration custom action must succeed for cutover.',
        ),
        'operatingSystem?': type('string')
          .and(/^(linux|windows)$/)
          .describe('Operating system eligible for this template post migration custom action.'),
        order: type('number.integer >= 1001 & number.integer <= 10000').describe(
          'Template post migration custom action order.',
        ),
        'parameters?': type({ '[string]': SsmParameterStoreParametersSchema }).describe(
          'Template post migration custom action parameters.',
        ),
        'timeoutSeconds?': type('number.integer >= 1').describe(
          'Template post migration custom action timeout in seconds.',
        ),
      }),
    )
    .output(TemplateActionDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
