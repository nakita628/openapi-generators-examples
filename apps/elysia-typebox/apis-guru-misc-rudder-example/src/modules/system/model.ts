import { t, type UnwrapSchema } from 'elysia'
import { CheckSchema } from '../../components/schemas'

export const SystemModel = {
  listArchivesParams: t.Object({
    archiveKind: t.UnionEnum(['full', 'groups', 'rules', 'directives', 'parameters'], {
      example: 'full',
      default: undefined,
    }),
  }),
  listArchivesResponse200: t.Object({
    action: t.UnionEnum(
      ['archiveFull', 'archiveGroups', 'archiveRules', 'archiveDirectives', 'archiveParameters'],
      { example: 'archiveFull', description: 'The kind of the archive', default: undefined },
    ),
    data: t.Object({
      full: t.Array(
        t.Object({
          commiter: t.String({ example: 'Rudder system account' }),
          gitCommit: t.String({ example: '546de1b211ecc5b7ca295abac2191bc6bb05d44e' }),
          id: t.String({ example: '2019-09-17_16-06-15.255' }),
        }),
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  createArchiveParams: t.Object({
    archiveKind: t.UnionEnum(['full', 'groups', 'rules', 'directives', 'parameters'], {
      example: 'full',
      default: undefined,
    }),
  }),
  createArchiveResponse200: t.Object({
    action: t.UnionEnum(
      ['archiveFull', 'archiveGroups', 'archiveRules', 'archiveDirectives', 'archiveParameters'],
      { example: 'archiveFull', description: 'The kind of the archive', default: undefined },
    ),
    data: t.Object({
      full: t.Object({
        commiter: t.String({ example: 'Rudder system account' }),
        gitCommit: t.String({ example: '546de1b211ecc5b7ca295abac2191bc6bb05d44e' }),
        id: t.String({ example: '2019-09-17_16-06-15.255' }),
      }),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  restoreArchiveParams: t.Object({
    archiveKind: t.UnionEnum(['full', 'groups', 'rules', 'directives', 'parameters'], {
      example: 'full',
      default: undefined,
    }),
    archiveRestoreKind: t.UnionEnum(['latestArchive', 'latestCommit', 'archive ID'], {
      example: 'latestCommit',
      description:
        'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
      default: undefined,
    }),
  }),
  restoreArchiveResponse200: t.Object({
    action: t.UnionEnum(
      [
        'restoreFullLatestArchive',
        'restoreGroupLatestArchive',
        'restoreRulesLatestArchive',
        'restoreDirectivesLatestArchive',
        'restoreParametersLatestArchive',
        'restoreFullLatestCommit',
        'restoreGroupLatestCommit',
        'restoreRulesLatestCommit',
        'restoreDirectivesLatestCommit',
        'restoreParametersLatestCommit',
        'archiveFullDateRestore',
        'archiveGroupDateRestore',
        'archiveRulesDateRestore',
        'archiveDirectivesDateRestore',
        'archiveParametersDateRestore',
      ],
      {
        example: 'archirestoreFullLatestCommitveFull',
        description: 'The kind of the archive',
        default: undefined,
      },
    ),
    data: t.Object({
      directive: t.Optional(t.String({ example: 'Started' })),
      full: t.Optional(t.String({ example: 'Started' })),
      groups: t.Optional(t.String({ example: 'Started' })),
      parameters: t.Optional(t.String({ example: 'Started' })),
      rules: t.Optional(t.String({ example: 'Started' })),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getZipArchiveParams: t.Object({
    archiveKind: t.UnionEnum(['full', 'groups', 'rules', 'directives', 'parameters'], {
      example: 'full',
      default: undefined,
    }),
    commitId: t.String(),
  }),
  getHealthcheckResultResponse200: t.Object({
    action: t.Literal('getHealthcheckResult', { description: 'The id of the action' }),
    data: t.Array(CheckSchema),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getSystemInfoResponse200: t.Object({
    action: t.Literal('getSystemInfo', { description: 'The id of the action' }),
    data: t.Object(
      {
        rudder: t.Object({
          'build-time': t.Date({ example: '2019-03-25T10:11:23Z' }),
          'full-version': t.String({ example: '6.0.4' }),
          'major-version': t.String({ example: '6.0' }),
        }),
      },
      { description: 'Information about the service' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  purgeSoftwareResponse200: t.Object({
    action: t.Literal('purgeSoftware', { description: 'The id of the action' }),
    data: t.Array(t.String({ description: 'a success message.' })),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  regeneratePoliciesResponse200: t.Object({
    action: t.Literal('regeneratePolicies', { description: 'The id of the action' }),
    data: t.Object({ policies: t.Literal('Started') }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  reloadAllResponse200: t.Object({
    action: t.Literal('reloadAll', { description: 'The id of the action' }),
    data: t.Object({ groups: t.Literal('Started'), techniques: t.Literal('Started') }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  reloadGroupsResponse200: t.Object({
    action: t.Literal('reloadGroups', { description: 'The id of the action' }),
    data: t.Object({ groups: t.Literal('Started') }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  reloadTechniquesResponse200: t.Object({
    action: t.Literal('reloadTechniques', { description: 'The id of the action' }),
    data: t.Object({ techniques: t.Literal('Started') }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getStatusResponse200: t.Object({
    action: t.Literal('getStatus', { description: 'The id of the action' }),
    data: t.Object(
      { global: t.Optional(t.Literal('OK')) },
      { description: 'Status of the service' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updatePoliciesResponse200: t.Object({
    action: t.Literal('updatePolicies', { description: 'The id of the action' }),
    data: t.Object({ policies: t.Literal('Started') }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type SystemModel = { [k in keyof typeof SystemModel]: UnwrapSchema<(typeof SystemModel)[k]> }
