import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PortainerAutoUpdateSettingsSchema,
  PortainerPairSchema,
  PortainerStackSchema,
  StacksCreateKubernetesStackResponseSchema,
  StacksStackFileResponseSchema,
  StacksStackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const stacksRouter = t.router({
  getStacks: t.procedure.input(type({ 'filters?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStacksId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(StacksStackResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'endpointId?': 'number.integer',
        'Env?': type(PortainerPairSchema)
          .array()
          .describe('A list of environment(endpoint) variables used during stack deployment'),
        'Prune?': type('boolean').describe('Prune services that are no longer referenced'),
        'PullImage?': type('boolean').describe(
          'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
        ),
        'RepullImageAndRedeploy?': type('boolean').describe(
          'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
        ),
        'StackFileContent?': type('string').describe('New content of the Stack file'),
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksId: t.procedure
    .input(type({ id: 'number.integer', 'external?': 'boolean', endpointId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksIdAssociate: t.procedure
    .input(
      type({
        id: 'number.integer',
        endpointId: 'number.integer',
        swarmId: 'number.integer',
        orphanedRunning: 'boolean',
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStacksIdFile: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(StacksStackFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdGit: t.procedure
    .input(
      type({
        id: 'number.integer',
        'endpointId?': 'number.integer',
        'AdditionalFiles?': 'string[]',
        'AutoUpdate?': PortainerAutoUpdateSettingsSchema,
        'ConfigFilePath?': 'string',
        'Env?': type(PortainerPairSchema).array(),
        'Prune?': 'boolean',
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: use SourceID instead. Password used in basic authentication.',
        ),
        'RepositoryReferenceName?': 'string',
        'RepositoryURL?': type('string').describe(
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: use SourceID instead. Username used in basic authentication.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
        ),
      }),
    )
    .output(StacksStackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStacksIdGitRedeploy: t.procedure
    .input(
      type({
        id: 'number.integer',
        'endpointId?': 'number.integer',
        'Env?': type(PortainerPairSchema).array(),
        'Prune?': 'boolean',
        'PullImage?': type('boolean').describe(
          'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
        ),
        'RepositoryAuthentication?': type('boolean').describe(
          'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
        ),
        'RepositoryReferenceName?': 'string',
        'RepositoryUsername?': 'string',
        'RepullImageAndRedeploy?': type('boolean').describe(
          'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
        ),
        'StackName?': 'string',
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdMigrate: t.procedure
    .input(
      type({
        id: 'number.integer',
        EndpointID: type('number.integer').describe(
          'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
        ),
        'Name?': type('string').describe('If provided will rename the migrated stack'),
        'SwarmID?': type('string').describe(
          'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
        ),
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdStart: t.procedure
    .input(type({ id: 'number.integer', endpointId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksIdStop: t.procedure
    .input(type({ id: 'number.integer', endpointId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesRepository: t.procedure
    .input(
      type({
        endpointId: 'number.integer',
        'AdditionalFiles?': 'string[]',
        'AutoUpdate?': PortainerAutoUpdateSettingsSchema,
        'ComposeFormat?': 'boolean',
        'ManifestFile?': 'string',
        'Namespace?': 'string',
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: use SourceID instead. Password used in basic authentication.',
        ),
        'RepositoryReferenceName?': type('string').describe(
          'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
        ),
        'RepositoryURL?': type('string').describe(
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: use SourceID instead. Username used in basic authentication.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        'StackName?': 'string',
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        ),
      }),
    )
    .output(StacksCreateKubernetesStackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesString: t.procedure
    .input(
      type({
        endpointId: 'number.integer',
        'ComposeFormat?': 'boolean',
        'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
        'Namespace?': 'string',
        'StackFileContent?': 'string',
        'StackName?': 'string',
      }),
    )
    .output(StacksCreateKubernetesStackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateKubernetesUrl: t.procedure
    .input(
      type({
        endpointId: 'number.integer',
        'ComposeFormat?': 'boolean',
        'ManifestURL?': 'string',
        'Namespace?': 'string',
        'StackName?': 'string',
      }),
    )
    .output(StacksCreateKubernetesStackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneFile: t.procedure
    .input(type({ endpointId: 'number.integer' }))
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneRepository: t.procedure
    .input(
      type({
        endpointId: 'number.integer',
        'AdditionalFiles?': type('string[]').describe(
          'Applicable when deploying with multiple stack files',
        ),
        'AutoUpdate?': PortainerAutoUpdateSettingsSchema.describe(
          'Optional GitOps update configuration',
        ),
        'ComposeFile?': type('string').describe('Path to the Stack file inside the Git repository'),
        'Env?': type(PortainerPairSchema)
          .array()
          .describe('A list of environment variables used during stack deployment'),
        'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
        Name: type('string').describe('Name of the stack'),
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: use SourceID instead. Password used in basic authentication.',
        ),
        'RepositoryReferenceName?': type('string').describe(
          'Reference name of a Git repository hosting the Stack file',
        ),
        'RepositoryURL?': type('string').describe(
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: use SourceID instead. Username used in basic authentication.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        ),
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateStandaloneString: t.procedure
    .input(
      type({
        endpointId: 'number.integer',
        'Env?': type(PortainerPairSchema)
          .array()
          .describe('A list of environment variables used during stack deployment'),
        'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
        Name: type('string').describe('Name of the stack'),
        StackFileContent: type('string').describe('Content of the Stack file'),
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmFile: t.procedure
    .input(type({ endpointId: 'number.integer' }))
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmRepository: t.procedure
    .input(
      type({
        endpointId: 'number.integer',
        'AdditionalFiles?': type('string[]').describe(
          'Applicable when deploying with multiple stack files',
        ),
        'AutoUpdate?': PortainerAutoUpdateSettingsSchema.describe(
          'Optional GitOps update configuration',
        ),
        'ComposeFile?': type('string').describe('Path to the Stack file inside the Git repository'),
        'Env?': type(PortainerPairSchema)
          .array()
          .describe('A list of environment variables used during stack deployment'),
        'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
        Name: type('string').describe('Name of the stack'),
        'RepositoryAuthentication?': type('boolean').describe(
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        ),
        'RepositoryPassword?': type('string').describe(
          'Deprecated: use SourceID instead. Password used in basic authentication.',
        ),
        'RepositoryReferenceName?': type('string').describe(
          'Reference name of a Git repository hosting the Stack file',
        ),
        'RepositoryURL?': type('string').describe(
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        ),
        'RepositoryUsername?': type('string').describe(
          'Deprecated: use SourceID instead. Username used in basic authentication.',
        ),
        'SourceID?': type('number.integer').describe(
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        ),
        SwarmID: type('string').describe('Swarm cluster identifier'),
        'TLSSkipVerify?': type('boolean').describe(
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        ),
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksCreateSwarmString: t.procedure
    .input(
      type({
        endpointId: 'number.integer',
        'Env?': type(PortainerPairSchema)
          .array()
          .describe('A list of environment variables used during stack deployment'),
        'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
        Name: type('string').describe('Name of the stack'),
        StackFileContent: type('string').describe('Content of the Stack file'),
        SwarmID: type('string').describe('Swarm cluster identifier'),
      }),
    )
    .output(PortainerStackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksNameName: t.procedure
    .input(type({ name: 'string', 'external?': 'boolean', endpointId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksWebhooksWebhookID: t.procedure.input(type({ webhookID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
