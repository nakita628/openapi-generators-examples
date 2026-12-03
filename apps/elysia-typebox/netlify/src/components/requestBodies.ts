import { t } from 'elysia'
import {
  BuildHookSetupSchema,
  DatabaseComputeSettingsRequestSchema,
  DeployFilesSchema,
  DevServerHookSetupSchema,
  HookSchema,
  SiteSetupSchema,
  SnippetSchema,
  SplitTestSetupSchema,
} from './schemas'

export const DevServerHookSetupRequestBodySchema = DevServerHookSetupSchema

export const CreateServiceInstanceConfigRequestBodySchema = t.Object({})

export const SnippetRequestBodySchema = SnippetSchema

export const DeployFilesRequestBodySchema = DeployFilesSchema

export const UploadDeployFileFileBodyRequestBodySchema = t.Unknown()

export const SiteSetupRequestBodySchema = SiteSetupSchema

export const BuildHookSetupRequestBodySchema = BuildHookSetupSchema

export const HookRequestBodySchema = HookSchema

export const SplitTestSetupRequestBodySchema = SplitTestSetupSchema

export const DatabaseComputeSettingsRequestRequestBodySchema = DatabaseComputeSettingsRequestSchema
