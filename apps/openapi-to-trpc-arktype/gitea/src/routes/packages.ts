import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PackageFileSchema, PackageSchema } from '../components'

const t = initTRPC.create()

export const packagesRouter = t.router({
  getPackagesOwner: t.procedure
    .input(
      type({
        owner: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'type?': type.enumerated(
          'alpine',
          'arch',
          'cargo',
          'chef',
          'composer',
          'conan',
          'conda',
          'container',
          'cran',
          'debian',
          'generic',
          'go',
          'helm',
          'maven',
          'npm',
          'nuget',
          'pub',
          'pypi',
          'rpm',
          'rubygems',
          'swift',
          'terraform',
          'terraform-module',
          'vagrant',
        ),
        'q?': 'string',
      }),
    )
    .output(type(PackageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeName: t.procedure
    .input(
      type({
        owner: 'string',
        type: 'string',
        name: 'string',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(PackageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesOwnerTypeName: t.procedure
    .input(type({ owner: 'string', type: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameLatest: t.procedure
    .input(type({ owner: 'string', type: 'string', name: 'string' }))
    .output(PackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesOwnerTypeNameLinkRepoName: t.procedure
    .input(type({ owner: 'string', type: 'string', name: 'string', repo_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagesOwnerTypeNameUnlink: t.procedure
    .input(type({ owner: 'string', type: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameVersion: t.procedure
    .input(type({ owner: 'string', type: 'string', name: 'string', version: 'string' }))
    .output(PackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagesOwnerTypeNameVersion: t.procedure
    .input(type({ owner: 'string', type: 'string', name: 'string', version: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagesOwnerTypeNameVersionFiles: t.procedure
    .input(type({ owner: 'string', type: 'string', name: 'string', version: 'string' }))
    .output(type(PackageFileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
