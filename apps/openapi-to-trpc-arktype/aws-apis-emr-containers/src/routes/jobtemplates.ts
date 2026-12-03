import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateJobTemplateResponseSchema,
  DeleteJobTemplateResponseSchema,
  DescribeJobTemplateResponseSchema,
  JobDriverSchema,
  ListJobTemplatesResponseSchema,
  ParametricConfigurationOverridesSchema,
  ParametricIAMRoleArnSchema,
  ParametricReleaseLabelSchema,
  StringEmpty256Schema,
  TagMapSchema,
  TemplateParameterConfigurationMapSchema,
} from '../components'

const t = initTRPC.create()

export const jobtemplatesRouter = t.router({
  getJobtemplates: t.procedure
    .input(
      type({
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxResults?': 'number.integer',
        'nextToken?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(ListJobTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobtemplates: t.procedure
    .input(
      type({
        name: type('string')
          .and(/[\.\-_\/#A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The specified name of the job template.'),
        clientToken: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The client token of the job template.'),
        jobTemplateData: type({
          'executionRoleArn?': type(ParametricIAMRoleArnSchema).and(
            type('unknown').describe('The execution role ARN of the job run.'),
          ),
          'releaseLabel?': type(ParametricReleaseLabelSchema).and(
            type('unknown').describe(' The release version of Amazon EMR.'),
          ),
          'configurationOverrides?': type(ParametricConfigurationOverridesSchema).and(
            type('unknown').describe(
              ' The configuration settings that are used to override defaults configuration.',
            ),
          ),
          'jobDriver?': JobDriverSchema,
          'parameterConfiguration?': type(TemplateParameterConfigurationMapSchema).and(
            type('unknown').describe(
              'The configuration of parameters existing in the job template.',
            ),
          ),
          'jobTags?': type(TagMapSchema).and(
            type('unknown').describe('The tags assigned to jobs started using the job template.'),
          ),
        }).describe(
          'The values of StartJobRun API requests used in job runs started using the job template.',
        ),
        'tags?': type({ '[string]': StringEmpty256Schema }).describe(
          'The tags that are associated with the job template.',
        ),
        'kmsKeyArn?': type('string')
          .and(
            /^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\d{12})?:key\/[(0-9a-zA-Z)-?]+|\$\{[a-zA-Z]\w*\})$/,
          )
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The KMS key ARN used to encrypt the job template.'),
      }),
    )
    .output(CreateJobTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobtemplatesTemplateId: t.procedure
    .input(
      type({
        templateId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DescribeJobTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobtemplatesTemplateId: t.procedure
    .input(
      type({
        templateId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteJobTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
