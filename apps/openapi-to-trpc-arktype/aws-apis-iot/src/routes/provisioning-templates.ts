import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateProvisioningClaimResponseSchema,
  CreateProvisioningTemplateResponseSchema,
  CreateProvisioningTemplateVersionResponseSchema,
  DeleteProvisioningTemplateResponseSchema,
  DeleteProvisioningTemplateVersionResponseSchema,
  DescribeProvisioningTemplateResponseSchema,
  DescribeProvisioningTemplateVersionResponseSchema,
  ListProvisioningTemplateVersionsResponseSchema,
  ListProvisioningTemplatesResponseSchema,
  PayloadVersionSchema,
  TagSchema,
  TargetArnSchema,
  UpdateProvisioningTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const provisioningTemplatesRouter = t.router({
  postProvisioningTemplatesTemplateNameProvisioningClaim: t.procedure
    .input(
      type({
        templateName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(CreateProvisioningClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplates: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'nextToken?': 'string',
      }),
    )
    .output(ListProvisioningTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvisioningTemplates: t.procedure
    .input(
      type({
        templateName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('The name of the provisioning template.'),
        'description?': type('string')
          .and(/[^\p{C}]*/u)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The description of the provisioning template.'),
        templateBody: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'),
          )
          .describe('The JSON formatted contents of the provisioning template.'),
        'enabled?': type('boolean').describe(
          'True to enable the provisioning template, otherwise false.',
        ),
        provisioningRoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          ),
        'preProvisioningHook?': type({
          'payloadVersion?': type(PayloadVersionSchema).and(
            type('unknown').describe(
              '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
            ),
          ),
          'targetArn?': type(TargetArnSchema).and(
            type('unknown').describe(
              '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
            ),
          ),
        }).describe(
          'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
        ),
        'tags?': type(TagSchema)
          .array()
          .describe(
            '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          ),
        'type?': type("'FLEET_PROVISIONING' | 'JITP'").describe(
          'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
        ),
      }),
    )
    .output(CreateProvisioningTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplatesTemplateNameVersions: t.procedure
    .input(
      type({
        templateName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'nextToken?': 'string',
      }),
    )
    .output(ListProvisioningTemplateVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProvisioningTemplatesTemplateNameVersions: t.procedure
    .input(
      type({
        templateName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'setAsDefault?': 'boolean',
        templateBody: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'),
          )
          .describe('The JSON formatted contents of the provisioning template.'),
      }),
    )
    .output(CreateProvisioningTemplateVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplatesTemplateName: t.procedure
    .input(
      type({
        templateName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(DescribeProvisioningTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvisioningTemplatesTemplateName: t.procedure
    .input(
      type({
        templateName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(DeleteProvisioningTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProvisioningTemplatesTemplateName: t.procedure
    .input(
      type({
        templateName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'description?': type('string')
          .and(/[^\p{C}]*/u)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The description of the provisioning template.'),
        'enabled?': type('boolean').describe(
          'True to enable the provisioning template, otherwise false.',
        ),
        'defaultVersionId?': type('number.integer').describe(
          'The ID of the default provisioning template version.',
        ),
        'provisioningRoleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          ),
        'preProvisioningHook?': type({
          'payloadVersion?': type(PayloadVersionSchema).and(
            type('unknown').describe(
              '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
            ),
          ),
          'targetArn?': type(TargetArnSchema).and(
            type('unknown').describe(
              '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
            ),
          ),
        }).describe(
          'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
        ),
        'removePreProvisioningHook?': type('boolean').describe(
          'Removes pre-provisioning hook template.',
        ),
      }),
    )
    .output(UpdateProvisioningTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvisioningTemplatesTemplateNameVersionsVersionId: t.procedure
    .input(
      type({
        templateName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        versionId: 'number.integer',
      }),
    )
    .output(DescribeProvisioningTemplateVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProvisioningTemplatesTemplateNameVersionsVersionId: t.procedure
    .input(
      type({
        templateName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        versionId: 'number.integer',
      }),
    )
    .output(DeleteProvisioningTemplateVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
