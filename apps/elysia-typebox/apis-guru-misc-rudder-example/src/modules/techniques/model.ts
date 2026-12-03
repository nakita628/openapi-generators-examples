import { t, type UnwrapSchema } from 'elysia'
import {
  CategoriesTreeSchema,
  DirectiveSchema,
  EditorTechniqueSchema,
  TechniquesSchema,
  TechniquesResourcesSchema,
  TechniquesRevisionsSchema,
  TechniquesVersionsSchema,
} from '../../components/schemas'

export const TechniquesModel = {
  listTechniquesResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ techniques: TechniquesSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  CreateTechniqueResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ techniques: t.Object({ technique: EditorTechniqueSchema }) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  techniqueCategoriesResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ techniqueCategories: CategoriesTreeSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  techniquesResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ techniques: TechniquesSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  listTechniquesVersionsResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ techniques: TechniquesVersionsSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getTechniqueAllVersionParams: t.Object({
    techniqueId: t.String({ example: 'userManagement', description: 'Technique ID' }),
  }),
  getTechniqueAllVersionResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ techniques: t.Array(t.Object({ JREditorTechnique: EditorTechniqueSchema })) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  listTechniquesDirectivesParams: t.Object({
    techniqueId: t.String({ example: 'userManagement', description: 'Technique ID' }),
  }),
  listTechniquesDirectivesResponse200: t.Object({
    action: t.Literal('listTechniquesDirectives', { description: 'The id of the action' }),
    data: t.Object({ directives: t.Array(DirectiveSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getTechniqueAllVersionIdParams: t.Object({
    techniqueId: t.String({ example: 'userManagement', description: 'Technique ID' }),
    techniqueVersion: t.String({ example: '6.0', description: 'Technique version' }),
  }),
  getTechniqueAllVersionIdResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ techniques: t.Array(t.Object({ JREditorTechnique: EditorTechniqueSchema })) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateTechniqueParams: t.Object({
    techniqueId: t.String({ example: 'userManagement', description: 'Technique ID' }),
    techniqueVersion: t.String({ example: '6.0', description: 'Technique version' }),
  }),
  updateTechniqueResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ techniques: t.Object({ technique: EditorTechniqueSchema }) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  deleteTechniqueParams: t.Object({
    techniqueId: t.String({ example: 'userManagement', description: 'Technique ID' }),
    techniqueVersion: t.String({ example: '6.0', description: 'Technique version' }),
  }),
  deleteTechniqueResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({
      techniques: t.Optional(
        t.Object({
          id: t.String({ example: 'foo', description: 'Deleted technique ID' }),
          version: t.String({ example: 1, description: 'Deleted technique version' }),
        }),
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  listTechniqueVersionDirectivesParams: t.Object({
    techniqueId: t.String({ example: 'userManagement', description: 'Technique ID' }),
    techniqueVersion: t.String({ example: '6.0', description: 'Technique version' }),
  }),
  listTechniqueVersionDirectivesResponse200: t.Object({
    action: t.Literal('listTechniqueDirectives', { description: 'The id of the action' }),
    data: t.Object({ directives: t.Array(DirectiveSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getTechniquesResourcesParams: t.Object({
    techniqueId: t.String({ example: 'userManagement', description: 'Technique ID' }),
    techniqueVersion: t.String({ example: '6.0', description: 'Technique version' }),
  }),
  getTechniquesResourcesResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ resources: TechniquesResourcesSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  techniqueRevisionsParams: t.Object({
    techniqueId: t.String({ example: 'userManagement', description: 'Technique ID' }),
    techniqueVersion: t.String({ example: '6.0', description: 'Technique version' }),
  }),
  techniqueRevisionsResponse200: t.Object({
    action: t.Literal('listTechniques', { description: 'The id of the action' }),
    data: t.Object({ techniques: TechniquesRevisionsSchema }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type TechniquesModel = {
  [k in keyof typeof TechniquesModel]: UnwrapSchema<(typeof TechniquesModel)[k]>
}
