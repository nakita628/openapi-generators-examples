import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GdataBlobstore2InfoSchema = type({
  'blobGeneration?': type('string').describe('The blob generation id.'),
  'blobId?': type('string').describe('The blob id, e.g., /blobstore/prod/playground/scotty'),
  'downloadReadHandle?': type('string').describe(
    'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
  ),
  'readToken?': type('string').describe(
    'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
  ),
  'uploadMetadataContainer?': type('string').describe(
    'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
  ),
}).describe('Information to read/write to blobstore2.')

export type GdataBlobstore2Info = typeof GdataBlobstore2InfoSchema.infer

export const GdataObjectIdSchema = type({
  'bucketName?': type('string').describe('The name of the bucket to which this object belongs.'),
  'generation?': type('string').describe(
    'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
  ),
  'objectName?': type('string').describe('The name of the object.'),
}).describe(
  'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
)

export type GdataObjectId = typeof GdataObjectIdSchema.infer

export const GdataCompositeMediaSchema = type({
  'blobRef?': type('string').describe(
    'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
  ),
  'blobstore2Info?': GdataBlobstore2InfoSchema.describe(
    'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
  ),
  'cosmoBinaryReference?': type('string').describe(
    "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
  ),
  'crc32cHash?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'crc32.c hash for the payload.',
  ),
  'inline?': type('string').describe('Media data, set if reference_type is INLINE'),
  'length?': type('string').describe('Size of the data, in bytes'),
  'md5Hash?': type('string').describe('MD5 hash for the payload.'),
  'objectId?': GdataObjectIdSchema.describe(
    'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
  ),
  'path?': type('string').describe('Path to the data, set if reference_type is PATH'),
  'referenceType?': type(
    "'PATH' | 'BLOB_REF' | 'INLINE' | 'BIGSTORE_REF' | 'COSMO_BINARY_REFERENCE'",
  ).describe('Describes what the field reference contains.'),
  'sha1Hash?': type('string').describe('SHA-1 hash for the payload.'),
}).describe(
  'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
)

export type GdataCompositeMedia = typeof GdataCompositeMediaSchema.infer

export const GdataContentTypeInfoSchema = type({
  'bestGuess?': type('string').describe(
    "Scotty's best guess of what the content type of the file is.",
  ),
  'fromBytes?': type('string').describe(
    'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
  ),
  'fromFileName?': type('string').describe(
    'The content type of the file derived from the file extension of the original file name used by the client.',
  ),
  'fromHeader?': type('string').describe(
    'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
  ),
  'fromUrlPath?': type('string').describe(
    'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
  ),
}).describe(
  "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
)

export type GdataContentTypeInfo = typeof GdataContentTypeInfoSchema.infer

export const GdataDiffChecksumsResponseSchema = type({
  'checksumsLocation?': GdataCompositeMediaSchema.describe(
    'Exactly one of these fields must be populated. If checksums_location is filled, the server will return the corresponding contents to the user. If object_location is filled, the server will calculate the checksums based on the content there and return that to the user. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
  ),
  'chunkSizeBytes?': type('string').describe(
    'The chunk size of checksums. Must be a multiple of 256KB.',
  ),
  'objectLocation?': GdataCompositeMediaSchema.describe(
    'If set, calculate the checksums based on the contents and return them to the caller.',
  ),
  'objectSizeBytes?': type('string').describe('The total size of the server object.'),
  'objectVersion?': type('string').describe(
    'The object version of the object the checksums are being returned for.',
  ),
}).describe(
  'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
)

export type GdataDiffChecksumsResponse = typeof GdataDiffChecksumsResponseSchema.infer

export const GdataDiffDownloadResponseSchema = type({
  'objectLocation?': GdataCompositeMediaSchema.describe('The original object location.'),
}).describe(
  'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
)

export type GdataDiffDownloadResponse = typeof GdataDiffDownloadResponseSchema.infer

export const GdataDiffUploadRequestSchema = type({
  'checksumsInfo?': GdataCompositeMediaSchema.describe(
    'The location of the checksums for the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
  ),
  'objectInfo?': GdataCompositeMediaSchema.describe(
    'The location of the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received.',
  ),
  'objectVersion?': type('string').describe(
    'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
  ),
}).describe(
  'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
)

export type GdataDiffUploadRequest = typeof GdataDiffUploadRequestSchema.infer

export const GdataDiffUploadResponseSchema = type({
  'objectVersion?': type('string').describe(
    'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
  ),
  'originalObject?': GdataCompositeMediaSchema.describe(
    'The location of the original file for a diff upload request. Must be filled in if responding to an upload start notification.',
  ),
}).describe(
  'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
)

