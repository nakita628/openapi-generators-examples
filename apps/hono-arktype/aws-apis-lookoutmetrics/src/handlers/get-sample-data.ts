import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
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
  ),
  (c) => { throw new Error('Not implemented') },
)
