import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApplicationOutputSchema,
  ApplicationSchema,
  ApplicationSearchSchema,
  DeploymentOutputSchema,
  NameSearchSchema,
} from '../components'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  postApplications: t.procedure
    .input(ApplicationSchema)
    .output(ApplicationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsAppId: t.procedure
    .input(type({ appId: 'string' }))
    .output(ApplicationOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsAppId: t.procedure
    .input(
      type({
        appId: 'string',
        name: type('string').describe('The name of the app.'),
        'url?': type('string').describe(
          'The URL by which the app is accessed, this must be URL encoded.',
        ),
      }),
    )
    .output(ApplicationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsAppId: t.procedure
    .input(type({ appId: 'string' }))
    .output(ApplicationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdUnpublish: t.procedure.input(type({ appId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApplicationsAppIdPublish: t.procedure
    .input(type({ appId: 'string' }))
    .output(DeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdImport: t.procedure.input(type({ appId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApplicationsAppIdExport: t.procedure
    .input(
      type({
        appId: 'string',
        encryptPassword: type('string').describe(
          'An optional password used to encrypt the export.',
        ),
        excludeRows: type('boolean').describe(
          'Set whether the internal table rows should be excluded from the export.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsSearch: t.procedure
    .input(NameSearchSchema)
    .output(ApplicationSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
