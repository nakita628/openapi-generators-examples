import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AnnotationDtoSchema,
  AnnotationFilterDtoSchema,
  AppUserCollectionDtoSchema,
  AuthorityValidationDtoSchema,
  BookmarkDtoSchema,
  BulkActionDtoSchema,
  BulkChapterSizeRequestSchema,
  BulkReadingListSizeRequestSchema,
  BulkRemoveBookmarkForSeriesDtoSchema,
  BulkSeriesSizeRequestSchema,
  BulkSetSeriesProfilesSchema,
  BulkUpdateSideNavStreamVisibilityDtoSchema,
  BulkVolumeSizeRequestSchema,
  CancelKavitaPlusLicenseDtoSchema,
  CblFinalizeRequestDtoSchema,
  CblReValidateRequestDtoSchema,
  CblRepoImportRequestDtoSchema,
  ChangeEmailOnLicenseDtoSchema,
  CheckForFilesInFolderRootsDtoSchema,
  CollectionTagBulkAddDtoSchema,
  ConfirmEmailDtoSchema,
  ConfirmEmailUpdateDtoSchema,
  ConfirmMigrationEmailDtoSchema,
  ConfirmPasswordResetDtoSchema,
  CopySettingsFromLibraryDtoSchema,
  CreateEmailDeviceDtoSchema,
  CreatePersonalToCDtoSchema,
  CreateReadingListDtoSchema,
  CreateRemapRuleDtoSchema,
  DashboardStreamDtoSchema,
  DecodeFilterDtoSchema,
  DeleteChaptersDtoSchema,
  DeleteCollectionsDtoSchema,
  DeleteReadingListsDtoSchema,
  DeleteSeriesDtoSchema,
  DownloadBookmarkDtoSchema,
  DownloadableSiteThemeDtoSchema,
  ExternalMetadataIdsDtoSchema,
  ExternalSourceDtoSchema,
  ImportFieldMappingsDtoSchema,
  InviteUserDtoSchema,
  KavitaPlusAuditEntryDtoSchema,
  KavitaPlusAuditFilterDtoSchema,
  KoreaderBookDtoSchema,
  LoginDtoSchema,
  MalStackDtoSchema,
  ManageMatchFilterDtoSchema,
  MarkChapterReadDtoSchema,
  MarkMultipleSeriesAsReadDtoSchema,
  MarkReadDtoSchema,
  MarkVolumeReadDtoSchema,
  MarkVolumesReadDtoSchema,
  MatchSeriesDtoSchema,
  MetadataSettingsDtoSchema,
  ParseBulkRequestDtoSchema,
  PersonAliasCheckDtoSchema,
  PersonFilterDtoSchema,
  PersonMergeDtoSchema,
  ProgressDtoSchema,
  PromoteCollectionsDtoSchema,
  PromoteReadingListsDtoSchema,
  ReadingListFilterDtoSchema,
  RefreshSeriesDtoSchema,
  RegisterDtoSchema,
  RemoveBookmarkForSeriesDtoSchema,
  RenewKavitaPlusLicenseDtoSchema,
  ResetPasswordDtoSchema,
  RotateAuthKeyRequestDtoSchema,
  RunMetadataMappingsRequestDtoSchema,
  ScanFolderDtoSchema,
  ScrobbleEventFilterSchema,
  ScrobbleProviderSettingsDtoSchema,
  SendSeriesToEmailDeviceDtoSchema,
  SendToEmailDeviceDtoSchema,
  SeriesByIdsDtoSchema,
  SeriesFilterV2DtoSchema,
  ServerSettingDtoSchema,
  SideNavStreamDtoSchema,
  TokenRequestDtoSchema,
  UndoKoboRemoveBookDtoSchema,
  UpdateAgeRestrictionDtoSchema,
  UpdateChapterDtoSchema,
  UpdateClientDeviceNameDtoSchema,
  UpdateDefaultThemeDtoSchema,
  UpdateEmailDeviceDtoSchema,
  UpdateEmailDtoSchema,
  UpdateKepubifyDtoSchema,
  UpdateLibraryDtoSchema,
  UpdateLibraryForUserDtoSchema,
  UpdateLicenseDtoSchema,
  UpdatePersonDtoSchema,
  UpdateRatingDtoSchema,
  UpdateReadingListByChapterDtoSchema,
  UpdateReadingListByMultipleDtoSchema,
  UpdateReadingListByMultipleSeriesDtoSchema,
  UpdateReadingListBySeriesDtoSchema,
  UpdateReadingListByVolumeDtoSchema,
  UpdateReadingListDtoSchema,
  UpdateReadingListPositionSchema,
  UpdateRelatedSeriesDtoSchema,
  UpdateRemapRuleDtoSchema,
  UpdateScrobbleProviderDtoSchema,
  UpdateSeriesDtoSchema,
  UpdateSeriesForTagDtoSchema,
  UpdateSeriesMetadataDtoSchema,
  UpdateStreamPositionDtoSchema,
  UpdateUserDtoSchema,
  UpdateUserReviewDtoSchema,
  UpdateUsernameRequestDtoSchema,
  UpdateVolumeDtoSchema,
  UpdateWantToReadDtoSchema,
  UploadCoverFileDtoSchema,
  UploadUrlDtoSchema,
  UserParamsSchema,
  UserPreferencesDtoSchema,
  UserReadingProfileDtoSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/Account/oidc-authenticated', (c) => { throw new Error('Not implemented') })
  .post('/api/Account/clear-oidc-link', (c) => { throw new Error('Not implemented') })
  .get('/api/Account', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Account/reset-password',
    sValidator('json', Schema.toStandardSchemaV1(ResetPasswordDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/register',
    sValidator('json', Schema.toStandardSchemaV1(RegisterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/login',
    sValidator('json', Schema.toStandardSchemaV1(LoginDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Account/refresh-account', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Account/refresh-token',
    sValidator('json', Schema.toStandardSchemaV1(TokenRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Account/roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Account/update/username',
    sValidator('json', Schema.toStandardSchemaV1(UpdateUsernameRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/update/email',
    sValidator('json', Schema.toStandardSchemaV1(UpdateEmailDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/update/age-restriction',
    sValidator('json', Schema.toStandardSchemaV1(UpdateAgeRestrictionDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/update',
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/invite-url',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          withBaseUrl: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/invite',
    sValidator('json', Schema.toStandardSchemaV1(InviteUserDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/confirm-email',
    sValidator('json', Schema.toStandardSchemaV1(ConfirmEmailDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/confirm-email-update',
    sValidator('json', Schema.toStandardSchemaV1(ConfirmEmailUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/confirm-password-reset',
    sValidator('json', Schema.toStandardSchemaV1(ConfirmPasswordResetDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/forgot-password',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Account/email-confirmed', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Account/confirm-migration-email',
    sValidator('json', Schema.toStandardSchemaV1(ConfirmMigrationEmailDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/resend-confirmation-email',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/opds-url',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ authKeyName: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Account/is-email-valid', (c) => { throw new Error('Not implemented') })
  .get('/api/Account/auth-keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Account/rotate-auth-key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authKeyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RotateAuthKeyRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/create-auth-key',
    sValidator('json', Schema.toStandardSchemaV1(RotateAuthKeyRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Account/auth-key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authKeyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Activity/current', (c) => { throw new Error('Not implemented') })
  .get('/api/Admin/exists', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Annotation/all-filtered',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnnotationFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Annotation/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Annotation/all-for-series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Annotation/:annotationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          annotationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/create',
    sValidator('json', Schema.toStandardSchemaV1(AnnotationDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/update',
    sValidator('json', Schema.toStandardSchemaV1(AnnotationDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/like',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/unlike',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Annotation',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          annotationId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/bulk-delete',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/export-filter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AnnotationFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/export',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Book/:chapterId/book-info',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Book/:chapterId/book-resources',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Book/:chapterId/chapters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Book/:chapterId/book-page',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/sync',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/file-import',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cblFile: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/upload-cbl-file',
    sValidator('json', Schema.toStandardSchemaV1(UploadUrlDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/repo-import',
    sValidator('json', Schema.toStandardSchemaV1(CblRepoImportRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/re-validate',
    sValidator('json', Schema.toStandardSchemaV1(CblReValidateRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/finalize-import',
    sValidator('json', Schema.toStandardSchemaV1(CblFinalizeRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Cbl/remap-rules', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Cbl/remap-rules',
    sValidator('json', Schema.toStandardSchemaV1(CreateRemapRuleDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Cbl/remap-rules/all', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Cbl/remap-rules/:id/promote',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/remap-rules/:id/demote',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/remap-rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateRemapRuleDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Cbl/remap-rules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Cbl/browse',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Chapter/restore-info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          syncPointId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Chapter/delete-multiple',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteChaptersDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Chapter/update',
    sValidator('json', Schema.toStandardSchemaV1(UpdateChapterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Chapter/chapter-detail-plus',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Collection',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownedOnly: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          sortByLastModified: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Collection',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Collection/single',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Collection/all-series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          ownedOnly: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Collection/name-exists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/update',
    sValidator('json', Schema.toStandardSchemaV1(AppUserCollectionDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/promote-multiple',
    sValidator('json', Schema.toStandardSchemaV1(PromoteCollectionsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/delete-multiple',
    sValidator('json', Schema.toStandardSchemaV1(DeleteCollectionsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/update-for-series',
    sValidator('json', Schema.toStandardSchemaV1(CollectionTagBulkAddDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/update-series',
    sValidator('json', Schema.toStandardSchemaV1(UpdateSeriesForTagDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Collection/mal-stacks', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Collection/import-stack',
    sValidator('json', Schema.toStandardSchemaV1(MalStackDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/volume',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/person',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/reading-list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/collection',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Device/create',
    sValidator('json', Schema.toStandardSchemaV1(CreateEmailDeviceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Device/update',
    sValidator('json', Schema.toStandardSchemaV1(UpdateEmailDeviceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Device', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/Device',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Device/send-to',
    sValidator('json', Schema.toStandardSchemaV1(SendToEmailDeviceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Device/send-series-to',
    sValidator('json', Schema.toStandardSchemaV1(SendSeriesToEmailDeviceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Device/client/devices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeInactive: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Device/client/all-devices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeInactive: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Device/client/device',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientDeviceId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Device/client/update-name',
    sValidator('json', Schema.toStandardSchemaV1(UpdateClientDeviceNameDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/volume-size',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Download/bulk-volume-size',
    sValidator('json', Schema.toStandardSchemaV1(BulkVolumeSizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/chapter-size',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Download/bulk-chapter-size',
    sValidator('json', Schema.toStandardSchemaV1(BulkChapterSizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/series-size',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/readinglist-size',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Download/bulk-readinglist-size',
    sValidator('json', Schema.toStandardSchemaV1(BulkReadingListSizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Download/bulk-series-size',
    sValidator('json', Schema.toStandardSchemaV1(BulkSeriesSizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/volume',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          correlationId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          correlationId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          correlationId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Download/bookmarks',
    sValidator('json', Schema.toStandardSchemaV1(DownloadBookmarkDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Email/all', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Filter/update/series',
    sValidator('json', Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/update/reading-list',
    sValidator('json', Schema.toStandardSchemaV1(ReadingListFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/update/person',
    sValidator('json', Schema.toStandardSchemaV1(PersonFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/update/annotation',
    sValidator('json', Schema.toStandardSchemaV1(AnnotationFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Filter', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/Filter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/encode/series',
    sValidator('json', Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/encode/reading-list',
    sValidator('json', Schema.toStandardSchemaV1(ReadingListFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/encode/person',
    sValidator('json', Schema.toStandardSchemaV1(PersonFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/encode/annotation',
    sValidator('json', Schema.toStandardSchemaV1(AnnotationFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/decode',
    sValidator('json', Schema.toStandardSchemaV1(DecodeFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/rename',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Font/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Font',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fontId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Font',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fontId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Font/upload',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formFile: Schema.optionalKey(Schema.instanceOf(File).annotate({ description: '' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Font/upload-by-url',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Health', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Image/chapter-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/library-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/volume-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/series-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/collection-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionTagId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/readinglist-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/bookmark',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageNum: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          imageOffset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/web-link',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/publisher',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ publisherName: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/person-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/user-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/cover-upload',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/external/series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/external/volume',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/external/chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kavita-plus-audit/entries',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KavitaPlusAuditFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kavita-plus-audit/entries/series/:seriesId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/kavita-plus-audit/stats', (c) => { throw new Error('Not implemented') })
  .get('/api/kavita-plus-audit/my-stats', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/kavita-plus-audit/my-activity',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KavitaPlusAuditFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/kavita-plus-audit/failed-scrobble-events', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/content/:bookId/annotations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/content/:bookId/annotations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/content/checkforchanges', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Koreader/:apiKey/users/auth',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Koreader/:apiKey/syncs/progress',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(KoreaderBookDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Koreader/:apiKey/syncs/progress/:ebookHash',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String, ebookHash: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/create',
    sValidator('json', Schema.toStandardSchemaV1(UpdateLibraryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/has-files-at-root',
    sValidator('json', Schema.toStandardSchemaV1(CheckForFilesInFolderRootsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Library/libraries', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Library/user-libraries',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/jump-bar',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/grant-access',
    sValidator('json', Schema.toStandardSchemaV1(UpdateLibraryForUserDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/scan',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/folder-watch/retry',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/watch-status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/scan-multiple',
    sValidator('json', Schema.toStandardSchemaV1(BulkActionDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/scan-all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/refresh-metadata',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          forceColorscape: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/refresh-metadata-multiple',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceColorscape: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkActionDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/copy-settings-from',
    sValidator('json', Schema.toStandardSchemaV1(CopySettingsFromLibraryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/scan-folder',
    sValidator('json', Schema.toStandardSchemaV1(ScanFolderDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Library/delete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Library/delete-multiple',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/name-exists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/update',
    sValidator('json', Schema.toStandardSchemaV1(UpdateLibraryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/metadata-providers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryType: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5])))
              .annotate({
                description:
                  'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Library/metadata-enabled-libraries', (c) => { throw new Error('Not implemented') })
  .get('/api/Library/scrobble-enabled-libraries', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Library/type',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/License/valid-license',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceCheck: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/License/has-license', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/License/info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceCheck: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/License',
    sValidator('json', Schema.toStandardSchemaV1(UpdateLicenseDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/License', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/License/reset',
    sValidator('json', Schema.toStandardSchemaV1(UpdateLicenseDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/License/resend-license', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/License/provider-health',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceCheck: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/License/stats', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/License/cancel',
    sValidator('json', Schema.toStandardSchemaV1(CancelKavitaPlusLicenseDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/License/products', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/License/renew',
    sValidator('json', Schema.toStandardSchemaV1(RenewKavitaPlusLicenseDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/License/change-email',
    sValidator('json', Schema.toStandardSchemaV1(ChangeEmailOnLicenseDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Locale', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Manage/series-metadata',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ManageMatchFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Manage/matched-series-counts', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Metadata/genres',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryIds: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 4])))
              .annotate({
                description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Metadata/genres-with-counts',
    sValidator('json', Schema.toStandardSchemaV1(UserParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/people-by-role',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])))
              .annotate({
                description:
                  'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/people',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Metadata/readinglist-tags', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Metadata/tags-with-counts',
    sValidator('json', Schema.toStandardSchemaV1(UserParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/age-ratings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/publication-status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/languages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ libraryIds: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Metadata/all-languages', (c) => { throw new Error('Not implemented') })
  .get('/api/Metadata/all-bcp47-languages', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Metadata/language-title',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/series-detail-plus',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          libraryType: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5])))
              .annotate({
                description:
                  'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/OAuth/start',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upstream: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4])))
              .annotate({
                description:
                  'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/OAuth/callback',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upstream: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4])))
              .annotate({
                description:
                  'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
              }),
          ),
          token: Schema.optionalKey(Schema.String),
          apiKey: Schema.optionalKey(Schema.String),
          refreshToken: Schema.optionalKey(Schema.String),
          expiresIn: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Opds/:apiKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/smart-filters/:filterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          filterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/smart-filters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/libraries',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/want-to-read',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/collections',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/collections/:collectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          apiKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/reading-list',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/reading-list/:readingListId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          apiKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/libraries/:libraryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          apiKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/recently-added',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/recently-updated',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/on-deck',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/series',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          volumeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId/chapter/:chapterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          volumeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId/chapter/:chapterId/download/:filename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.String,
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          volumeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          chapterId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          filename: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/image',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          saveProgress: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/favicon',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Panels/save-progress',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProgressDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Panels/get-progress',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ queryString: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person/roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Person/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PersonFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Person/update',
    sValidator('json', Schema.toStandardSchemaV1(UpdatePersonDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person/coversdb-image',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person/series-known-for',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person/chapters-by-role',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          role: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])))
              .annotate({
                description:
                  'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Person/merge',
    sValidator('json', Schema.toStandardSchemaV1(PersonMergeDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Person/valid-alias',
    sValidator('json', Schema.toStandardSchemaV1(PersonAliasCheckDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Plugin/authenticate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiKey: Schema.String, pluginName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Plugin/version',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Plugin/authkey-expires', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Plugin/parse',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          libraryType: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5])))
              .annotate({
                description:
                  'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Plugin/parse-bulk',
    sValidator('json', Schema.toStandardSchemaV1(ParseBulkRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Rating/series',
    sValidator('json', Schema.toStandardSchemaV1(UpdateRatingDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Rating/chapter',
    sValidator('json', Schema.toStandardSchemaV1(UpdateRatingDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Rating/overall-series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Rating/overall-chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/pdf',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          apiKey: Schema.optionalKey(Schema.String),
          extractPdf: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/image',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          apiKey: Schema.optionalKey(Schema.String),
          extractPdf: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/thumbnail',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageNum: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/bookmark-image',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          apiKey: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/file-dimensions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          extractPdf: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/chapter-info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          extractPdf: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          includeDimensions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/bookmark-info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          includeDimensions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-chapter-read',
    sValidator('json', Schema.toStandardSchemaV1(MarkChapterReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-read',
    sValidator('json', Schema.toStandardSchemaV1(MarkReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-unread',
    sValidator('json', Schema.toStandardSchemaV1(MarkReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-volume-unread',
    sValidator('json', Schema.toStandardSchemaV1(MarkVolumeReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-volume-read',
    sValidator('json', Schema.toStandardSchemaV1(MarkVolumeReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-multiple-read',
    sValidator('json', Schema.toStandardSchemaV1(MarkVolumesReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-multiple-unread',
    sValidator('json', Schema.toStandardSchemaV1(MarkVolumesReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-multiple-series-read',
    sValidator('json', Schema.toStandardSchemaV1(MarkMultipleSeriesAsReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-multiple-series-unread',
    sValidator('json', Schema.toStandardSchemaV1(MarkMultipleSeriesAsReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/get-progress',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/progress',
    sValidator('json', Schema.toStandardSchemaV1(ProgressDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/continue-point',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/has-progress',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/chapter-bookmarks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/all-bookmarks',
    sValidator('json', Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/remove-bookmarks',
    sValidator('json', Schema.toStandardSchemaV1(RemoveBookmarkForSeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/bulk-remove-bookmarks',
    sValidator('json', Schema.toStandardSchemaV1(BulkRemoveBookmarkForSeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/volume-bookmarks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/series-bookmarks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/bookmark',
    sValidator('json', Schema.toStandardSchemaV1(BookmarkDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/unbookmark',
    sValidator('json', Schema.toStandardSchemaV1(BookmarkDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/next-chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          currentChapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/prev-chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          currentChapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/time-left',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/time-left-for-chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/ptoc',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Reader/ptoc',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageNum: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/create-ptoc',
    sValidator('json', Schema.toStandardSchemaV1(CreatePersonalToCDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/prompt-reread/series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/prompt-reread/volume',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/prompt-reread/chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/first-progress-date',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ReadingList',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/lists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          includePromoted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          sortByLastModified: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReadingListFilterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/lists-for-series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/lists-for-chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/items',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-position',
    sValidator('json', Schema.toStandardSchemaV1(UpdateReadingListPositionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/delete-item',
    sValidator('json', Schema.toStandardSchemaV1(UpdateReadingListPositionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/remove-read',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/create',
    sValidator('json', Schema.toStandardSchemaV1(CreateReadingListDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update',
    sValidator('json', Schema.toStandardSchemaV1(UpdateReadingListDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-by-series',
    sValidator('json', Schema.toStandardSchemaV1(UpdateReadingListBySeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-by-multiple',
    sValidator('json', Schema.toStandardSchemaV1(UpdateReadingListByMultipleDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-by-multiple-series',
    sValidator('json', Schema.toStandardSchemaV1(UpdateReadingListByMultipleSeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-by-volume',
    sValidator('json', Schema.toStandardSchemaV1(UpdateReadingListByVolumeDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-by-chapter',
    sValidator('json', Schema.toStandardSchemaV1(UpdateReadingListByChapterDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/people',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          role: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])))
              .annotate({
                description:
                  'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/all-people',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/next-chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentChapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/prev-chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentChapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/name-exists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/promote-multiple',
    sValidator('json', Schema.toStandardSchemaV1(PromoteReadingListsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/delete-multiple',
    sValidator('json', Schema.toStandardSchemaV1(DeleteReadingListsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/export-as-cbl',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          asV2: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/regenerate-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readingListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/reading-profile/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/reading-profile/:libraryId/:seriesId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skipImplicit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          deviceId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reading-profile/series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          deviceId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserReadingProfileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reading-profile/library',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/create',
    sValidator('json', Schema.toStandardSchemaV1(UserReadingProfileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/promote',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          deviceId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/update-parent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          deviceId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserReadingProfileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile',
    sValidator('json', Schema.toStandardSchemaV1(UserReadingProfileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/reading-profile',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/series/:seriesId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/reading-profile/series/:seriesId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/library/:libraryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/reading-profile/library/:libraryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/bulk',
    sValidator('json', Schema.toStandardSchemaV1(BulkSetSeriesProfilesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/set-devices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Review/series',
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserReviewDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Review/series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Review/chapter',
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserReviewDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Review/chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Review/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          rating: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          filterQuery: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Review/my-series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Scrobbling/scrobble-settings', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Scrobbling/update-scrobble-settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 5, 6])))
              .annotate({
                description:
                  'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
              }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScrobbleProviderSettingsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/update-user-scrobble-provider',
    sValidator('json', Schema.toStandardSchemaV1(UpdateScrobbleProviderDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/generate-scrobble-events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scrobbleProvider: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 5, 6])))
              .annotate({
                description:
                  'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/Scrobbling/generate-scrobble-events-all', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Scrobbling/token-expired',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 4, 5, 6])))
              .annotate({
                description:
                  'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Scrobbling/expired-tokens', (c) => { throw new Error('Not implemented') })
  .get('/api/Scrobbling/scrobble-errors', (c) => { throw new Error('Not implemented') })
  .post('/api/Scrobbling/clear-errors', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Scrobbling/scrobble-events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScrobbleEventFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Scrobbling/holds', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Scrobbling/has-hold',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Scrobbling/library-allows-scrobbling',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/add-hold',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Scrobbling/remove-hold',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/bulk-remove-events',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Scrobbling/remove-error/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/retry-scrobble',
    sValidator('json', Schema.toStandardSchemaV1(KavitaPlusAuditEntryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Scrobbling/next-scrobble-time', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Search/series-for-mangafile',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mangaFileId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/series-for-chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queryString: Schema.optionalKey(Schema.String),
          includeChapterAndFiles: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/chapters-by-series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/v2',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/:seriesId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Series/:seriesId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/delete-multiple',
    sValidator('json', Schema.toStandardSchemaV1(DeleteSeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/volumes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/volume',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/update',
    sValidator('json', Schema.toStandardSchemaV1(UpdateSeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/recently-added-v2',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/recently-updated-series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/all-v2',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          context: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 4])))
              .annotate({
                description: 'Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard',
              }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/on-deck',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          libraryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/remove-from-on-deck',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/currently-reading',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/refresh-metadata',
    sValidator('json', Schema.toStandardSchemaV1(RefreshSeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/scan',
    sValidator('json', Schema.toStandardSchemaV1(RefreshSeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/analyze',
    sValidator('json', Schema.toStandardSchemaV1(RefreshSeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/metadata',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/metadata',
    sValidator('json', Schema.toStandardSchemaV1(UpdateSeriesMetadataDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/series-by-collection',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/series-by-ids',
    sValidator('json', Schema.toStandardSchemaV1(SeriesByIdsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/age-rating',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ageRating: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/series-detail',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/related',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          relation: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(
                Schema.decodeTo(
                  Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16]),
                ),
              )
              .annotate({
                description:
                  'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/all-related',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/update-related',
    sValidator('json', Schema.toStandardSchemaV1(UpdateRelatedSeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/external-series-detail',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          aniListId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          malId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          mangaBakaId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          hardcoverId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          recommendedSeriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/next-expected',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/match',
    sValidator('json', Schema.toStandardSchemaV1(MatchSeriesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/update-match',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          provider: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([2, 3, 4])))
              .annotate({
                description:
                  'Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup',
              }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExternalMetadataIdsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/dont-match',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          dontMatch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/match-info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Series/series-with-annotations', (c) => { throw new Error('Not implemented') })
  .post('/api/Server/clear-cache', (c) => { throw new Error('Not implemented') })
  .post('/api/Server/cleanup-want-to-read', (c) => { throw new Error('Not implemented') })
  .post('/api/Server/cleanup', (c) => { throw new Error('Not implemented') })
  .post('/api/Server/backup-db', (c) => { throw new Error('Not implemented') })
  .post('/api/Server/analyze-files', (c) => { throw new Error('Not implemented') })
  .get('/api/Server/server-info-slim', (c) => { throw new Error('Not implemented') })
  .post('/api/Server/convert-media', (c) => { throw new Error('Not implemented') })
  .get('/api/Server/logs', (c) => { throw new Error('Not implemented') })
  .post('/api/Server/debug-export', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Server/debug-export/:exportId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ exportId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Server/check-for-updates', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Server/check-update',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceRefresh: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/check-out-of-date',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stableOnly: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/changelog',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Server/jobs', (c) => { throw new Error('Not implemented') })
  .get('/api/Server/activity', (c) => { throw new Error('Not implemented') })
  .get('/api/Server/media-errors', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Server/media-errors/dismiss',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/media-errors/undismiss',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/media-errors-for-series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/Server/clear-media-alerts', (c) => { throw new Error('Not implemented') })
  .post('/api/Server/bust-kavitaplus-cache', (c) => { throw new Error('Not implemented') })
  .post('/api/Server/sync-themes', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Server/is-task-running',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          methodName: Schema.optionalKey(Schema.String),
          queue: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Settings/base-url', (c) => { throw new Error('Not implemented') })
  .get('/api/Settings', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Settings',
    sValidator('json', Schema.toStandardSchemaV1(ServerSettingDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/Settings/reset', (c) => { throw new Error('Not implemented') })
  .post('/api/Settings/reset-ip-addresses', (c) => { throw new Error('Not implemented') })
  .post('/api/Settings/reset-base-url', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Settings/is-email-setup',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forDevice: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Settings/task-frequencies', (c) => { throw new Error('Not implemented') })
  .get('/api/Settings/library-types', (c) => { throw new Error('Not implemented') })
  .get('/api/Settings/log-levels', (c) => { throw new Error('Not implemented') })
  .get('/api/Settings/opds-enabled', (c) => { throw new Error('Not implemented') })
  .get('/api/Settings/kobo-enabled', (c) => { throw new Error('Not implemented') })
  .get('/api/Settings/kepubify-supported', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Settings/kepubify',
    sValidator('json', Schema.toStandardSchemaV1(UpdateKepubifyDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/is-valid-cron',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cronExpression: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/Settings/test-email-url', (c) => { throw new Error('Not implemented') })
  .get('/api/Settings/metadata-settings', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Settings/metadata-settings',
    sValidator('json', Schema.toStandardSchemaV1(MetadataSettingsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/run-metadata-mappings',
    sValidator('json', Schema.toStandardSchemaV1(RunMetadataMappingsRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/import-field-mappings',
    sValidator('json', Schema.toStandardSchemaV1(ImportFieldMappingsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Settings/oidc', (c) => { throw new Error('Not implemented') })
  .post('/api/Settings/reset-external-ids', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Settings/is-valid-authority',
    sValidator('json', Schema.toStandardSchemaV1(AuthorityValidationDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Stats/server/stats', (c) => { throw new Error('Not implemented') })
  .get('/api/Stats/server/count/publication-status', (c) => { throw new Error('Not implemented') })
  .get('/api/Stats/server/count/manga-format', (c) => { throw new Error('Not implemented') })
  .get('/api/Stats/popular-decades', (c) => { throw new Error('Not implemented') })
  .get('/api/Stats/popular-libraries', (c) => { throw new Error('Not implemented') })
  .get('/api/Stats/popular-series', (c) => { throw new Error('Not implemented') })
  .get('/api/Stats/popular-reading-list', (c) => { throw new Error('Not implemented') })
  .get('/api/Stats/popular-genres', (c) => { throw new Error('Not implemented') })
  .get('/api/Stats/popular-tags', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Stats/popular-people',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])))
              .annotate({
                description:
                  'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/most-active-users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Stats/server/file-breakdown', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Stats/server/file-extension',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fileExtension: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reading-counts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/day-breakdown',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/pages-per-year',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/words-per-year',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Stats/files-added-over-time', (c) => { throw new Error('Not implemented') })
  .get('/api/Stats/device/client-type', (c) => { throw new Error('Not implemented') })
  .get('/api/Stats/device/device-type', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Stats/reading-activity',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          year: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reading-pace',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          year: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          booksOnly: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/genre-breakdown',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/tag-breakdown',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/page-spread',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/word-spread',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/favorite-authors',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/avg-time-by-hour',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reads-by-month',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/total-reads',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/user-stats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/user-read',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reading-history',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          TimeZoneId: Schema.optionalKey(Schema.String),
          EndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Libraries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reading-history/series/:seriesId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tzId: Schema.optionalKey(Schema.String),
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stream/dashboard',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visibleOnly: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stream/sidenav',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visibleOnly: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Stream/external-sources', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Stream/create-external-source',
    sValidator('json', Schema.toStandardSchemaV1(ExternalSourceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/update-external-source',
    sValidator('json', Schema.toStandardSchemaV1(ExternalSourceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/external-source-exists',
    sValidator('json', Schema.toStandardSchemaV1(ExternalSourceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Stream/delete-external-source',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalSourceId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/add-dashboard-stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          smartFilterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/update-dashboard-stream',
    sValidator('json', Schema.toStandardSchemaV1(DashboardStreamDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/update-dashboard-position',
    sValidator('json', Schema.toStandardSchemaV1(UpdateStreamPositionDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/add-sidenav-stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          smartFilterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/add-sidenav-stream-from-external-source',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalSourceId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/update-sidenav-stream',
    sValidator('json', Schema.toStandardSchemaV1(SideNavStreamDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/update-sidenav-position',
    sValidator('json', Schema.toStandardSchemaV1(UpdateStreamPositionDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/bulk-sidenav-stream-visibility',
    sValidator('json', Schema.toStandardSchemaV1(BulkUpdateSideNavStreamVisibilityDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Stream/smart-filter-side-nav-stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sideNavStreamId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Stream/smart-filter-dashboard-stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardStreamId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tachiyomi/latest-chapter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Tachiyomi/mark-chapter-until-as-read',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          chapterNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          generateReadingSessions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Theme', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/Theme',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          themeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Theme/update-default',
    sValidator('json', Schema.toStandardSchemaV1(UpdateDefaultThemeDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Theme/download-content',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          themeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Theme/browse', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/Theme/download-theme',
    sValidator('json', Schema.toStandardSchemaV1(DownloadableSiteThemeDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Theme/upload-theme',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formFile: Schema.optionalKey(Schema.instanceOf(File).annotate({ description: '' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/upload-by-url',
    sValidator('json', Schema.toStandardSchemaV1(UploadUrlDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/upload-chapter-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapterId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/upload-volume-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/upload-series-cover',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/upload-by-file',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'The image file to stage' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/series',
    sValidator('json', Schema.toStandardSchemaV1(UploadCoverFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/collection',
    sValidator('json', Schema.toStandardSchemaV1(UploadCoverFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/reading-list',
    sValidator('json', Schema.toStandardSchemaV1(UploadCoverFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/chapter',
    sValidator('json', Schema.toStandardSchemaV1(UploadCoverFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/volume',
    sValidator('json', Schema.toStandardSchemaV1(UploadCoverFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/library',
    sValidator('json', Schema.toStandardSchemaV1(UploadCoverFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/person',
    sValidator('json', Schema.toStandardSchemaV1(UploadCoverFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/user',
    sValidator('json', Schema.toStandardSchemaV1(UploadCoverFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Users/delete-user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includePending: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/profile-info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/has-profile-shared',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/has-reading-progress',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/has-library-access',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Users/update-preferences',
    sValidator('json', Schema.toStandardSchemaV1(UserPreferencesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Users/get-preferences', (c) => { throw new Error('Not implemented') })
  .get('/api/Users/kobo-sync-points', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/Users/kobo-sync-point',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          syncPointId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Users/kobo-sync-point/undo-remove-books',
    sValidator('json', Schema.toStandardSchemaV1(UndoKoboRemoveBookDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Users/names', (c) => { throw new Error('Not implemented') })
  .get('/api/Users/tokens', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Volume',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Volume',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          volumeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Volume/update',
    sValidator('json', Schema.toStandardSchemaV1(UpdateVolumeDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Volume/multiple',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/want-to-read/v2',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          PageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SeriesFilterV2DtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/want-to-read',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seriesId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/want-to-read/add-series',
    sValidator('json', Schema.toStandardSchemaV1(UpdateWantToReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/want-to-read/remove-series',
    sValidator('json', Schema.toStandardSchemaV1(UpdateWantToReadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
