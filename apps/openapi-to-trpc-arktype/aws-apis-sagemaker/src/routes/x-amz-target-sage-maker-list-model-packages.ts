import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnOrNameSchema,
  CreationTimeSchema,
  ListModelPackagesOutputSchema,
  ModelApprovalStatusSchema,
  ModelPackageSortBySchema,
  ModelPackageTypeSchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelPackagesRouter = t.router({
  postXAmzTargetSageMakerListModelPackages: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(CreationTimeSchema).and(
          type('unknown').describe(
            'A filter that returns only model packages created after the specified time (timestamp).',
          ),
        ),
        'CreationTimeBefore?': type(CreationTimeSchema).and(
          type('unknown').describe(
            'A filter that returns only model packages created before the specified time (timestamp).',
          ),
        ),
        'NameContains?': type(NameContainsSchema).and(
          type('unknown').describe(
            'A string in the model package name. This filter returns only model packages whose name contains the specified string.',
          ),
        ),
        'ModelApprovalStatus?': type(ModelApprovalStatusSchema).and(
          type('unknown').describe(
            'A filter that returns only the model packages with the specified approval status.',
          ),
        ),
        'ModelPackageGroupName?': type(ArnOrNameSchema).and(
          type('unknown').describe(
            'A filter that returns only model versions that belong to the specified model group.',
          ),
        ),
        'ModelPackageType?': type(ModelPackageTypeSchema).and(
          type('unknown').describe(
            '<p>A filter that returns only the model packages of the specified type. This can be one of the following values.</p> <ul> <li> <p> <code>UNVERSIONED</code> - List only unversioined models. This is the default value if no <code>ModelPackageType</code> is specified.</p> </li> <li> <p> <code>VERSIONED</code> - List only versioned models.</p> </li> <li> <p> <code>BOTH</code> - List both versioned and unversioned models.</p> </li> </ul>',
          ),
        ),
        'SortBy?': type(ModelPackageSortBySchema).and(
          type('unknown').describe(
            'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order for the results. The default is <code>Ascending</code>.',
          ),
        ),
      }),
    )
    .output(ListModelPackagesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
