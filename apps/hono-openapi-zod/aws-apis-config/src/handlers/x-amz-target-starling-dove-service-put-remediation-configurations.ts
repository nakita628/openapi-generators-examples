import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  PutRemediationConfigurationsResponseSchema,
  PutRemediationConfigurationsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutRemediationConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations',
  describeRoute({
    operationId: 'PutRemediationConfigurations',
    description:
      '<p>Adds or updates the remediation configuration with a specific Config rule with the selected target or action. The API creates the <code>RemediationConfiguration</code> object for the Config rule. The Config rule must already exist for you to add a remediation configuration. The target (SSM document) must exist and have permissions to use the target. </p> <note> <p>If you make backward incompatible changes to the SSM document, you must call this again to ensure the remediations can run.</p> <p>This API does not support adding remediation configurations for service-linked Config Rules such as Organization Config rules, the rules deployed by conformance packs, and rules deployed by Amazon Web Services Security Hub.</p> </note> <note> <p>For manual remediation configuration, you need to provide a value for <code>automationAssumeRole</code> or use a value in the <code>assumeRole</code>field to remediate your resources. The SSM automation document can use either as long as it maps to a valid parameter.</p> <p>However, for automatic remediation configuration, the only valid <code>assumeRole</code> field value is <code>AutomationAssumeRole</code> and you need to provide a value for <code>AutomationAssumeRole</code> to remediate your resources.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PutRemediationConfigurationsResponseSchema) },
        },
      },
      '480': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': { schema: resolver(InsufficientPermissionsExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('StarlingDoveService.PutRemediationConfigurations'),
    }),
  ),
  validator('json', PutRemediationConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
