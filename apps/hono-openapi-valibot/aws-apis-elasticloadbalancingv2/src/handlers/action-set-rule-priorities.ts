import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        RulePriorities: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  RuleArn: v.intersect([
                    RuleArnSchema,
                    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
                  ]),
                  Priority: v.intersect([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                      v.maxValue(50000),
                    ),
                    v.pipe(v.any(), v.description('The rule priority.')),
                  ]),
                }),
              ),
              v.description('Information about the priorities for the rules for a listener.'),
            ),
          ),
        ),
        Action: v.literal('SetRulePriorities'),
        Version: v.literal('2015-12-01'),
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
      v.object({ Action: v.literal('SetRulePriorities'), Version: v.literal('2015-12-01') }),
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
