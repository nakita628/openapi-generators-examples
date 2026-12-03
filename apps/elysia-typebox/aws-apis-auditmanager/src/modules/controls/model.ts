import { t, type UnwrapSchema } from 'elysia'
import {
  ControlMappingSourceSchema,
  CreateControlMappingSourceSchema,
  TagValueSchema,
} from '../../components/schemas'

export const ControlsModel = {
  CreateControlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateControlBody: t.Object({
    name: t.String({
      pattern: '^[^\\\\]*$',
      minLength: 1,
      maxLength: 300,
      description: ' The name of the control. ',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 1000,
        description: ' The description of the control. ',
      }),
    ),
    testingInformation: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 1000,
        description: ' The steps to follow to determine if the control is satisfied. ',
      }),
    ),
    actionPlanTitle: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 300,
        description: ' The title of the action plan for remediating the control. ',
      }),
    ),
    actionPlanInstructions: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 1000,
        description: " The recommended actions to carry out if the control isn't fulfilled. ",
      }),
    ),
    controlMappingSources: t.Array(CreateControlMappingSourceSchema, {
      minItems: 1,
      description: ' The data mapping sources for the control. ',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: ' The tags that are associated with the control. ',
      }),
    ),
  }),
  GetControlParams: t.Object({
    controlId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  GetControlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateControlParams: t.Object({
    controlId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  UpdateControlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateControlBody: t.Object({
    name: t.String({
      pattern: '^[^\\\\]*$',
      minLength: 1,
      maxLength: 300,
      description: ' The name of the updated control. ',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 1000,
        description: ' The optional description of the control. ',
      }),
    ),
    testingInformation: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 1000,
        description: ' The steps that you should follow to determine if the control is met. ',
      }),
    ),
    actionPlanTitle: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 300,
        description: ' The title of the action plan for remediating the control. ',
      }),
    ),
    actionPlanInstructions: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 1000,
        description: " The recommended actions to carry out if the control isn't fulfilled. ",
      }),
    ),
    controlMappingSources: t.Array(ControlMappingSourceSchema, {
      minItems: 1,
      description: ' The data mapping sources for the control. ',
    }),
  }),
  DeleteControlParams: t.Object({
    controlId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DeleteControlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ControlsModel = {
  [k in keyof typeof ControlsModel]: UnwrapSchema<(typeof ControlsModel)[k]>
}
