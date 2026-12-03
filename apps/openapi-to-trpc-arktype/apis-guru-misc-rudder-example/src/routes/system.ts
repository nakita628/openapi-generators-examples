import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CheckSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystemArchivesArchiveKind: t.procedure
    .input(type({ archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'" }))
    .output(
      type({
        action: type(
          "'archiveFull' | 'archiveGroups' | 'archiveRules' | 'archiveDirectives' | 'archiveParameters'",
        ).describe('The kind of the archive'),
        data: type({
          full: type(type({ commiter: 'string', gitCommit: 'string', id: 'string' })).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemArchivesArchiveKind: t.procedure
    .input(type({ archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'" }))
    .output(
      type({
        action: type(
          "'archiveFull' | 'archiveGroups' | 'archiveRules' | 'archiveDirectives' | 'archiveParameters'",
        ).describe('The kind of the archive'),
        data: type({ full: type({ commiter: 'string', gitCommit: 'string', id: 'string' }) }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemArchivesArchiveKindRestoreArchiveRestoreKind: t.procedure
    .input(
      type({
        archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'",
        archiveRestoreKind: type("'latestArchive' | 'latestCommit' | 'archive ID'").describe(
          'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
        ),
      }),
    )
    .output(
      type({
        action: type(
          "'restoreFullLatestArchive' | 'restoreGroupLatestArchive' | 'restoreRulesLatestArchive' | 'restoreDirectivesLatestArchive' | 'restoreParametersLatestArchive' | 'restoreFullLatestCommit' | 'restoreGroupLatestCommit' | 'restoreRulesLatestCommit' | 'restoreDirectivesLatestCommit' | 'restoreParametersLatestCommit' | 'archiveFullDateRestore' | 'archiveGroupDateRestore' | 'archiveRulesDateRestore' | 'archiveDirectivesDateRestore' | 'archiveParametersDateRestore'",
        ).describe('The kind of the archive'),
        data: type({
          'directive?': 'string',
          'full?': 'string',
          'groups?': 'string',
          'parameters?': 'string',
          'rules?': 'string',
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemArchivesArchiveKindZipCommitId: t.procedure
    .input(
      type({
        archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'",
        commitId: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemHealthcheck: t.procedure
    .output(
      type({
        action: type("'getHealthcheckResult'").describe('The id of the action'),
        data: type(CheckSchema).array(),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemInfo: t.procedure
    .output(
      type({
        action: type("'getSystemInfo'").describe('The id of the action'),
        data: type({
          rudder: type({
            'build-time': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            'full-version': 'string',
            'major-version': 'string',
          }),
        }).describe('Information about the service'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemMaintenancePurgeSoftware: t.procedure
    .output(
      type({
        action: type("'purgeSoftware'").describe('The id of the action'),
        data: type(type('string').describe('a success message.')).array(),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemRegeneratePolicies: t.procedure
    .output(
      type({
        action: type("'regeneratePolicies'").describe('The id of the action'),
        data: type({ policies: "'Started'" }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReload: t.procedure
    .output(
      type({
        action: type("'reloadAll'").describe('The id of the action'),
        data: type({ groups: "'Started'", techniques: "'Started'" }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReloadGroups: t.procedure
    .output(
      type({
        action: type("'reloadGroups'").describe('The id of the action'),
        data: type({ groups: "'Started'" }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReloadTechniques: t.procedure
    .output(
      type({
        action: type("'reloadTechniques'").describe('The id of the action'),
        data: type({ techniques: "'Started'" }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemStatus: t.procedure
    .output(
      type({
        action: type("'getStatus'").describe('The id of the action'),
        data: type({ 'global?': "'OK'" }).describe('Status of the service'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemUpdatePolicies: t.procedure
    .output(
      type({
        action: type("'updatePolicies'").describe('The id of the action'),
        data: type({ policies: "'Started'" }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
