import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
  CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
  CustomtemplatesFileResponseSchema,
  PortainerCustomTemplatePlatformSchema,
  PortainerCustomTemplateSchema,
  PortainerCustomTemplateVariableDefinitionSchema,
  PortainerStackTypeSchema,
} from '../components'

const t = initTRPC.create()

export const customTemplatesRouter = t.router({
  getCustomTemplates: t.procedure
    .input(type({ type: type('1 | 2 | 3').array(), 'edge?': 'boolean' }))
    .output(type(PortainerCustomTemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomTemplatesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PortainerCustomTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomTemplatesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'ComposeFilePathInRepository?': type('string').describe(
          'Path to the Stack file inside the Git repository',
        ),
        Description: type('string').describe('Description of the template'),
        'EdgeTemplate?': type('boolean').describe(
          'EdgeTemplate indicates if this template purpose for Edge Stack',
        ),
        FileContent: type('string').describe('Content of stack file'),
        'IsComposeFormat?': type('boolean').describe(
          'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
        ),
        'Logo?': type('string').describe("URL of the template's logo"),
        'Note?': type('string').describe(
          'A note that will be displayed in the UI. Supports HTML content',
        ),
        'Platform?': PortainerCustomTemplatePlatformSchema.describe(
          "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
        ),
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
        ),
        'RepositoryReferenceName?': type('string').describe(
          'Reference name of a Git repository hosting the Stack file',
        ),
        'RepositoryURL?': type('string').describe(
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        ),
        Title: type('string').describe('Title of the template'),
        Type: PortainerStackTypeSchema.describe(
          'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
        ),
        'Variables?': type(PortainerCustomTemplateVariableDefinitionSchema)
          .array()
          .describe('Definitions of variables in the stack file'),
      }),
    )
    .output(PortainerCustomTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomTemplatesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomTemplatesIdFile: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CustomtemplatesFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomTemplatesIdGitFetch: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CustomtemplatesFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomTemplatesCreateFile: t.procedure.output(PortainerCustomTemplateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCustomTemplatesCreateRepository: t.procedure
    .input(CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema)
    .output(PortainerCustomTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomTemplatesCreateString: t.procedure
    .input(CustomtemplatesCustomTemplateFromFileContentPayloadSchema)
    .output(PortainerCustomTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
