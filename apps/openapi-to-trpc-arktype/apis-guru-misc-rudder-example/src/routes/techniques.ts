import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CategoriesTreeSchema,
  DirectiveSchema,
  EditorTechniqueSchema,
  TechniquesResourcesSchema,
  TechniquesRevisionsSchema,
  TechniquesSchema,
  TechniquesVersionsSchema,
} from '../components'

const t = initTRPC.create()

export const techniquesRouter = t.router({
  getTechniques: t.procedure
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: TechniquesSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTechniques: t.procedure
    .input(TechniquesSchema)
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: type({ technique: EditorTechniqueSchema }) }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesCategories: t.procedure
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniqueCategories: CategoriesTreeSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTechniquesReload: t.procedure
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: TechniquesSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesVersions: t.procedure
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: TechniquesVersionsSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueId: t.procedure
    .input(type({ techniqueId: type('string').describe('Technique ID') }))
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({
          techniques: type(type({ JREditorTechnique: EditorTechniqueSchema })).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdDirectives: t.procedure
    .input(type({ techniqueId: type('string').describe('Technique ID') }))
    .output(
      type({
        action: type("'listTechniquesDirectives'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({
          techniques: type(type({ JREditorTechnique: EditorTechniqueSchema })).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
        body: TechniquesSchema,
      }),
    )
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: type({ technique: EditorTechniqueSchema }) }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTechniquesTechniqueIdTechniqueVersion: t.procedure
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({
          'techniques?': type({
            id: type('string').describe('Deleted technique ID'),
            version: type('string').describe('Deleted technique version'),
          }),
          resources: 'unknown',
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionDirectives: t.procedure
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniqueDirectives'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionResources: t.procedure
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ resources: TechniquesResourcesSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTechniquesTechniqueIdTechniqueVersionRevisions: t.procedure
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: TechniquesRevisionsSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
