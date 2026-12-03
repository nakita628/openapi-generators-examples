import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        S3SourceConfig: v.pipe(
          v.partial(
            v.object({
              RoleArn: v.intersect([
                ArnSchema,
                v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the role.')),
              ]),
              TemplatedPathList: v.intersect([
                TemplatedPathListSchema,
                v.pipe(
                  v.any(),
                  v.description('An array of strings containing the list of templated paths.'),
                ),
              ]),
              HistoricalDataPathList: v.intersect([
                HistoricalDataPathListSchema,
                v.pipe(
                  v.any(),
                  v.description('An array of strings containing the historical set of data paths.'),
                ),
              ]),
              FileFormatDescriptor: FileFormatDescriptorSchema,
            }),
          ),
          v.description('Contains information about the source configuration in Amazon S3.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
