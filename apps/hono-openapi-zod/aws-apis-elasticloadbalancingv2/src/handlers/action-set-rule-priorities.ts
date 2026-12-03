import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RuleNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  PriorityInUseExceptionSchema,
  RuleArnSchema,
  SetRulePrioritiesOutputSchema,
} from '../components'

export const actionSetRulePrioritiesHandler = new Hono()
  .get(
    '/#Action=SetRulePriorities',
    describeRoute({
      operationId: 'GET_SetRulePriorities',
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SetRulePrioritiesOutputSchema) } },
        },
        '480': {
          description: 'RuleNotFoundException',
          content: { 'text/xml': { schema: resolver(RuleNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'PriorityInUseException',
          content: { 'text/xml': { schema: resolver(PriorityInUseExceptionSchema) } },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: { 'text/xml': { schema: resolver(OperationNotPermittedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        RulePriorities: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                RuleArn: z
                  .intersection(
                    RuleArnSchema,
                    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
                  )
                  .exactOptional(),
                Priority: z
                  .intersection(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1).max(50000),
                    ),
                    z.any().meta({ description: 'The rule priority.' }),
                  )
                  .exactOptional(),
              })
              .meta({
                description: 'Information about the priorities for the rules for a listener.',
              }),
          ),
        ),
        Action: z.literal('SetRulePriorities'),
        Version: z.literal('2015-12-01'),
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
    '/#Action=SetRulePriorities',
    describeRoute({
      operationId: 'POST_SetRulePriorities',
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SetRulePrioritiesOutputSchema) } },
        },
        '480': {
          description: 'RuleNotFoundException',
          content: { 'text/xml': { schema: resolver(RuleNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'PriorityInUseException',
          content: { 'text/xml': { schema: resolver(PriorityInUseExceptionSchema) } },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: { 'text/xml': { schema: resolver(OperationNotPermittedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('SetRulePriorities'), Version: z.literal('2015-12-01') }),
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
