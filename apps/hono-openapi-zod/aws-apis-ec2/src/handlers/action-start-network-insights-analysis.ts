import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  TagSchema,
  StartNetworkInsightsAnalysisResultSchema,
  ResourceArnSchema,
  ResourceTypeSchema,
} from '../components'

export const actionStartNetworkInsightsAnalysisHandler = new Hono()
  .get(
    '/#Action=StartNetworkInsightsAnalysis',
    describeRoute({
      operationId: 'GET_StartNetworkInsightsAnalysis',
      description:
        'Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartNetworkInsightsAnalysisResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        NetworkInsightsPathId: z.string(),
        AdditionalAccount: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        FilterInArn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ResourceArnSchema, z.any())),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        ClientToken: z.string(),
        Action: z.literal('StartNetworkInsightsAnalysis'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
    '/#Action=StartNetworkInsightsAnalysis',
    describeRoute({
      operationId: 'POST_StartNetworkInsightsAnalysis',
      description:
        'Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartNetworkInsightsAnalysisResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('StartNetworkInsightsAnalysis'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
