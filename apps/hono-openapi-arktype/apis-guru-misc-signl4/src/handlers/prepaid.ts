import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorResponseContentSchema,
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
} from '../components'

export const prepaidHandler = new Hono()
  .get(
    '/prepaid/balance',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PrepaidBalanceInfoSchema) },
            'text/json': { schema: resolver(PrepaidBalanceInfoSchema) },
            'text/plain': { schema: resolver(PrepaidBalanceInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: "Get your subscription's current prepaid balance.",
      tags: ['Prepaid'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prepaid/settings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PrepaidSettingsInfoSchema) },
            'text/json': { schema: resolver(PrepaidSettingsInfoSchema) },
            'text/plain': { schema: resolver(PrepaidSettingsInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: "Get your subscription's current prepaid settings.",
      tags: ['Prepaid'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/prepaid/settings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PrepaidSettingsInfoSchema) },
            'text/json': { schema: resolver(PrepaidSettingsInfoSchema) },
            'text/plain': { schema: resolver(PrepaidSettingsInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: "Update your subscription's current prepaid settings.",
      tags: ['Prepaid'],
    }),
    validator('json', PrepaidSettingsInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/prepaid/transactions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PrepaidTransactionInfoSchema).array()) },
            'text/json': { schema: resolver(type(PrepaidTransactionInfoSchema).array()) },
            'text/plain': { schema: resolver(type(PrepaidTransactionInfoSchema).array()) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: "Get your subscription's prepaid transactions.",
      tags: ['Prepaid'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
