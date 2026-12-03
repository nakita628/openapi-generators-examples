import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: ' Maximum number of records to list in a single response. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
          })
          .exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects',
    sValidator(
      'query',
      z.object({
        name: z.string().meta({ description: ' Name of the project. ' }).exactOptional(),
        region: z
          .string()
          .meta({
            description:
              ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
          })
          .exactOptional(),
        snapshotId: z
          .string()
          .meta({
            description:
              ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
          })
          .exactOptional(),
      }),
    ),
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
        contents: z.string().meta({ description: ' Binary file data. ' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId',
    sValidator(
      'param',
      z.object({ projectId: z.string().meta({ description: ' Unique project identifier. ' }) }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
