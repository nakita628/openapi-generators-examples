import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GdataBlobstore2InfoSchema = v.pipe(
  v.partial(
    v.object({
      blobGeneration: v.pipe(v.string(), v.description('The blob generation id.')),
      blobId: v.pipe(
        v.string(),
        v.description('The blob id, e.g., /blobstore/prod/playground/scotty'),
      ),
      downloadReadHandle: v.pipe(
        v.string(),
        v.description(
          'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
        ),
      ),
      readToken: v.pipe(
        v.string(),
        v.description(
          'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
        ),
      ),
      uploadMetadataContainer: v.pipe(
        v.string(),
        v.description(
          'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
        ),
      ),
    }),
  ),
  v.description('Information to read/write to blobstore2.'),
)

export type GdataBlobstore2Info = v.InferOutput<typeof GdataBlobstore2InfoSchema>

export const GdataObjectIdSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.pipe(
        v.string(),
        v.description('The name of the bucket to which this object belongs.'),
      ),
      generation: v.pipe(
        v.string(),
        v.description(
          'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
        ),
      ),
      objectName: v.pipe(v.string(), v.description('The name of the object.')),
    }),
  ),
  v.description(
    'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
  ),
)

export type GdataObjectId = v.InferOutput<typeof GdataObjectIdSchema>

export const GdataCompositeMediaSchema = v.pipe(
  v.partial(
    v.object({
      blobRef: v.pipe(
        v.string(),
        v.description(
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
        ),
      ),
      blobstore2Info: v.pipe(
        GdataBlobstore2InfoSchema,
        v.description(
          'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
        ),
      ),
      cosmoBinaryReference: v.pipe(
        v.string(),
        v.description(
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
        ),
      ),
      crc32cHash: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('crc32.c hash for the payload.'),
      ),
      inline: v.pipe(v.string(), v.description('Media data, set if reference_type is INLINE')),
      length: v.pipe(v.string(), v.description('Size of the data, in bytes')),
      md5Hash: v.pipe(v.string(), v.description('MD5 hash for the payload.')),
      objectId: v.pipe(
        GdataObjectIdSchema,
        v.description('Reference to a TI Blob, set if reference_type is BIGSTORE_REF.'),
      ),
      path: v.pipe(v.string(), v.description('Path to the data, set if reference_type is PATH')),
      referenceType: v.pipe(
        v.picklist(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE']),
        v.description('Describes what the field reference contains.'),
      ),
      sha1Hash: v.pipe(v.string(), v.description('SHA-1 hash for the payload.')),
    }),
  ),
  v.description(
    'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
  ),
)

export type GdataCompositeMedia = v.InferOutput<typeof GdataCompositeMediaSchema>

export const GdataContentTypeInfoSchema = v.pipe(
  v.partial(
    v.object({
      bestGuess: v.pipe(
        v.string(),
        v.description("Scotty's best guess of what the content type of the file is."),
      ),
      fromBytes: v.pipe(
        v.string(),
        v.description(
          'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
        ),
      ),
      fromFileName: v.pipe(
        v.string(),
        v.description(
          'The content type of the file derived from the file extension of the original file name used by the client.',
        ),
      ),
      fromHeader: v.pipe(
        v.string(),
        v.description(
          'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
        ),
      ),
      fromUrlPath: v.pipe(
        v.string(),
        v.description(
          'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
        ),
      ),
    }),
  ),
  v.description(
    "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
  ),
)

export type GdataContentTypeInfo = v.InferOutput<typeof GdataContentTypeInfoSchema>

