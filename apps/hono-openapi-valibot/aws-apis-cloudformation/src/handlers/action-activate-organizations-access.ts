import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'query',
      v.object({
        Action: v.literal('ActivateOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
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
    validator(
      'query',
      v.object({
        Action: v.literal('ActivateOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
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