export type GdataDiffUploadResponse = typeof GdataDiffUploadResponseSchema.infer

export const GdataDiffVersionResponseSchema = type({
  'objectSizeBytes?': type('string').describe('The total size of the server object.'),
  'objectVersion?': type('string').describe('The version of the object stored at the server.'),
}).describe(
  'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
)

export type GdataDiffVersionResponse = typeof GdataDiffVersionResponseSchema.infer

export const GdataDownloadParametersSchema = type({
  'allowGzipCompression?': type('boolean').describe(
    "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
  ),
  'ignoreRange?': type('boolean').describe(
    'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
  ),
}).describe('Parameters specific to media downloads.')

export type GdataDownloadParameters = typeof GdataDownloadParametersSchema.infer

export const GdataMediaSchema = type({
  'algorithm?': type('string').describe(
    'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
  ),
  'bigstoreObjectRef?': type('string').describe('Use object_id instead.'),
  'blobRef?': type('string').describe(
    'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
  ),
  'blobstore2Info?': GdataBlobstore2InfoSchema.describe(
    'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
  ),
  'compositeMedia?': type(GdataCompositeMediaSchema)
    .array()
    .describe(
      'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
    ),
  'contentType?': type('string').describe('MIME type of the data'),
  'contentTypeInfo?': GdataContentTypeInfoSchema.describe(
    'Extended content type information provided for Scotty uploads.',
  ),
  'cosmoBinaryReference?': type('string').describe(
    "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
  ),
  'crc32cHash?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
  ),
  'diffChecksumsResponse?': GdataDiffChecksumsResponseSchema.describe(
    'Set if reference_type is DIFF_CHECKSUMS_RESPONSE.',
  ),
  'diffDownloadResponse?': GdataDiffDownloadResponseSchema.describe(
    'Set if reference_type is DIFF_DOWNLOAD_RESPONSE.',
  ),
  'diffUploadRequest?': GdataDiffUploadRequestSchema.describe(
    'Set if reference_type is DIFF_UPLOAD_REQUEST.',
  ),
  'diffUploadResponse?': GdataDiffUploadResponseSchema.describe(
    'Set if reference_type is DIFF_UPLOAD_RESPONSE.',
  ),
  'diffVersionResponse?': GdataDiffVersionResponseSchema.describe(
    'Set if reference_type is DIFF_VERSION_RESPONSE.',
  ),
  'downloadParameters?': GdataDownloadParametersSchema.describe('Parameters for a media download.'),
  'filename?': type('string').describe('Original file name'),
  'hash?': type('string').describe(
    'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
  ),
  'hashVerified?': type('boolean').describe(
    "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
  ),
  'inline?': type('string').describe('Media data, set if reference_type is INLINE'),
  'isPotentialRetry?': type('boolean').describe(
    '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
  ),
  'length?': type('string').describe('Size of the data, in bytes'),
  'md5Hash?': type('string').describe('Scotty-provided MD5 hash for an upload.'),
  'mediaId?': type('string').describe(
    'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
  ),
  'objectId?': GdataObjectIdSchema.describe(
    'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
  ),
  'path?': type('string').describe('Path to the data, set if reference_type is PATH'),
  'referenceType?': type(
    "'PATH' | 'BLOB_REF' | 'INLINE' | 'GET_MEDIA' | 'COMPOSITE_MEDIA' | 'BIGSTORE_REF' | 'DIFF_VERSION_RESPONSE' | 'DIFF_CHECKSUMS_RESPONSE' | 'DIFF_DOWNLOAD_RESPONSE' | 'DIFF_UPLOAD_REQUEST' | 'DIFF_UPLOAD_RESPONSE' | 'COSMO_BINARY_REFERENCE' | 'ARBITRARY_BYTES'",
  ).describe('Describes what the field reference contains.'),
  'sha1Hash?': type('string').describe('Scotty-provided SHA1 hash for an upload.'),
  'sha256Hash?': type('string').describe('Scotty-provided SHA256 hash for an upload.'),
  'timestamp?': type('string').describe(
    'Time at which the media data was last updated, in milliseconds since UNIX epoch',
  ),
  'token?': type('string').describe('A unique fingerprint/version id for the media data'),
}).describe('A reference to data stored on the filesystem, on GFS or in blobstore.')

export type GdataMedia = typeof GdataMediaSchema.infer

