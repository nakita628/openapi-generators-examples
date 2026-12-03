import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ArnSchema,
  TemplatedPathListSchema,
  HistoricalDataPathListSchema,
  FileFormatDescriptorSchema,
} from '../components'

export const getSampleDataHandler = new Hono().post(
  '/GetSampleData',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      S3SourceConfig: Type.Optional(
        Type.Object(
          {
            RoleArn: Type.Optional(
              Type.Intersect([
                ArnSchema,
                Type.Any({ description: 'The Amazon Resource Name (ARN) of the role.' }),
              ]),
            ),
            TemplatedPathList: Type.Optional(
              Type.Intersect([
                TemplatedPathListSchema,
                Type.Any({
                  description: 'An array of strings containing the list of templated paths.',
                }),
              ]),
            ),
            HistoricalDataPathList: Type.Optional(
              Type.Intersect([
                HistoricalDataPathListSchema,
                Type.Any({
                  description: 'An array of strings containing the historical set of data paths.',
                }),
              ]),
            ),
            FileFormatDescriptor: Type.Optional(FileFormatDescriptorSchema),
          },
          { description: 'Contains information about the source configuration in Amazon S3.' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
