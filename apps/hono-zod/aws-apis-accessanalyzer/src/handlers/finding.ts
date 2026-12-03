import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema, CriterionSchema, OrderBySchema, FindingIdSchema } from '../components'

export const findingHandler = new Hono()
  .get(
    '/finding/:id#analyzerArn',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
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
  .put(
    '/finding',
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
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
          }),
        status: z
          .enum(['ACTIVE', 'ARCHIVED'])
          .meta({
            description:
              'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
          }),
        ids: z
          .array(FindingIdSchema)
          .meta({ description: 'The IDs of the findings to update.' })
          .exactOptional(),
        resourceArn: z
          .string()
          .regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
          .meta({ description: 'The ARN of the resource identified in the finding.' })
          .exactOptional(),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/finding',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
          }),
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({ description: 'A filter to match for the findings to return.' })
          .exactOptional(),
        sort: z
          .object({
            attributeName: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the attribute to sort on.' }),
              )
              .exactOptional(),
            orderBy: z
              .intersection(
                OrderBySchema,
                z.any().meta({ description: 'The sort order, ascending or descending.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The criteria used to sort.' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'A token used for pagination of results returned.' })
          .exactOptional(),
        maxResults: z
          .int()
          .meta({ description: 'The maximum number of results to return in the response.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