export const GoogleFirebaseAppdistroV1TestCertificateSchema = type({
  'hashMd5?': type('string').describe(
    'Hex string of MD5 hash of the test certificate used to resign the AAB',
  ),
  'hashSha1?': type('string').describe(
    'Hex string of SHA1 hash of the test certificate used to resign the AAB',
  ),
  'hashSha256?': type('string').describe(
    'Hex string of SHA256 hash of the test certificate used to resign the AAB',
  ),
}).describe('App bundle test certificate')

export type GoogleFirebaseAppdistroV1TestCertificate =
  typeof GoogleFirebaseAppdistroV1TestCertificateSchema.infer

export const GoogleFirebaseAppdistroV1AabInfoSchema = type({
  'integrationState?': type(
    "'AAB_INTEGRATION_STATE_UNSPECIFIED' | 'INTEGRATED' | 'PLAY_ACCOUNT_NOT_LINKED' | 'NO_APP_WITH_GIVEN_BUNDLE_ID_IN_PLAY_ACCOUNT' | 'APP_NOT_PUBLISHED' | 'AAB_STATE_UNAVAILABLE' | 'PLAY_IAS_TERMS_NOT_ACCEPTED'",
  ).describe('App bundle integration state. Only valid for android apps.'),
  'name?': type('string').describe(
    'The name of the `AabInfo` resource. Format: `projects/{project_number}/apps/{app}/aabInfo`',
  ),
  'testCertificate?': GoogleFirebaseAppdistroV1TestCertificateSchema.describe(
    'App bundle test certificate generated for the app. Set after the first app bundle is uploaded for this app.',
  ),
}).describe('Android App Bundle (AAB) information for a Firebase app.')

export type GoogleFirebaseAppdistroV1AabInfo = typeof GoogleFirebaseAppdistroV1AabInfoSchema.infer

export const GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema = type({
  'emails?': type('string[]').describe(
    'Required. The email addresses of the tester resources to create. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
  ),
}).describe('The Request message for batch adding testers')

export type GoogleFirebaseAppdistroV1BatchAddTestersRequest =
  typeof GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema.infer

export const GoogleFirebaseAppdistroV1TesterSchema = type({
  'displayName?': type('string').describe(
    'The name of the tester associated with the Google account used to accept the tester invitation.',
  ),
  'groups?': type('string[]').describe('The resource names of the groups this tester belongs to.'),
  'lastActivityTime?': type('string').describe(
    "Output only. The time the tester was last active. This is the most recent time the tester installed one of the apps. If they've never installed one or if the release no longer exists, this is the time the tester was added to the project.",
  ),
  'name?': type('string').describe(
    'The name of the tester resource. Format: `projects/{project_number}/testers/{email_address}`',
  ),
}).describe('A person that can be invited to test apps in a Firebase project.')

export type GoogleFirebaseAppdistroV1Tester = typeof GoogleFirebaseAppdistroV1TesterSchema.infer

export const GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema = type({
  'testers?': type(GoogleFirebaseAppdistroV1TesterSchema)
    .array()
    .describe('The testers which are created and/or already exist'),
}).describe('The Response message for `BatchAddTesters`.')

export type GoogleFirebaseAppdistroV1BatchAddTestersResponse =
  typeof GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema.infer

export const GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema = type({
  'names?': type('string[]').describe(
    'Required. The names of the release resources to delete. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}` A maximum of 100 releases can be deleted per request.',
  ),
}).describe('The request message for `BatchDeleteReleases`.')

export type GoogleFirebaseAppdistroV1BatchDeleteReleasesRequest =
  typeof GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema.infer

export const GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema = type({
  'createMissingTesters?': type('boolean').describe(
    "Indicates whether to create tester resources based on `emails` if they don't exist yet.",
  ),
  'emails?': type('string[]').describe(
    'Required. The emails of the testers to be added to the group. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
  ),
}).describe('The request message for `BatchJoinGroup`')

export type GoogleFirebaseAppdistroV1BatchJoinGroupRequest =
  typeof GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema.infer

export const GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema = type({
  'emails?': type('string[]').describe(
    'Required. The email addresses of the testers to be removed from the group. A maximum of 999 and a minimum of 1 testers can be removed in a batch.',
  ),
}).describe('Request message for `BatchLeaveGroup`')

export type GoogleFirebaseAppdistroV1BatchLeaveGroupRequest =
  typeof GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema.infer

export const GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema = type({
  'emails?': type('string[]').describe(
    'Required. The email addresses of the tester resources to removed. A maximum of 999 and a minimum of 1 testers can be deleted in a batch.',
  ),
}).describe('The request message for `BatchRemoveTesters`.')

