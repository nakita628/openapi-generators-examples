import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  FileFormatDescriptorSchema,
  GetSampleDataResponseSchema,
  HistoricalDataPathListSchema,
  TemplatedPathListSchema,
} from '../components'

const t = initTRPC.create()

export const GetSampleDataRouter = t.router({
  postGetSampleData: t.procedure
    .input(
      type({
        'S3SourceConfig?': type({
          'RoleArn?': type(ArnSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) of the role.'),
          ),
          'TemplatedPathList?': type(TemplatedPathListSchema).and(
            type('unknown').describe('An array of strings containing the list of templated paths.'),
          ),
          'HistoricalDataPathList?': type(HistoricalDataPathListSchema).and(
            type('unknown').describe(
              'An array of strings containing the historical set of data paths.',
            ),
          ),
          'FileFormatDescriptor?': FileFormatDescriptorSchema,
        }).describe('Contains information about the source configuration in Amazon S3.'),
      }),
    )
    .output(GetSampleDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