export const GdataDiffChecksumsResponseSchema = v.pipe(
  v.partial(
    v.object({
      checksumsLocation: v.pipe(
        GdataCompositeMediaSchema,
        v.description(
          'Exactly one of these fields must be populated. If checksums_location is filled, the server will return the corresponding contents to the user. If object_location is filled, the server will calculate the checksums based on the content there and return that to the user. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
        ),
      ),
      chunkSizeBytes: v.pipe(
        v.string(),
        v.description('The chunk size of checksums. Must be a multiple of 256KB.'),
      ),
      objectLocation: v.pipe(
        GdataCompositeMediaSchema,
        v.description(
          'If set, calculate the checksums based on the contents and return them to the caller.',
        ),
      ),
      objectSizeBytes: v.pipe(v.string(), v.description('The total size of the server object.')),
      objectVersion: v.pipe(
        v.string(),
        v.description('The object version of the object the checksums are being returned for.'),
      ),
    }),
  ),
  v.description(
    'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  ),
)

export type GdataDiffChecksumsResponse = v.InferOutput<typeof GdataDiffChecksumsResponseSchema>

export const GdataDiffDownloadResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectLocation: v.pipe(
        GdataCompositeMediaSchema,
        v.description('The original object location.'),
      ),
    }),
  ),
  v.description(
    'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  ),
)

export type GdataDiffDownloadResponse = v.InferOutput<typeof GdataDiffDownloadResponseSchema>

export const GdataDiffUploadRequestSchema = v.pipe(
  v.partial(
    v.object({
      checksumsInfo: v.pipe(
        GdataCompositeMediaSchema,
        v.description(
          'The location of the checksums for the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
        ),
      ),
      objectInfo: v.pipe(
        GdataCompositeMediaSchema,
        v.description(
          'The location of the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received.',
        ),
      ),
      objectVersion: v.pipe(
        v.string(),
        v.description(
          'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
        ),
      ),
    }),
  ),
  v.description(
    'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  ),
)

export type GdataDiffUploadRequest = v.InferOutput<typeof GdataDiffUploadRequestSchema>

export const GdataDiffUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectVersion: v.pipe(
        v.string(),
        v.description(
          'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
        ),
      ),
      originalObject: v.pipe(
        GdataCompositeMediaSchema,
        v.description(
          'The location of the original file for a diff upload request. Must be filled in if responding to an upload start notification.',
        ),
      ),
    }),
  ),
  v.description(
    'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  ),
)

export type GdataDiffUploadResponse = v.InferOutput<typeof GdataDiffUploadResponseSchema>

export const GdataDiffVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectSizeBytes: v.pipe(v.string(), v.description('The total size of the server object.')),
      objectVersion: v.pipe(
        v.string(),
        v.description('The version of the object stored at the server.'),
      ),
    }),
  ),
  v.description(
    'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  ),
)

export type GdataDiffVersionResponse = v.InferOutput<typeof GdataDiffVersionResponseSchema>

export const GdataDownloadParametersSchema = v.pipe(
  v.partial(
    v.object({
      allowGzipCompression: v.pipe(
        v.boolean(),
        v.description(
          "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
        ),
      ),
      ignoreRange: v.pipe(
        v.boolean(),
        v.description(
          'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
        ),
      ),
    }),
  ),
  v.description('Parameters specific to media downloads.'),
)

export type GdataDownloadParameters = v.InferOutput<typeof GdataDownloadParametersSchema>