export type GoogleFirebaseAppdistroV1BatchRemoveTestersRequest =
  typeof GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema.infer

export const GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema = type({
  'emails?': type('string[]').describe('List of deleted tester emails'),
}).describe('The response message for `BatchRemoveTesters`')

export type GoogleFirebaseAppdistroV1BatchRemoveTestersResponse =
  typeof GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema.infer

export const GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema = type({
  'groupAliases?': type('string[]').describe(
    'A list of group aliases (IDs) to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
  ),
  'testerEmails?': type('string[]').describe(
    'A list of tester email addresses to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
  ),
}).describe('The request message for `DistributeRelease`.')

export type GoogleFirebaseAppdistroV1DistributeReleaseRequest =
  typeof GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema.infer

export const GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema = type({}).describe(
  'The response message for `DistributeRelease`.',
)

export type GoogleFirebaseAppdistroV1DistributeReleaseResponse =
  typeof GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema.infer

export const GoogleFirebaseAppdistroV1FeedbackReportSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time when the feedback report was created.',
  ),
  'firebaseConsoleUri?': type('string').describe(
    'Output only. A link to the Firebase console displaying the feedback report.',
  ),
  'name?': type('string').describe(
    'The name of the feedback report resource. Format: `projects/{project_number}/apps/{app}/releases/{release}/feedbackReports/{feedback_report}`',
  ),
  'screenshotUri?': type('string').describe(
    'Output only. A signed link (which expires in one hour) that lets you directly download the screenshot.',
  ),
  'tester?': type('string').describe(
    'Output only. The resource name of the tester who submitted the feedback report.',
  ),
  'text?': type('string').describe('Output only. The text of the feedback report.'),
}).describe('A feedback report submitted by a tester for a release.')

export type GoogleFirebaseAppdistroV1FeedbackReport =
  typeof GoogleFirebaseAppdistroV1FeedbackReportSchema.infer

export const GoogleFirebaseAppdistroV1GroupSchema = type({
  'displayName?': type('string').describe('Required. The display name of the group.'),
  'inviteLinkCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of invite links for this group.',
  ),
  'name?': type('string').describe(
    'The name of the group resource. Format: `projects/{project_number}/groups/{group_alias}`',
  ),
  'releaseCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of releases this group is permitted to access.',
  ),
  'testerCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of testers who are members of this group.',
  ),
}).describe(
  'A group which can contain testers. A group can be invited to test apps in a Firebase project.',
)

export type GoogleFirebaseAppdistroV1Group = typeof GoogleFirebaseAppdistroV1GroupSchema.infer

