import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApplicationDescriptionMessageSchema,
  StringSchema,
  TagSchema,
  TooManyApplicationsExceptionSchema,
} from '../components'

export const actionCreateApplicationHandler = new Hono()
  .get(
    '/#Action=CreateApplication',
    describeRoute({
      operationId: 'GET_CreateApplication',
      description:
        'Creates an application that has one configuration template named <code>default</code> and no application versions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplicationDescriptionMessageSchema) } },
        },
        '480': {
          description: 'TooManyApplicationsException',
          content: { 'text/xml': { schema: resolver(TooManyApplicationsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100),
        Description: z.string().max(200).exactOptional(),
        ResourceLifecycleConfig: z
          .object({
            ServiceRole: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
                  }),
              )
              .exactOptional(),
            VersionLifecycleConfig: z
              .intersection(
                z
                  .object({
                    MaxCountRule: z
                      .intersection(
                        z
                          .object({
                            Enabled: z.intersection(
                              z.stringbool(),
                              z
                                .any()
                                .meta({
                                  description:
                                    'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                                }),
                            ),
                            MaxCount: z
                              .intersection(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'Specify the maximum number of application versions to retain.',
                                  }),
                              )
                              .exactOptional(),
                            DeleteSourceFromS3: z
                              .intersection(
                                z.stringbool(),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              'Specify a max count rule to restrict the number of application versions that are retained for an application.',
                          }),
                      )
                      .exactOptional(),
                    MaxAgeRule: z
                      .intersection(
                        z
                          .object({
                            Enabled: z.intersection(
                              z.stringbool(),
                              z
                                .any()
                                .meta({
                                  description:
                                    'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                                }),
                            ),
                            MaxAgeInDays: z
                              .intersection(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'Specify the number of days to retain an application versions.',
                                  }),
                              )
                              .exactOptional(),
                            DeleteSourceFromS3: z
                              .intersection(
                                z.stringbool(),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'A lifecycle rule that deletes application versions after the specified number of days.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
                  }),
                z
                  .any()
                  .meta({ description: 'Defines lifecycle settings for application versions.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
          })
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema),
          )
          .exactOptional(),
        Action: z.literal('CreateApplication'),
        Version: z.literal('2010-12-01'),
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
    '/#Action=CreateApplication',
    describeRoute({
      operationId: 'POST_CreateApplication',
      description:
        'Creates an application that has one configuration template named <code>default</code> and no application versions.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplicationDescriptionMessageSchema) } },
        },
        '480': {
          description: 'TooManyApplicationsException',
          content: { 'text/xml': { schema: resolver(TooManyApplicationsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateApplication'), Version: z.literal('2010-12-01') }),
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
