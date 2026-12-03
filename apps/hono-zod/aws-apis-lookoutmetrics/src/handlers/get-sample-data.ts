import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ArnSchema,
  TemplatedPathListSchema,
  HistoricalDataPathListSchema,
  FileFormatDescriptorSchema,
} from '../components'

export const getSampleDataHandler = new Hono().post(
  '/GetSampleData',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      S3SourceConfig: z
        .object({
          RoleArn: z
            .intersection(
              ArnSchema,
              z.any().meta({ description: 'The Amazon Resource Name (ARN) of the role.' }),
            )
            .exactOptional(),
          TemplatedPathList: z
            .intersection(
              TemplatedPathListSchema,
              z
                .any()
                .meta({
                  description: 'An array of strings containing the list of templated paths.',
                }),
            )
            .exactOptional(),
          HistoricalDataPathList: z
            .intersection(
              HistoricalDataPathListSchema,
              z
                .any()
                .meta({
                  description: 'An array of strings containing the historical set of data paths.',
                }),
            )
            .exactOptional(),
          FileFormatDescriptor: FileFormatDescriptorSchema.exactOptional(),
        })
        .meta({ description: 'Contains information about the source configuration in Amazon S3.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