export const GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema = type({
  'feedbackReports?': type(GoogleFirebaseAppdistroV1FeedbackReportSchema)
    .array()
    .describe('The feedback reports'),
  'nextPageToken?': type('string').describe(
    'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('The response message for `ListFeedbackReports`.')

export type GoogleFirebaseAppdistroV1ListFeedbackReportsResponse =
  typeof GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema.infer

export const GoogleFirebaseAppdistroV1ListGroupsResponseSchema = type({
  'groups?': type(GoogleFirebaseAppdistroV1GroupSchema).array().describe('The groups listed.'),
  'nextPageToken?': type('string').describe(
    'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('The response message for `ListGroups`.')

export type GoogleFirebaseAppdistroV1ListGroupsResponse =
  typeof GoogleFirebaseAppdistroV1ListGroupsResponseSchema.infer

export const GoogleFirebaseAppdistroV1ReleaseNotesSchema = type({
  'text?': type('string').describe('The text of the release notes.'),
}).describe('Notes that belong to a release.')

export type GoogleFirebaseAppdistroV1ReleaseNotes =
  typeof GoogleFirebaseAppdistroV1ReleaseNotesSchema.infer

export const GoogleFirebaseAppdistroV1ReleaseSchema = type({
  'binaryDownloadUri?': type('string').describe(
    'Output only. A signed link (which expires in one hour) to directly download the app binary (IPA/APK/AAB) file.',
  ),
  'buildVersion?': type('string').describe(
    'Output only. Build version of the release. For an Android release, the build version is the `versionCode`. For an iOS release, the build version is the `CFBundleVersion`.',
  ),
  'createTime?': type('string').describe('Output only. The time the release was created.'),
  'displayVersion?': type('string').describe(
    'Output only. Display version of the release. For an Android release, the display version is the `versionName`. For an iOS release, the display version is the `CFBundleShortVersionString`.',
  ),
  'firebaseConsoleUri?': type('string').describe(
    'Output only. A link to the Firebase console displaying a single release.',
  ),
  'name?': type('string').describe(
    'The name of the release resource. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}`',
  ),
  'releaseNotes?': GoogleFirebaseAppdistroV1ReleaseNotesSchema.describe('Notes of the release.'),
  'testingUri?': type('string').describe(
    'Output only. A link to the release in the tester web clip or Android app that lets testers (which were granted access to the app) view release notes and install the app onto their devices.',
  ),
}).describe('A release of a Firebase app.')

export type GoogleFirebaseAppdistroV1Release = typeof GoogleFirebaseAppdistroV1ReleaseSchema.infer

export const GoogleFirebaseAppdistroV1ListReleasesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'releases?': type(GoogleFirebaseAppdistroV1ReleaseSchema).array().describe('The releases'),
}).describe('The response message for `ListReleases`.')

export type GoogleFirebaseAppdistroV1ListReleasesResponse =
  typeof GoogleFirebaseAppdistroV1ListReleasesResponseSchema.infer

export const GoogleFirebaseAppdistroV1ListTestersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'testers?': type(GoogleFirebaseAppdistroV1TesterSchema).array().describe('The testers listed.'),
}).describe('The response message for `ListTesters`.')

export type GoogleFirebaseAppdistroV1ListTestersResponse =
  typeof GoogleFirebaseAppdistroV1ListTestersResponseSchema.infer

export const GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema = type({}).describe(
  'Operation metadata for `UploadRelease`.',
)

export type GoogleFirebaseAppdistroV1UploadReleaseMetadata =
  typeof GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema.infer

export const GoogleFirebaseAppdistroV1UploadReleaseRequestSchema = type({
  'blob?': GdataMediaSchema.describe('Binary to upload'),
}).describe('Request message for `UploadRelease`.')

export type GoogleFirebaseAppdistroV1UploadReleaseRequest =
  typeof GoogleFirebaseAppdistroV1UploadReleaseRequestSchema.infer

export const GoogleFirebaseAppdistroV1UploadReleaseResponseSchema = type({
  'release?': GoogleFirebaseAppdistroV1ReleaseSchema.describe(
    'Release associated with the uploaded binary.',
  ),
  'result?': type(
    "'UPLOAD_RELEASE_RESULT_UNSPECIFIED' | 'RELEASE_CREATED' | 'RELEASE_UPDATED' | 'RELEASE_UNMODIFIED'",
  ).describe('Result of upload release.'),
}).describe('Response message for `UploadRelease`.')

export type GoogleFirebaseAppdistroV1UploadReleaseResponse =
  typeof GoogleFirebaseAppdistroV1UploadReleaseResponseSchema.infer

export const GoogleLongrunningCancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type GoogleLongrunningCancelOperationRequest =
  typeof GoogleLongrunningCancelOperationRequestSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleLongrunningWaitOperationRequestSchema = type({
  'timeout?': type('string').describe(
    'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
  ),
}).describe('The request message for Operations.WaitOperation.')

export type GoogleLongrunningWaitOperationRequest =
  typeof GoogleLongrunningWaitOperationRequestSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ app: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1GroupBatchJoinHandler = defineHandler({
  param: { '~standard': type({ group: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1GroupBatchLeaveHandler = defineHandler({
  param: { '~standard': type({ group: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleFirebaseAppdistroV1GroupSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppdistroV1TesterSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppdistroV1TesterSchema['~standard'] },
})

export const getV1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleLongrunningCancelOperationRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1NameDistributeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema['~standard'] },
})

export const postV1NameWaitHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleLongrunningWaitOperationRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentFeedbackReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema['~standard'],
  },
})

export const getV1ParentGroupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleFirebaseAppdistroV1ListGroupsResponseSchema['~standard'] },
})

export const postV1ParentGroupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'groupId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppdistroV1GroupSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppdistroV1GroupSchema['~standard'] },
})

export const getV1ParentReleasesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleFirebaseAppdistroV1ListReleasesResponseSchema['~standard'] },
})

export const postV1ParentReleasesBatchDeleteHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const getV1ParentTestersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleFirebaseAppdistroV1ListTestersResponseSchema['~standard'] },
})

export const postV1ProjectTestersBatchAddHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema['~standard'] },
})

export const postV1ProjectTestersBatchRemoveHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema['~standard'] },
  response: { '~standard': GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema['~standard'] },
})
