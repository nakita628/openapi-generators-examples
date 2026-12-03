import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CancelJobOutputSchema,
  InvalidJobIdExceptionSchema,
  ExpiredJobIdExceptionSchema,
  CanceledJobIdExceptionSchema,
  UnableToCancelJobIdExceptionSchema,
  InvalidAccessKeyIdExceptionSchema,
  InvalidVersionExceptionSchema,
} from '../components'

export const operationCancelJobActionCancelJobHandler = new Hono()
  .get(
    '/#Operation=CancelJob&Action=CancelJob',
    describeRoute({
      operationId: 'GET_CancelJob',
      description:
        'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CancelJobOutputSchema) } },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidJobIdExceptionSchema) } },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(ExpiredJobIdExceptionSchema) } },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(CanceledJobIdExceptionSchema) } },
        },
        '483': {
          description: 'UnableToCancelJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(UnableToCancelJobIdExceptionSchema) } },
        },
        '484': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAccessKeyIdExceptionSchema) } },
        },
        '485': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidVersionExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('CancelJob'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        JobId: z
          .string()
          .meta({ description: 'A unique identifier which refers to a particular job.' }),
        APIVersion: z
          .string()
          .meta({ description: 'Specifies the version of the client tool.' })
          .exactOptional(),
        Operation: z.literal('CancelJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=CancelJob&Action=CancelJob',
    describeRoute({
      operationId: 'POST_CancelJob',
      description:
        'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CancelJobOutputSchema) } },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidJobIdExceptionSchema) } },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(ExpiredJobIdExceptionSchema) } },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(CanceledJobIdExceptionSchema) } },
        },
        '483': {
          description: 'UnableToCancelJobIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(UnableToCancelJobIdExceptionSchema) } },
        },
        '484': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAccessKeyIdExceptionSchema) } },
        },
        '485': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidVersionExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('CancelJob'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        Operation: z.literal('CancelJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
