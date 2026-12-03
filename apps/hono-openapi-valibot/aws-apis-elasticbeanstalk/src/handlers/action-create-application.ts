import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        ResourceLifecycleConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ServiceRole: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The ARN of an IAM service role that Elastic Beanstalk has permission to assume.</p> <p>The <code>ServiceRole</code> property is required the first time that you provide a <code>VersionLifecycleConfig</code> for the application in one of the supporting calls (<code>CreateApplication</code> or <code>UpdateApplicationResourceLifecycle</code>). After you provide it once, in either one of the calls, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again in subsequent <code>UpdateApplicationResourceLifecycle</code> calls. You can, however, specify it in subsequent calls to change the Service Role to another value.</p>",
                    ),
                  ),
                ]),
                VersionLifecycleConfig: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        MaxCountRule: v.intersect([
                          v.pipe(
                            v.object({
                              Enabled: v.intersect([
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                                  ),
                                ),
                              ]),
                              MaxCount: v.optional(
                                v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'Specify the maximum number of application versions to retain.',
                                    ),
                                  ),
                                ]),
                              ),
                              DeleteSourceFromS3: v.optional(
                                v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                                    ),
                                  ),
                                ]),
                              ),
                            }),
                            v.description(
                              'A lifecycle rule that deletes the oldest application version when the maximum count is exceeded.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'Specify a max count rule to restrict the number of application versions that are retained for an application.',
                            ),
                          ),
                        ]),
                        MaxAgeRule: v.intersect([
                          v.pipe(
                            v.object({
                              Enabled: v.intersect([
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'Specify <code>true</code> to apply the rule, or <code>false</code> to disable it.',
                                  ),
                                ),
                              ]),
                              MaxAgeInDays: v.optional(
                                v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'Specify the number of days to retain an application versions.',
                                    ),
                                  ),
                                ]),
                              ),
                              DeleteSourceFromS3: v.optional(
                                v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      "Set to <code>true</code> to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
                                    ),
                                  ),
                                ]),
                              ),
                            }),
                            v.description(
                              'A lifecycle rule that deletes application versions after the specified number of days.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'Specify a max age rule to restrict the length of time that application versions are retained for an application.',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description(
                      "<p>The application version lifecycle settings for an application. Defines the rules that Elastic Beanstalk applies to an application's versions in order to avoid hitting the per-region limit for application versions.</p> <p>When Elastic Beanstalk deletes an application version from its database, you can no longer deploy that version to an environment. The source bundle remains in S3 unless you configure the rule to delete it.</p>",
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Defines lifecycle settings for application versions.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        Action: v.literal('CreateApplication'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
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
      v.object({ Action: v.literal('CreateApplication'), Version: v.literal('2010-12-01') }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
