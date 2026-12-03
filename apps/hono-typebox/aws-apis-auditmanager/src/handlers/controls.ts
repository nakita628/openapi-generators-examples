import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  CreateControlMappingSourceSchema,
  ControlMappingSourceSchema,
} from '../components'

export const controlsHandler = new Hono()
  .post(
    '/controls',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '^[^\\\\]*$',
          minLength: 1,
          maxLength: 300,
          description: ' The name of the control. ',
        }),
        description: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 1000,
            description: ' The description of the control. ',
          }),
        ),
        testingInformation: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 1000,
            description: ' The steps to follow to determine if the control is satisfied. ',
          }),
        ),
        actionPlanTitle: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 300,
            description: ' The title of the action plan for remediating the control. ',
          }),
        ),
        actionPlanInstructions: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 1000,
            description: " The recommended actions to carry out if the control isn't fulfilled. ",
          }),
        ),
        controlMappingSources: Type.Array(CreateControlMappingSourceSchema, {
          minItems: 1,
          description: ' The data mapping sources for the control. ',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description: ' The tags that are associated with the control. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/controls/:controlId',
    tbValidator(
      'param',
      Type.Object({
        controlId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/controls/:controlId',
    tbValidator(
      'param',
      Type.Object({
        controlId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '^[^\\\\]*$',
          minLength: 1,
          maxLength: 300,
          description: ' The name of the updated control. ',
        }),
        description: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 1000,
            description: ' The optional description of the control. ',
          }),
        ),
        testingInformation: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 1000,
            description: ' The steps that you should follow to determine if the control is met. ',
          }),
        ),
        actionPlanTitle: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 300,
            description: ' The title of the action plan for remediating the control. ',
          }),
        ),
        actionPlanInstructions: Type.Optional(
          Type.String({
            pattern: '^[\\w\\W\\s\\S]*$',
            maxLength: 1000,
            description: " The recommended actions to carry out if the control isn't fulfilled. ",
          }),
        ),
        controlMappingSources: Type.Array(ControlMappingSourceSchema, {
          minItems: 1,
          description: ' The data mapping sources for the control. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/controls/:controlId',
    tbValidator(
      'param',
      Type.Object({
        controlId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