export const GdataMediaSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.string(),
        v.description(
          'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
        ),
      ),
      bigstoreObjectRef: v.pipe(v.string(), v.description('Use object_id instead.')),
      blobRef: v.pipe(
        v.string(),
        v.description(
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
        ),
      ),
      blobstore2Info: v.pipe(
        GdataBlobstore2InfoSchema,
        v.description(
          'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
        ),
      ),
      compositeMedia: v.pipe(
        v.array(GdataCompositeMediaSchema),
        v.description(
          'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
        ),
      ),
      contentType: v.pipe(v.string(), v.description('MIME type of the data')),
      contentTypeInfo: v.pipe(
        GdataContentTypeInfoSchema,
        v.description('Extended content type information provided for Scotty uploads.'),
      ),
      cosmoBinaryReference: v.pipe(
        v.string(),
        v.description(
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
        ),
      ),
      crc32cHash: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
        ),
      ),
      diffChecksumsResponse: v.pipe(
        GdataDiffChecksumsResponseSchema,
        v.description('Set if reference_type is DIFF_CHECKSUMS_RESPONSE.'),
      ),
      diffDownloadResponse: v.pipe(
        GdataDiffDownloadResponseSchema,
        v.description('Set if reference_type is DIFF_DOWNLOAD_RESPONSE.'),
      ),
      diffUploadRequest: v.pipe(
        GdataDiffUploadRequestSchema,
        v.description('Set if reference_type is DIFF_UPLOAD_REQUEST.'),
      ),
      diffUploadResponse: v.pipe(
        GdataDiffUploadResponseSchema,
        v.description('Set if reference_type is DIFF_UPLOAD_RESPONSE.'),
      ),
      diffVersionResponse: v.pipe(
        GdataDiffVersionResponseSchema,
        v.description('Set if reference_type is DIFF_VERSION_RESPONSE.'),
      ),
      downloadParameters: v.pipe(
        GdataDownloadParametersSchema,
        v.description('Parameters for a media download.'),
      ),
      filename: v.pipe(v.string(), v.description('Original file name')),
      hash: v.pipe(
        v.string(),
        v.description(
          'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
        ),
      ),
      hashVerified: v.pipe(
        v.boolean(),
        v.description(
          "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
        ),
      ),
      inline: v.pipe(v.string(), v.description('Media data, set if reference_type is INLINE')),
      isPotentialRetry: v.pipe(
        v.boolean(),
        v.description(
          '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
        ),
      ),
      length: v.pipe(v.string(), v.description('Size of the data, in bytes')),
      md5Hash: v.pipe(v.string(), v.description('Scotty-provided MD5 hash for an upload.')),
      mediaId: v.pipe(
        v.string(),
        v.description(
          'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
        ),
      ),
      objectId: v.pipe(
        GdataObjectIdSchema,
        v.description('Reference to a TI Blob, set if reference_type is BIGSTORE_REF.'),
      ),
      path: v.pipe(v.string(), v.description('Path to the data, set if reference_type is PATH')),
      referenceType: v.pipe(
        v.picklist([
          'PATH',
          'BLOB_REF',
          'INLINE',
          'GET_MEDIA',
          'COMPOSITE_MEDIA',
          'BIGSTORE_REF',
          'DIFF_VERSION_RESPONSE',
          'DIFF_CHECKSUMS_RESPONSE',
          'DIFF_DOWNLOAD_RESPONSE',
          'DIFF_UPLOAD_REQUEST',
          'DIFF_UPLOAD_RESPONSE',
          'COSMO_BINARY_REFERENCE',
          'ARBITRARY_BYTES',
        ]),
        v.description('Describes what the field reference contains.'),
      ),
      sha1Hash: v.pipe(v.string(), v.description('Scotty-provided SHA1 hash for an upload.')),
      sha256Hash: v.pipe(v.string(), v.description('Scotty-provided SHA256 hash for an upload.')),
      timestamp: v.pipe(
        v.string(),
        v.description(
          'Time at which the media data was last updated, in milliseconds since UNIX epoch',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description('A unique fingerprint/version id for the media data'),
      ),
    }),
  ),
  v.description('A reference to data stored on the filesystem, on GFS or in blobstore.'),
)

export type GdataMedia = v.InferOutput<typeof GdataMediaSchema>

export const GoogleFirebaseAppdistroV1TestCertificateSchema = v.pipe(
  v.partial(
    v.object({
      hashMd5: v.pipe(
        v.string(),
        v.description('Hex string of MD5 hash of the test certificate used to resign the AAB'),
      ),
      hashSha1: v.pipe(
        v.string(),
        v.description('Hex string of SHA1 hash of the test certificate used to resign the AAB'),
      ),
      hashSha256: v.pipe(
        v.string(),
        v.description('Hex string of SHA256 hash of the test certificate used to resign the AAB'),
      ),
    }),
  ),
  v.description('App bundle test certificate'),
)

export type GoogleFirebaseAppdistroV1TestCertificate = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1TestCertificateSchema
>

