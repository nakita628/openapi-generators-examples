import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const modalitiesRouter = t.router({
  getModalities: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type('unknown').describe(
        'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModalitiesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('List of the available operations'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModalitiesId: t.procedure
    .input(
      type({
        id: 'string',
        'AET?': type('string').describe('AET of the remote DICOM modality'),
        'AllowEcho?': type('boolean').describe(
          'Whether to accept C-ECHO SCU commands issued by the remote modality',
        ),
        'AllowFind?': type('boolean').describe(
          'Whether to accept C-FIND SCU commands issued by the remote modality',
        ),
        'AllowFindWorklist?': type('boolean').describe(
          'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
        ),
        'AllowGet?': type('boolean').describe(
          'Whether to accept C-GET SCU commands issued by the remote modality',
        ),
        'AllowMove?': type('boolean').describe(
          'Whether to accept C-MOVE SCU commands issued by the remote modality',
        ),
        'AllowStorageCommitment?': type('boolean').describe(
          'Whether to accept storage commitment requests issued by the remote modality',
        ),
        'AllowStore?': type('boolean').describe(
          'Whether to accept C-STORE SCU commands issued by the remote modality',
        ),
        'AllowTranscoding?': type('boolean').describe(
          'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
        ),
        'Host?': type('string').describe(
          'Host address of the remote DICOM modality (typically, an IP address)',
        ),
        'Manufacturer?': type('string').describe(
          'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
        ),
        'Port?': type('number').describe('TCP port of the remote DICOM modality'),
        'UseDicomTls?': type('boolean').describe(
          'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModalitiesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getModalitiesIdConfiguration: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('Configuration of the modality'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdEcho: t.procedure
    .input(
      type({
        id: 'string',
        'CheckFind?': type('boolean').describe(
          'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
        ),
        'Timeout?': type('number').describe('Timeout for the C-ECHO command, in seconds'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFind: t.procedure
    .input(
      type({
        id: 'string',
        body: type('unknown').describe(
          'Associative array containing the query on the values of the DICOM tags',
        ),
      }),
    )
    .output(
      type('unknown').describe(
        'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindInstance: t.procedure
    .input(
      type({
        id: 'string',
        body: type('unknown').describe(
          'Associative array containing the query on the values of the DICOM tags',
        ),
      }),
    )
    .output(
      type('unknown').describe('JSON array describing the DICOM tags of the matching instances'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindPatient: t.procedure
    .input(
      type({
        id: 'string',
        body: type('unknown').describe(
          'Associative array containing the query on the values of the DICOM tags',
        ),
      }),
    )
    .output(
      type('unknown').describe('JSON array describing the DICOM tags of the matching patients'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindSeries: t.procedure
    .input(
      type({
        id: 'string',
        body: type('unknown').describe(
          'Associative array containing the query on the values of the DICOM tags',
        ),
      }),
    )
    .output(type('unknown').describe('JSON array describing the DICOM tags of the matching series'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindStudy: t.procedure
    .input(
      type({
        id: 'string',
        body: type('unknown').describe(
          'Associative array containing the query on the values of the DICOM tags',
        ),
      }),
    )
    .output(
      type('unknown').describe('JSON array describing the DICOM tags of the matching studies'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdFindWorklist: t.procedure
    .input(
      type({
        id: 'string',
        'Full?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        ),
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Short?': type('boolean').describe(
          'If set to `true`, report the DICOM tags in hexadecimal format',
        ),
      }),
    )
    .output(
      type('unknown').describe('JSON array describing the DICOM tags of the matching worklists'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdMove: t.procedure
    .input(
      type({
        id: 'string',
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Level?': type('string').describe(
          'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
        ),
        'LocalAet?': type('string').describe(
          'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Resources?': type(type({}))
          .array()
          .describe('List of queries identifying all the DICOM resources to be sent'),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'TargetAet?': type('string').describe(
          'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
        ),
        'Timeout?': type('number').describe('Timeout for the C-MOVE command, in seconds'),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdQuery: t.procedure
    .input(
      type({
        id: 'string',
        'Level?': type('string').describe(
          'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
        ),
        'LocalAet?': type('string').describe(
          'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        ),
        'Normalize?': type('boolean').describe(
          'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
        ),
        'Query?': type({}).describe(
          'Associative array containing the filter on the values of the DICOM tags',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
        ),
      }),
    )
    .output(
      type({
        'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
        'Path?': type({}).describe('Root path to the query in the REST API'),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdStorageCommitment: t.procedure
    .input(
      type({
        id: 'string',
        'DicomInstances?': type(type({}))
          .array()
          .describe(
            'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
          ),
        'Resources?': type('string[]').describe(
          'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
        ),
        'Timeout?': type('number').describe(
          'Timeout for the storage commitment command (new in Orthanc 1.9.1)',
        ),
      }),
    )
    .output(
      type({
        'ID?': type({}).describe(
          'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
        ),
        'Path?': type({}).describe('Root path to the storage commitment report in the REST API'),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdStore: t.procedure
    .input(
      type({
        id: 'string',
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'CalledAet?': type('string').describe(
          'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
        ),
        'Host?': type('string').describe(
          'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
        ),
        'LocalAet?': type('string').describe(
          'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
        ),
        'MoveOriginatorAet?': type('string').describe(
          'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
        ),
        'MoveOriginatorID?': type('number').describe(
          'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Port?': type('number').describe(
          'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Resources?': type('string[]').describe(
          'List of the Orthanc identifiers of all the DICOM resources to be sent',
        ),
        'StorageCommitment?': type('boolean').describe(
          'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Timeout?': type('number').describe('Timeout for the C-STORE command, in seconds'),
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModalitiesIdStoreStraight: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'SOPClassUID?': type('string').describe(
          'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
        ),
        'SOPInstanceUID?': type('string').describe(
          'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
        ),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
