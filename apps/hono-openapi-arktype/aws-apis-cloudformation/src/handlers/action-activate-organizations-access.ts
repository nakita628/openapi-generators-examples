import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ActivateOrganizationsAccessOutputSchema,
  InvalidOperationExceptionSchema,
  OperationNotFoundExceptionSchema,
} from '../components'

export const actionActivateOrganizationsAccessHandler = new Hono()
  .get(
    '/#Action=ActivateOrganizationsAccess',
    describeRoute({
      operationId: 'GET_ActivateOrganizationsAccess',
      description:
        'Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ActivateOrganizationsAccessOutputSchema) } },
        },
        '480': {
          description: 'InvalidOperationException',
          content: { 'text/xml': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
        '481': {
          description: 'OperationNotFoundException',
          content: { 'text/xml': { schema: resolver(OperationNotFoundExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ActivateOrganizationsAccess'", Version: "'2010-05-15'" })),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ActivateOrganizationsAccess',
    describeRoute({
      operationId: 'POST_ActivateOrganizationsAccess',
      description:
        'Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ActivateOrganizationsAccessOutputSchema) } },
        },
        '480': {
          description: 'InvalidOperationException',
          content: { 'text/xml': { schema: resolver(InvalidOperationExceptionSchema) } },
        },
        '481': {
          description: 'OperationNotFoundException',
          content: { 'text/xml': { schema: resolver(OperationNotFoundExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ActivateOrganizationsAccess'", Version: "'2010-05-15'" })),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