export const GoogleFirebaseAppdistroV1AabInfoSchema = v.pipe(
  v.partial(
    v.object({
      integrationState: v.pipe(
        v.picklist([
          'AAB_INTEGRATION_STATE_UNSPECIFIED',
          'INTEGRATED',
          'PLAY_ACCOUNT_NOT_LINKED',
          'NO_APP_WITH_GIVEN_BUNDLE_ID_IN_PLAY_ACCOUNT',
          'APP_NOT_PUBLISHED',
          'AAB_STATE_UNAVAILABLE',
          'PLAY_IAS_TERMS_NOT_ACCEPTED',
        ]),
        v.description('App bundle integration state. Only valid for android apps.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the `AabInfo` resource. Format: `projects/{project_number}/apps/{app}/aabInfo`',
        ),
      ),
      testCertificate: v.pipe(
        GoogleFirebaseAppdistroV1TestCertificateSchema,
        v.description(
          'App bundle test certificate generated for the app. Set after the first app bundle is uploaded for this app.',
        ),
      ),
    }),
  ),
  v.description('Android App Bundle (AAB) information for a Firebase app.'),
)

export type GoogleFirebaseAppdistroV1AabInfo = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1AabInfoSchema
>

export const GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema = v.pipe(
  v.partial(
    v.object({
      emails: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The email addresses of the tester resources to create. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
        ),
      ),
    }),
  ),
  v.description('The Request message for batch adding testers'),
)

export type GoogleFirebaseAppdistroV1BatchAddTestersRequest = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema
>

export const GoogleFirebaseAppdistroV1TesterSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The name of the tester associated with the Google account used to accept the tester invitation.',
        ),
      ),
      groups: v.pipe(
        v.array(v.string()),
        v.description('The resource names of the groups this tester belongs to.'),
      ),
      lastActivityTime: v.pipe(
        v.string(),
        v.description(
          "Output only. The time the tester was last active. This is the most recent time the tester installed one of the apps. If they've never installed one or if the release no longer exists, this is the time the tester was added to the project.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the tester resource. Format: `projects/{project_number}/testers/{email_address}`',
        ),
      ),
    }),
  ),
  v.description('A person that can be invited to test apps in a Firebase project.'),
)

export type GoogleFirebaseAppdistroV1Tester = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1TesterSchema
>

export const GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema = v.pipe(
  v.partial(
    v.object({
      testers: v.pipe(
        v.array(GoogleFirebaseAppdistroV1TesterSchema),
        v.description('The testers which are created and/or already exist'),
      ),
    }),
  ),
  v.description('The Response message for `BatchAddTesters`.'),
)

