import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CounterSchema,
  ImportJobSchema,
  MetadataSchema,
  SecretRefSchema,
  ServiceRefSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(type({ 'page?': 'number.integer', 'size?': 'number.integer', 'name?': 'string' }))
    .output(type(ImportJobSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
    .input(ImportJobSchema)
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsCount: t.procedure.output(CounterSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getJobsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ImportJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsId: t.procedure
    .input(
      type({
        id: 'string',
        'active?': type('boolean').describe(
          'Whether this ImportJob is active (ie. scheduled for execution)',
        ),
        'createdDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Creation date for this ImportJob'),
        'etag?': type('string').describe(
          'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
        ),
        'frequency?': type('string').describe('Reserved for future usage'),
        'lastImportDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date last import was done'),
        'lastImportError?': type('string').describe('Error message of last import (if any)'),
        'mainArtifact?': type('boolean').describe(
          'Flag telling if considered as primary or secondary artifact. Default to `true`',
        ),
        'metadata?': MetadataSchema.describe('Metadata of ImportJob'),
        name: type('string').describe('Unique distinct name of this ImportJob'),
        'repositoryDisableSSLValidation?': type('boolean').describe(
          'Whether to disable SSL certificate verification when checking repository',
        ),
        repositoryUrl: type('string').describe('URL of mocks and tests repository artifact'),
        'secretRef?': SecretRefSchema.describe(
          'Reference of a Secret to used when checking repository',
        ),
        'serviceRefs?': type(ServiceRefSchema)
          .array()
          .describe('References of Services discovered when checking repository'),
      }),
    )
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putJobsIdActivate: t.procedure
    .input(type({ id: 'string' }))
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsIdStart: t.procedure
    .input(type({ id: 'string' }))
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsIdStop: t.procedure
    .input(type({ id: 'string' }))
    .output(ImportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
