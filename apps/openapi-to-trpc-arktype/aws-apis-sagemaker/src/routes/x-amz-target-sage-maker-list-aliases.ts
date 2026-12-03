import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ImageNameSchema,
  ImageVersionNumberSchema,
  ListAliasesResponseSchema,
  SageMakerImageVersionAliasSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAliasesRouter = t.router({
  postXAmzTargetSageMakerListAliases: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ImageName: type(ImageNameSchema).and(type('unknown').describe('The name of the image.')),
        'Alias?': type(SageMakerImageVersionAliasSchema).and(
          type('unknown').describe('The alias of the image version.'),
        ),
        'Version?': type(ImageVersionNumberSchema).and(
          type('unknown').describe(
            'The version of the image. If image version is not specified, the aliases of all versions of the image are listed.',
          ),
        ),
      }),
    )
    .output(ListAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