export type GoogleFirebaseAppdistroV1BatchAddTestersResponse = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema = v.pipe(
  v.partial(
    v.object({
      names: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The names of the release resources to delete. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}` A maximum of 100 releases can be deleted per request.',
        ),
      ),
    }),
  ),
  v.description('The request message for `BatchDeleteReleases`.'),
)

export type GoogleFirebaseAppdistroV1BatchDeleteReleasesRequest = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      createMissingTesters: v.pipe(
        v.boolean(),
        v.description(
          "Indicates whether to create tester resources based on `emails` if they don't exist yet.",
        ),
      ),
      emails: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The emails of the testers to be added to the group. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
        ),
      ),
    }),
  ),
  v.description('The request message for `BatchJoinGroup`'),
)

export type GoogleFirebaseAppdistroV1BatchJoinGroupRequest = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      emails: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The email addresses of the testers to be removed from the group. A maximum of 999 and a minimum of 1 testers can be removed in a batch.',
        ),
      ),
    }),
  ),
  v.description('Request message for `BatchLeaveGroup`'),
)

export type GoogleFirebaseAppdistroV1BatchLeaveGroupRequest = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema = v.pipe(
  v.partial(
    v.object({
      emails: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The email addresses of the tester resources to removed. A maximum of 999 and a minimum of 1 testers can be deleted in a batch.',
        ),
      ),
    }),
  ),
  v.description('The request message for `BatchRemoveTesters`.'),
)

export type GoogleFirebaseAppdistroV1BatchRemoveTestersRequest = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema
>

export const GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema = v.pipe(
  v.partial(
    v.object({
      emails: v.pipe(v.array(v.string()), v.description('List of deleted tester emails')),
    }),
  ),
  v.description('The response message for `BatchRemoveTesters`'),
)

export type GoogleFirebaseAppdistroV1BatchRemoveTestersResponse = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema = v.pipe(
  v.partial(
    v.object({
      groupAliases: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of group aliases (IDs) to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
        ),
      ),
      testerEmails: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of tester email addresses to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
        ),
      ),
    }),
  ),
  v.description('The request message for `DistributeRelease`.'),
)

export type GoogleFirebaseAppdistroV1DistributeReleaseRequest = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema
>

export const GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The response message for `DistributeRelease`.'),
)

export type GoogleFirebaseAppdistroV1DistributeReleaseResponse = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema
>

export const GoogleFirebaseAppdistroV1FeedbackReportSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the feedback report was created.'),
        v.metadata({ readOnly: true }),
      ),
      firebaseConsoleUri: v.pipe(
        v.string(),
        v.description(
          'Output only. A link to the Firebase console displaying the feedback report.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the feedback report resource. Format: `projects/{project_number}/apps/{app}/releases/{release}/feedbackReports/{feedback_report}`',
        ),
      ),
      screenshotUri: v.pipe(
        v.string(),
        v.description(
          'Output only. A signed link (which expires in one hour) that lets you directly download the screenshot.',
        ),
        v.metadata({ readOnly: true }),
      ),
      tester: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the tester who submitted the feedback report.',
        ),
        v.metadata({ readOnly: true }),
      ),
      text: v.pipe(
        v.string(),
        v.description('Output only. The text of the feedback report.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A feedback report submitted by a tester for a release.'),
)

export type GoogleFirebaseAppdistroV1FeedbackReport = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1FeedbackReportSchema
>

export const GoogleFirebaseAppdistroV1GroupSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('Required. The display name of the group.')),
      inviteLinkCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of invite links for this group.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the group resource. Format: `projects/{project_number}/groups/{group_alias}`',
        ),
      ),
      releaseCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of releases this group is permitted to access.'),
        v.metadata({ readOnly: true }),
      ),
      testerCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of testers who are members of this group.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A group which can contain testers. A group can be invited to test apps in a Firebase project.',
  ),
)

export type GoogleFirebaseAppdistroV1Group = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1GroupSchema
>

export const GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      feedbackReports: v.pipe(
        v.array(GoogleFirebaseAppdistroV1FeedbackReportSchema),
        v.description('The feedback reports'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('The response message for `ListFeedbackReports`.'),
)

export type GoogleFirebaseAppdistroV1ListFeedbackReportsResponse = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema
>

export const GoogleFirebaseAppdistroV1ListGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      groups: v.pipe(
        v.array(GoogleFirebaseAppdistroV1GroupSchema),
        v.description('The groups listed.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('The response message for `ListGroups`.'),
)

export type GoogleFirebaseAppdistroV1ListGroupsResponse = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1ListGroupsResponseSchema
>

export const GoogleFirebaseAppdistroV1ReleaseNotesSchema = v.pipe(
  v.partial(
    v.object({ text: v.pipe(v.string(), v.description('The text of the release notes.')) }),
  ),
  v.description('Notes that belong to a release.'),
)

export type GoogleFirebaseAppdistroV1ReleaseNotes = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1ReleaseNotesSchema
>

export const GoogleFirebaseAppdistroV1ReleaseSchema = v.pipe(
  v.partial(
    v.object({
      binaryDownloadUri: v.pipe(
        v.string(),
        v.description(
          'Output only. A signed link (which expires in one hour) to directly download the app binary (IPA/APK/AAB) file.',
        ),
        v.metadata({ readOnly: true }),
      ),
      buildVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. Build version of the release. For an Android release, the build version is the `versionCode`. For an iOS release, the build version is the `CFBundleVersion`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the release was created.'),
        v.metadata({ readOnly: true }),
      ),
      displayVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. Display version of the release. For an Android release, the display version is the `versionName`. For an iOS release, the display version is the `CFBundleShortVersionString`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      firebaseConsoleUri: v.pipe(
        v.string(),
        v.description('Output only. A link to the Firebase console displaying a single release.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the release resource. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}`',
        ),
      ),
      releaseNotes: v.pipe(
        GoogleFirebaseAppdistroV1ReleaseNotesSchema,
        v.description('Notes of the release.'),
      ),
      testingUri: v.pipe(
        v.string(),
        v.description(
          'Output only. A link to the release in the tester web clip or Android app that lets testers (which were granted access to the app) view release notes and install the app onto their devices.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A release of a Firebase app.'),
)

export type GoogleFirebaseAppdistroV1Release = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1ReleaseSchema
>

export const GoogleFirebaseAppdistroV1ListReleasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      releases: v.pipe(
        v.array(GoogleFirebaseAppdistroV1ReleaseSchema),
        v.description('The releases'),
      ),
    }),
  ),
  v.description('The response message for `ListReleases`.'),
)

