import { t, type UnwrapSchema } from 'elysia'
import { ParameterSchema } from '../../components/schemas'

export const ParametersModel = {
  listParametersResponse200: t.Object({
    action: t.Literal('listParameters', { description: 'The id of the action' }),
    data: t.Object({ parameters: t.Array(ParameterSchema) }, { description: 'Parameters' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  createParameterResponse200: t.Object({
    action: t.Literal('createParameter', { description: 'The id of the action' }),
    data: t.Object({ parameters: t.Array(ParameterSchema) }, { description: 'Parameters' }),
    id: t.String({ example: 'rudder_file_edit_footer', description: 'Id of the parameter' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  parameterDetailsParams: t.Object({
    parameterId: t.String({ example: 'rudder_file_edit_header' }),
  }),
  parameterDetailsResponse200: t.Object({
    action: t.Literal('parameterDetails', { description: 'The id of the action' }),
    data: t.Object({ parameters: t.Array(ParameterSchema) }, { description: 'Parameters' }),
    id: t.String({ example: 'rudder_file_edit_footer', description: 'Id of the parameter' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateParameterParams: t.Object({
    parameterId: t.String({ example: 'rudder_file_edit_header' }),
  }),
  updateParameterResponse200: t.Object({
    action: t.Literal('updateParameter', { description: 'The id of the action' }),
    data: t.Object({ parameters: t.Array(ParameterSchema) }, { description: 'Parameters' }),
    id: t.String({ example: 'rudder_file_edit_footer', description: 'Id of the parameter' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  deleteParameterParams: t.Object({
    parameterId: t.String({ example: 'rudder_file_edit_header' }),
  }),
  deleteParameterResponse200: t.Object({
    action: t.Literal('deleteParameter', { description: 'The id of the action' }),
    data: t.Object({ parameters: t.Array(ParameterSchema) }, { description: 'Parameters' }),
    id: t.String({ example: 'rudder_file_edit_footer', description: 'Id of the parameter' }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  deleteParameterResponse500: t.Object({
    action: t.Literal('deleteParameter', { description: 'The id of the action' }),
    errorDetails: t.Optional(
      t.String({
        example:
          'Could not delete Parameter rudder_file_edit_footer cause is: Could not find Parameter rudder_file_edit_footer.',
      }),
    ),
    id: t.String({ example: 'rudder_file_edit_footer', description: 'Id of the parameter' }),
    result: t.Literal('error', { description: 'Result of the request' }),
  }),
} as const

export type ParametersModel = {
  [k in keyof typeof ParametersModel]: UnwrapSchema<(typeof ParametersModel)[k]>
}