export type GoogleFirebaseAppdistroV1ListReleasesResponse = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1ListReleasesResponseSchema
>

export const GoogleFirebaseAppdistroV1ListTestersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      testers: v.pipe(
        v.array(GoogleFirebaseAppdistroV1TesterSchema),
        v.description('The testers listed.'),
      ),
    }),
  ),
  v.description('The response message for `ListTesters`.'),
)

export type GoogleFirebaseAppdistroV1ListTestersResponse = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1ListTestersResponseSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Operation metadata for `UploadRelease`.'),
)

export type GoogleFirebaseAppdistroV1UploadReleaseMetadata = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseRequestSchema = v.pipe(
  v.partial(v.object({ blob: v.pipe(GdataMediaSchema, v.description('Binary to upload')) })),
  v.description('Request message for `UploadRelease`.'),
)

export type GoogleFirebaseAppdistroV1UploadReleaseRequest = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1UploadReleaseRequestSchema
>

export const GoogleFirebaseAppdistroV1UploadReleaseResponseSchema = v.pipe(
  v.partial(
    v.object({
      release: v.pipe(
        GoogleFirebaseAppdistroV1ReleaseSchema,
        v.description('Release associated with the uploaded binary.'),
      ),
      result: v.pipe(
        v.picklist([
          'UPLOAD_RELEASE_RESULT_UNSPECIFIED',
          'RELEASE_CREATED',
          'RELEASE_UPDATED',
          'RELEASE_UNMODIFIED',
        ]),
        v.description('Result of upload release.'),
      ),
    }),
  ),
  v.description('Response message for `UploadRelease`.'),
)

export type GoogleFirebaseAppdistroV1UploadReleaseResponse = v.InferOutput<
  typeof GoogleFirebaseAppdistroV1UploadReleaseResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type GoogleLongrunningCancelOperationRequest = v.InferOutput<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        GoogleRpcStatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(GoogleLongrunningOperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleLongrunningWaitOperationRequestSchema = v.pipe(
  v.partial(
    v.object({
      timeout: v.pipe(
        v.string(),
        v.description(
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
        ),
      ),
    }),
  ),
  v.description('The request message for Operations.WaitOperation.'),
)

export type GoogleLongrunningWaitOperationRequest = v.InferOutput<
  typeof GoogleLongrunningWaitOperationRequestSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1AppReleasesUploadHandler = defineHandler({
  param: v.object({ app: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleLongrunningOperationSchema,
})

export const postV1GroupBatchJoinHandler = defineHandler({
  param: v.object({ group: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1GroupBatchLeaveHandler = defineHandler({
  param: v.object({ group: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleFirebaseAppdistroV1GroupSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: GoogleFirebaseAppdistroV1TesterSchema,
  response: GoogleFirebaseAppdistroV1TesterSchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleLongrunningCancelOperationRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1NameDistributeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema,
  response: GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema,
})

export const postV1NameWaitHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleLongrunningWaitOperationRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentFeedbackReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema,
})

export const getV1ParentGroupsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleFirebaseAppdistroV1ListGroupsResponseSchema,
})

export const postV1ParentGroupsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      groupId: v.string(),
    }),
  ),
  json: GoogleFirebaseAppdistroV1GroupSchema,
  response: GoogleFirebaseAppdistroV1GroupSchema,
})

export const getV1ParentReleasesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleFirebaseAppdistroV1ListReleasesResponseSchema,
})

export const postV1ParentReleasesBatchDeleteHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV1ParentTestersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleFirebaseAppdistroV1ListTestersResponseSchema,
})

export const postV1ProjectTestersBatchAddHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema,
  response: GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema,
})

export const postV1ProjectTestersBatchRemoveHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema,
  response: GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema,
})
