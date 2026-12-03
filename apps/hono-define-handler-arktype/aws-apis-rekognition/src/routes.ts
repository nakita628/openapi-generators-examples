import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FaceIdSchema = type('string').and(
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
)

export type FaceId = typeof FaceIdSchema.infer

export const AssociatedFaceSchema = type({
  'FaceId?': type(FaceIdSchema).and(
    type('unknown').describe('Unique identifier assigned to the face.'),
  ),
}).describe('Provides face metadata for the faces that are associated to a specific UserID.')

export type AssociatedFace = typeof AssociatedFaceSchema.infer

export const AssociatedFacesListSchema = type(type(AssociatedFaceSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type AssociatedFacesList = typeof AssociatedFacesListSchema.infer

export const UserIdSchema = type('string')
  .and(/[a-zA-Z0-9_.\-:]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type UserId = typeof UserIdSchema.infer

export const PercentSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(100)

export type Percent = typeof PercentSchema.infer

export const UnsuccessfulFaceAssociationReasonSchema = type(
  "'FACE_NOT_FOUND' | 'ASSOCIATED_TO_A_DIFFERENT_USER' | 'LOW_MATCH_CONFIDENCE'",
)

export type UnsuccessfulFaceAssociationReason = typeof UnsuccessfulFaceAssociationReasonSchema.infer

export const UnsuccessfulFaceAssociationReasonsSchema = type(
  UnsuccessfulFaceAssociationReasonSchema,
).array()

export type UnsuccessfulFaceAssociationReasons =
  typeof UnsuccessfulFaceAssociationReasonsSchema.infer

export const UnsuccessfulFaceAssociationSchema = type({
  'FaceId?': type(FaceIdSchema).and(
    type('unknown').describe('A unique identifier assigned to the face. '),
  ),
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe('A provided ID for the UserID. Unique within the collection. '),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      "Match confidence with the UserID, provides information regarding if a face association was unsuccessful because it didn't meet UserMatchThreshold.",
    ),
  ),
  'Reasons?': type(UnsuccessfulFaceAssociationReasonsSchema).and(
    type('unknown').describe(' The reason why the association was unsuccessful. '),
  ),
}).describe(
  'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully associated.',
)

export type UnsuccessfulFaceAssociation = typeof UnsuccessfulFaceAssociationSchema.infer

export const UnsuccessfulFaceAssociationListSchema = type(
  type(UnsuccessfulFaceAssociationSchema).array(),
).and(type('0 <= unknown[] <= 500'))

export type UnsuccessfulFaceAssociationList = typeof UnsuccessfulFaceAssociationListSchema.infer

export const UserStatusSchema = type("'ACTIVE' | 'UPDATING' | 'CREATING' | 'CREATED'")

export type UserStatus = typeof UserStatusSchema.infer

export const AssociateFacesResponseSchema = type({
  'AssociatedFaces?': type(AssociatedFacesListSchema).and(
    type('unknown').describe(
      'An array of AssociatedFace objects containing FaceIDs that are successfully associated with the UserID is returned. Returned if the AssociateFaces action is successful.',
    ),
  ),
  'UnsuccessfulFaceAssociations?': type(UnsuccessfulFaceAssociationListSchema).and(
    type('unknown').describe(
      'An array of UnsuccessfulAssociation objects containing FaceIDs that are not successfully associated along with the reasons. Returned if the AssociateFaces action is successful.',
    ),
  ),
  'UserStatus?': type(UserStatusSchema).and(
    type('unknown').describe(
      'The status of an update made to a UserID. Reflects if the UserID has been updated for every requested change.',
    ),
  ),
})

export type AssociateFacesResponse = typeof AssociateFacesResponseSchema.infer

export const CollectionIdSchema = type('string')
  .and(/[a-zA-Z0-9_.\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type CollectionId = typeof CollectionIdSchema.infer

export const UserFaceIdListSchema = type(type(FaceIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type UserFaceIdList = typeof UserFaceIdListSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const AssociateFacesRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('The ID of an existing collection containing the UserID.'),
  ),
  UserId: type(UserIdSchema).and(type('unknown').describe('The ID for the existing UserID.')),
  FaceIds: type(UserFaceIdListSchema).and(
    type('unknown').describe('An array of FaceIDs to associate with the UserID.'),
  ),
  'UserMatchThreshold?': type(PercentSchema).and(
    type('unknown').describe(
      'An optional value specifying the minimum confidence in the UserID match to return. The default value is 75.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the request to <code>AssociateFaces</code>. If you use the same token with multiple <code>AssociateFaces</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
    ),
  ),
})

export type AssociateFacesRequest = typeof AssociateFacesRequestSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ProvisionedThroughputExceededExceptionSchema = type('unknown')

export type ProvisionedThroughputExceededException =
  typeof ProvisionedThroughputExceededExceptionSchema.infer

export const IdempotentParameterMismatchExceptionSchema = type('unknown')

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float = typeof FloatSchema.infer

export const BoundingBoxSchema = type({
  'Width?': type(FloatSchema).and(
    type('unknown').describe('Width of the bounding box as a ratio of the overall image width.'),
  ),
  'Height?': type(FloatSchema).and(
    type('unknown').describe('Height of the bounding box as a ratio of the overall image height.'),
  ),
  'Left?': type(FloatSchema).and(
    type('unknown').describe(
      'Left coordinate of the bounding box as a ratio of overall image width.',
    ),
  ),
  'Top?': type(FloatSchema).and(
    type('unknown').describe(
      'Top coordinate of the bounding box as a ratio of overall image height.',
    ),
  ),
}).describe(
  '<p>Identifies the bounding box around the label, face, text, object of interest, or personal protective equipment. The <code>left</code> (x-coordinate) and <code>top</code> (y-coordinate) are coordinates representing the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>The <code>top</code> and <code>left</code> values returned are ratios of the overall image size. For example, if the input image is 700x200 pixels, and the top-left coordinate of the bounding box is 350x50 pixels, the API returns a <code>left</code> value of 0.5 (350/700) and a <code>top</code> value of 0.25 (50/200).</p> <p>The <code>width</code> and <code>height</code> values represent the dimensions of the bounding box as a ratio of the overall image dimension. For example, if the input image is 700x200 pixels, and the bounding box width is 70 pixels, the width returned is 0.1. </p> <note> <p> The bounding box coordinates can have negative values. For example, if Amazon Rekognition is able to detect a face that is at the image edge and is only partially visible, the service can return coordinates that are outside the image bounds and, depending on the image edge, you might get negative values or values greater than 1 for the <code>left</code> or <code>top</code> values. </p> </note>',
)

export type BoundingBox = typeof BoundingBoxSchema.infer

export const ComparedSourceImageFaceSchema = type({
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe('Bounding box of the face.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Confidence level that the selected bounding box contains a face.'),
  ),
}).describe(
  'Type that describes the face Amazon Rekognition chose to compare with the faces in the target. This contains a bounding box for the selected face and confidence level that the bounding box contains a face. Note that Amazon Rekognition selects the largest face in the source image for this comparison. ',
)

export type ComparedSourceImageFace = typeof ComparedSourceImageFaceSchema.infer

export const LandmarkTypeSchema = type.enumerated(
  'eyeLeft',
  'eyeRight',
  'nose',
  'mouthLeft',
  'mouthRight',
  'leftEyeBrowLeft',
  'leftEyeBrowRight',
  'leftEyeBrowUp',
  'rightEyeBrowLeft',
  'rightEyeBrowRight',
  'rightEyeBrowUp',
  'leftEyeLeft',
  'leftEyeRight',
  'leftEyeUp',
  'leftEyeDown',
  'rightEyeLeft',
  'rightEyeRight',
  'rightEyeUp',
  'rightEyeDown',
  'noseLeft',
  'noseRight',
  'mouthUp',
  'mouthDown',
  'leftPupil',
  'rightPupil',
  'upperJawlineLeft',
  'midJawlineLeft',
  'chinBottom',
  'midJawlineRight',
  'upperJawlineRight',
)

export type LandmarkType = typeof LandmarkTypeSchema.infer

export const LandmarkSchema = type({
  'Type?': type(LandmarkTypeSchema).and(type('unknown').describe('Type of landmark.')),
  'X?': type(FloatSchema).and(
    type('unknown').describe(
      'The x-coordinate of the landmark expressed as a ratio of the width of the image. The x-coordinate is measured from the left-side of the image. For example, if the image is 700 pixels wide and the x-coordinate of the landmark is at 350 pixels, this value is 0.5. ',
    ),
  ),
  'Y?': type(FloatSchema).and(
    type('unknown').describe(
      'The y-coordinate of the landmark expressed as a ratio of the height of the image. The y-coordinate is measured from the top of the image. For example, if the image height is 200 pixels and the y-coordinate of the landmark is at 50 pixels, this value is 0.25.',
    ),
  ),
}).describe('Indicates the location of the landmark on the face.')

export type Landmark = typeof LandmarkSchema.infer

export const LandmarksSchema = type(LandmarkSchema).array()

export type Landmarks = typeof LandmarksSchema.infer

export const DegreeSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(-180)
  .atMost(180)

export type Degree = typeof DegreeSchema.infer

export const PoseSchema = type({
  'Roll?': type(DegreeSchema).and(
    type('unknown').describe('Value representing the face rotation on the roll axis.'),
  ),
  'Yaw?': type(DegreeSchema).and(
    type('unknown').describe('Value representing the face rotation on the yaw axis.'),
  ),
  'Pitch?': type(DegreeSchema).and(
    type('unknown').describe('Value representing the face rotation on the pitch axis.'),
  ),
}).describe('Indicates the pose of the face as determined by its pitch, roll, and yaw.')

export type Pose = typeof PoseSchema.infer

export const ImageQualitySchema = type({
  'Brightness?': type(FloatSchema).and(
    type('unknown').describe(
      'Value representing brightness of the face. The service returns a value between 0 and 100 (inclusive). A higher value indicates a brighter face image.',
    ),
  ),
  'Sharpness?': type(FloatSchema).and(
    type('unknown').describe(
      'Value representing sharpness of the face. The service returns a value between 0 and 100 (inclusive). A higher value indicates a sharper face image.',
    ),
  ),
}).describe('Identifies face image brightness and sharpness. ')

export type ImageQuality = typeof ImageQualitySchema.infer

export const EmotionNameSchema = type(
  "'HAPPY' | 'SAD' | 'ANGRY' | 'CONFUSED' | 'DISGUSTED' | 'SURPRISED' | 'CALM' | 'UNKNOWN' | 'FEAR'",
)

export type EmotionName = typeof EmotionNameSchema.infer

export const EmotionSchema = type({
  'Type?': type(EmotionNameSchema).and(type('unknown').describe('Type of emotion detected.')),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence in the determination.'),
  ),
}).describe(
  "The emotions that appear to be expressed on the face, and the confidence level in the determination. The API is only making a determination of the physical appearance of a person's face. It is not a determination of the person’s internal emotional state and should not be used in such a way. For example, a person pretending to have a sad face might not be sad emotionally.",
)

export type Emotion = typeof EmotionSchema.infer

export const EmotionsSchema = type(EmotionSchema).array()

export type Emotions = typeof EmotionsSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const SmileSchema = type({
  'Value?': type(BooleanSchema).and(
    type('unknown').describe('Boolean value that indicates whether the face is smiling or not.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence in the determination.'),
  ),
}).describe(
  'Indicates whether or not the face is smiling, and the confidence level in the determination.',
)

export type Smile = typeof SmileSchema.infer

export const ComparedFaceSchema = type({
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe('Bounding box of the face.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence that what the bounding box contains is a face.'),
  ),
  'Landmarks?': type(LandmarksSchema).and(
    type('unknown').describe('An array of facial landmarks.'),
  ),
  'Pose?': type(PoseSchema).and(
    type('unknown').describe(
      'Indicates the pose of the face as determined by its pitch, roll, and yaw.',
    ),
  ),
  'Quality?': type(ImageQualitySchema).and(
    type('unknown').describe('Identifies face image brightness and sharpness. '),
  ),
  'Emotions?': type(EmotionsSchema).and(
    type('unknown').describe(
      ' The emotions that appear to be expressed on the face, and the confidence level in the determination. Valid values include "Happy", "Sad", "Angry", "Confused", "Disgusted", "Surprised", "Calm", "Unknown", and "Fear". ',
    ),
  ),
  'Smile?': type(SmileSchema).and(
    type('unknown').describe(
      ' Indicates whether or not the face is smiling, and the confidence level in the determination. ',
    ),
  ),
}).describe(
  'Provides face metadata for target image faces that are analyzed by <code>CompareFaces</code> and <code>RecognizeCelebrities</code>.',
)

export type ComparedFace = typeof ComparedFaceSchema.infer

export const CompareFacesMatchSchema = type({
  'Similarity?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence that the faces match.'),
  ),
  'Face?': type(ComparedFaceSchema).and(
    type('unknown').describe(
      'Provides face metadata (bounding box and confidence that the bounding box actually contains a face).',
    ),
  ),
}).describe(
  'Provides information about a face in a target image that matches the source image face analyzed by <code>CompareFaces</code>. The <code>Face</code> property contains the bounding box of the face in the target image. The <code>Similarity</code> property is the confidence that the source image face matches the face in the bounding box.',
)

export type CompareFacesMatch = typeof CompareFacesMatchSchema.infer

export const CompareFacesMatchListSchema = type(CompareFacesMatchSchema).array()

export type CompareFacesMatchList = typeof CompareFacesMatchListSchema.infer

export const CompareFacesUnmatchListSchema = type(ComparedFaceSchema).array()

export type CompareFacesUnmatchList = typeof CompareFacesUnmatchListSchema.infer

export const OrientationCorrectionSchema = type(
  "'ROTATE_0' | 'ROTATE_90' | 'ROTATE_180' | 'ROTATE_270'",
)

export type OrientationCorrection = typeof OrientationCorrectionSchema.infer

export const CompareFacesResponseSchema = type({
  'SourceImageFace?': type(ComparedSourceImageFaceSchema).and(
    type('unknown').describe('The face in the source image that was used for comparison.'),
  ),
  'FaceMatches?': type(CompareFacesMatchListSchema).and(
    type('unknown').describe(
      'An array of faces in the target image that match the source image face. Each <code>CompareFacesMatch</code> object provides the bounding box, the confidence level that the bounding box contains a face, and the similarity score for the face in the bounding box and the face in the source image.',
    ),
  ),
  'UnmatchedFaces?': type(CompareFacesUnmatchListSchema).and(
    type('unknown').describe(
      'An array of faces in the target image that did not match the source image face.',
    ),
  ),
  'SourceImageOrientationCorrection?': type(OrientationCorrectionSchema).and(
    type('unknown').describe(
      "<p>The value of <code>SourceImageOrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
    ),
  ),
  'TargetImageOrientationCorrection?': type(OrientationCorrectionSchema).and(
    type('unknown').describe(
      "<p>The value of <code>TargetImageOrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
    ),
  ),
})

export type CompareFacesResponse = typeof CompareFacesResponseSchema.infer

export const ImageBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5242880 || ctx.mustBe('at most 5242880 characters'))

export type ImageBlob = typeof ImageBlobSchema.infer

export const S3BucketSchema = type('string')
  .and(/[0-9A-Za-z\.\-_]*/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3ObjectNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectName = typeof S3ObjectNameSchema.infer

export const S3ObjectVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3ObjectVersion = typeof S3ObjectVersionSchema.infer

export const S3ObjectSchema = type({
  'Bucket?': type(S3BucketSchema).and(type('unknown').describe('Name of the S3 bucket.')),
  'Name?': type(S3ObjectNameSchema).and(type('unknown').describe('S3 object key name.')),
  'Version?': type(S3ObjectVersionSchema).and(
    type('unknown').describe(
      'If the bucket is versioning enabled, you can specify the object version. ',
    ),
  ),
}).describe(
  '<p>Provides the S3 bucket name and object name.</p> <p>The region for the S3 bucket containing the S3 object must match the region you use for Amazon Rekognition operations.</p> <p>For Amazon Rekognition to process an S3 object, the user must have permission to access the S3 object. For more information, see How Amazon Rekognition works with IAM in the Amazon Rekognition Developer Guide. </p>',
)

export type S3Object = typeof S3ObjectSchema.infer

export const ImageSchema = type({
  'Bytes?': type(ImageBlobSchema).and(
    type('unknown').describe(
      'Blob of image bytes up to 5 MBs. Note that the maximum image size you can pass to <code>DetectCustomLabels</code> is 4MB. ',
    ),
  ),
  'S3Object?': type(S3ObjectSchema).and(
    type('unknown').describe('Identifies an S3 object as the image source.'),
  ),
}).describe(
  '<p>Provides the input image either as bytes or an S3 object.</p> <p>You pass image bytes to an Amazon Rekognition API operation by using the <code>Bytes</code> property. For example, you would use the <code>Bytes</code> property to pass an image loaded from a local file system. Image bytes passed by using the <code>Bytes</code> property must be base64-encoded. Your code may not need to encode image bytes if you are using an AWS SDK to call Amazon Rekognition API operations. </p> <p>For more information, see Analyzing an Image Loaded from a Local File System in the Amazon Rekognition Developer Guide.</p> <p> You pass images stored in an S3 bucket to an Amazon Rekognition API operation by using the <code>S3Object</code> property. Images stored in an S3 bucket do not need to be base64-encoded.</p> <p>The region for the S3 bucket containing the S3 object must match the region you use for Amazon Rekognition operations.</p> <p>If you use the AWS CLI to call Amazon Rekognition operations, passing image bytes using the Bytes property is not supported. You must first upload the image to an Amazon S3 bucket and then call the operation using the S3Object property.</p> <p>For Amazon Rekognition to process an S3 object, the user must have permission to access the S3 object. For more information, see How Amazon Rekognition works with IAM in the Amazon Rekognition Developer Guide. </p>',
)

export type Image = typeof ImageSchema.infer

export const QualityFilterSchema = type("'NONE' | 'AUTO' | 'LOW' | 'MEDIUM' | 'HIGH'")

export type QualityFilter = typeof QualityFilterSchema.infer

export const CompareFacesRequestSchema = type({
  SourceImage: type(ImageSchema).and(
    type('unknown').describe(
      '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
    ),
  ),
  TargetImage: type(ImageSchema).and(
    type('unknown').describe(
      '<p>The target image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
    ),
  ),
  'SimilarityThreshold?': type(PercentSchema).and(
    type('unknown').describe(
      'The minimum level of confidence in the face matches that a match must meet to be included in the <code>FaceMatches</code> array.',
    ),
  ),
  'QualityFilter?': type(QualityFilterSchema).and(
    type('unknown').describe(
      "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't compared. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. The default value is <code>NONE</code>. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
    ),
  ),
})

export type CompareFacesRequest = typeof CompareFacesRequestSchema.infer

export const InvalidS3ObjectExceptionSchema = type('unknown')

export type InvalidS3ObjectException = typeof InvalidS3ObjectExceptionSchema.infer

export const ImageTooLargeExceptionSchema = type('unknown')

export type ImageTooLargeException = typeof ImageTooLargeExceptionSchema.infer

export const InvalidImageFormatExceptionSchema = type('unknown')

export type InvalidImageFormatException = typeof InvalidImageFormatExceptionSchema.infer

export const ProjectVersionArnSchema = type('string')
  .and(
    /(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:project\/[a-zA-Z0-9_.\-]{1,255}\/version\/[a-zA-Z0-9_.\-]{1,255}\/[0-9]+$)/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ProjectVersionArn = typeof ProjectVersionArnSchema.infer

export const CopyProjectVersionResponseSchema = type({
  'ProjectVersionArn?': type(ProjectVersionArnSchema).and(
    type('unknown').describe('The ARN of the copied model version in the destination project. '),
  ),
})

export type CopyProjectVersionResponse = typeof CopyProjectVersionResponseSchema.infer

export const ProjectArnSchema = type('string')
  .and(/(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:project\/[a-zA-Z0-9_.\-]{1,255}\/[0-9]+$)/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ProjectArn = typeof ProjectArnSchema.infer

export const VersionNameSchema = type('string')
  .and(/[a-zA-Z0-9_.\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type VersionName = typeof VersionNameSchema.infer

export const S3KeyPrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type S3KeyPrefix = typeof S3KeyPrefixSchema.infer

export const OutputConfigSchema = type({
  'S3Bucket?': type(S3BucketSchema).and(
    type('unknown').describe('The S3 bucket where training output is placed.'),
  ),
  'S3KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe('The prefix applied to the training output files. '),
  ),
}).describe('The S3 bucket and folder location where training output is placed.')

export type OutputConfig = typeof OutputConfigSchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const KmsKeyIdSchema = type('string')
  .and(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const CopyProjectVersionRequestSchema = type({
  SourceProjectArn: type(ProjectArnSchema).and(
    type('unknown').describe('The ARN of the source project in the trusting AWS account.'),
  ),
  SourceProjectVersionArn: type(ProjectVersionArnSchema).and(
    type('unknown').describe(
      'The ARN of the model version in the source project that you want to copy to a destination project.',
    ),
  ),
  DestinationProjectArn: type(ProjectArnSchema).and(
    type('unknown').describe(
      'The ARN of the project in the trusted AWS account that you want to copy the model version to. ',
    ),
  ),
  VersionName: type(VersionNameSchema).and(
    type('unknown').describe(
      "A name for the version of the model that's copied to the destination project.",
    ),
  ),
  OutputConfig: type(OutputConfigSchema).and(
    type('unknown').describe(
      'The S3 bucket and folder location where the training output for the source model version is placed.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The key-value tags to assign to the model version. '),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      "<p>The identifier for your AWS Key Management Service key (AWS KMS key). You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt training results and manifest files written to the output Amazon S3 bucket (<code>OutputConfig</code>).</p> <p>If you choose to use your own KMS key, you need the following permissions on the KMS key.</p> <ul> <li> <p>kms:CreateGrant</p> </li> <li> <p>kms:DescribeKey</p> </li> <li> <p>kms:GenerateDataKey</p> </li> <li> <p>kms:Decrypt</p> </li> </ul> <p>If you don't specify a value for <code>KmsKeyId</code>, images copied into the service are encrypted using a key that AWS owns and manages.</p>",
    ),
  ),
})

export type CopyProjectVersionRequest = typeof CopyProjectVersionRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const UIntegerSchema = type('number.integer >= 0')

export type UInteger = typeof UIntegerSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const CreateCollectionResponseSchema = type({
  'StatusCode?': type(UIntegerSchema).and(
    type('unknown').describe('HTTP status code indicating the result of the operation.'),
  ),
  'CollectionArn?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the collection. You can use this to manage permissions on your resources. ',
    ),
  ),
  'FaceModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the face detection model associated with the collection you are creating.',
    ),
  ),
})

export type CreateCollectionResponse = typeof CreateCollectionResponseSchema.infer

export const CreateCollectionRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('ID for the collection that you are creating.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      ' A set of tags (key-value pairs) that you want to attach to the collection. ',
    ),
  ),
})

export type CreateCollectionRequest = typeof CreateCollectionRequestSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const DatasetArnSchema = type('string')
  .and(
    /(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:project\/[a-zA-Z0-9_.\-]{1,255}\/dataset\/(train|test)\/[0-9]+$)/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DatasetArn = typeof DatasetArnSchema.infer

export const CreateDatasetResponseSchema = type({
  'DatasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe(' The ARN of the created Amazon Rekognition Custom Labels dataset. '),
  ),
})

export type CreateDatasetResponse = typeof CreateDatasetResponseSchema.infer

export const GroundTruthManifestSchema = type({ 'S3Object?': S3ObjectSchema }).describe(
  'The S3 bucket that contains an Amazon Sagemaker Ground Truth format manifest file. ',
)

export type GroundTruthManifest = typeof GroundTruthManifestSchema.infer

export const DatasetSourceSchema = type({
  'GroundTruthManifest?': GroundTruthManifestSchema,
  'DatasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe(
      ' The ARN of an Amazon Rekognition Custom Labels dataset that you want to copy. ',
    ),
  ),
}).describe(
  "<p> The source that Amazon Rekognition Custom Labels uses to create a dataset. To use an Amazon Sagemaker format manifest file, specify the S3 bucket location in the <code>GroundTruthManifest</code> field. The S3 bucket must be in your AWS account. To create a copy of an existing dataset, specify the Amazon Resource Name (ARN) of an existing dataset in <code>DatasetArn</code>.</p> <p>You need to specify a value for <code>DatasetArn</code> or <code>GroundTruthManifest</code>, but not both. if you supply both values, or if you don't specify any values, an InvalidParameterException exception occurs. </p> <p>For more information, see <a>CreateDataset</a>.</p>",
)

export type DatasetSource = typeof DatasetSourceSchema.infer

export const DatasetTypeSchema = type("'TRAIN' | 'TEST'")

export type DatasetType = typeof DatasetTypeSchema.infer

export const CreateDatasetRequestSchema = type({
  'DatasetSource?': type(DatasetSourceSchema).and(
    type('unknown').describe(
      " The source files for the dataset. You can specify the ARN of an existing dataset or specify the Amazon S3 bucket location of an Amazon Sagemaker format manifest file. If you don't specify <code>datasetSource</code>, an empty dataset is created. To add labeled images to the dataset, You can use the console or call <a>UpdateDatasetEntries</a>. ",
    ),
  ),
  DatasetType: type(DatasetTypeSchema).and(
    type('unknown').describe(
      ' The type of the dataset. Specify <code>TRAIN</code> to create a training dataset. Specify <code>TEST</code> to create a test dataset. ',
    ),
  ),
  ProjectArn: type(ProjectArnSchema).and(
    type('unknown').describe(
      ' The ARN of the Amazon Rekognition Custom Labels project to which you want to asssign the dataset. ',
    ),
  ),
})

export type CreateDatasetRequest = typeof CreateDatasetRequestSchema.infer

export const LivenessSessionIdSchema = type('string')
  .and(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type LivenessSessionId = typeof LivenessSessionIdSchema.infer

export const CreateFaceLivenessSessionResponseSchema = type({
  SessionId: type(LivenessSessionIdSchema).and(
    type('unknown').describe('A unique 128-bit UUID identifying a Face Liveness session.'),
  ),
})

export type CreateFaceLivenessSessionResponse = typeof CreateFaceLivenessSessionResponseSchema.infer

export const LivenessS3KeyPrefixSchema = type('string')
  .and(/\S*/)
  .narrow((data, ctx) => [...data].length <= 950 || ctx.mustBe('at most 950 characters'))

export type LivenessS3KeyPrefix = typeof LivenessS3KeyPrefixSchema.infer

export const LivenessOutputConfigSchema = type({
  S3Bucket: type(S3BucketSchema).and(
    type('unknown').describe(
      'The path to an AWS Amazon S3 bucket used to store Face Liveness session results.',
    ),
  ),
  'S3KeyPrefix?': type(LivenessS3KeyPrefixSchema).and(
    type('unknown').describe(
      'The prefix prepended to the output files for the Face Liveness session results.',
    ),
  ),
}).describe(
  "Contains settings that specify the location of an Amazon S3 bucket used to store the output of a Face Liveness session. Note that the S3 bucket must be located in the caller's AWS account and in the same region as the Face Liveness end-point. Additionally, the Amazon S3 object keys are auto-generated by the Face Liveness system. ",
)

export type LivenessOutputConfig = typeof LivenessOutputConfigSchema.infer

export const AuditImagesLimitSchema = type('number.integer >= 0 & number.integer <= 4')

export type AuditImagesLimit = typeof AuditImagesLimitSchema.infer

export const CreateFaceLivenessSessionRequestSettingsSchema = type({
  'OutputConfig?': type(LivenessOutputConfigSchema).and(
    type('unknown').describe(
      "Can specify the location of an Amazon S3 bucket, where reference and audit images will be stored. Note that the Amazon S3 bucket must be located in the caller's AWS account and in the same region as the Face Liveness end-point. Additionally, the Amazon S3 object keys are auto-generated by the Face Liveness system. Requires that the caller has the <code>s3:PutObject</code> permission on the Amazon S3 bucket.",
    ),
  ),
  'AuditImagesLimit?': type(AuditImagesLimitSchema).and(
    type('unknown').describe(
      'Number of audit images to be returned back. Takes an integer between 0-4. Any integer less than 0 will return 0, any integer above 4 will return 4 images in the response. By default, it is set to 0. The limit is best effort and is based on the actual duration of the selfie-video.',
    ),
  ),
}).describe(
  'A session settings object. It contains settings for the operation to be performed. It accepts arguments for OutputConfig and AuditImagesLimit.',
)

export type CreateFaceLivenessSessionRequestSettings =
  typeof CreateFaceLivenessSessionRequestSettingsSchema.infer

export const CreateFaceLivenessSessionRequestSchema = type({
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      ' The identifier for your AWS Key Management Service key (AWS KMS key). Used to encrypt audit images and reference images.',
    ),
  ),
  'Settings?': type(CreateFaceLivenessSessionRequestSettingsSchema).and(
    type('unknown').describe(
      'A session settings object. It contains settings for the operation to be performed. For Face Liveness, it accepts <code>OutputConfig</code> and <code>AuditImagesLimit</code>.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token is used to recognize the Face Liveness request. If the same token is used with multiple <code>CreateFaceLivenessSession</code> requests, the same session is returned. This token is employed to avoid unintentionally creating the same session multiple times.',
    ),
  ),
})

export type CreateFaceLivenessSessionRequest = typeof CreateFaceLivenessSessionRequestSchema.infer

export const CreateProjectResponseSchema = type({
  'ProjectArn?': type(ProjectArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the new project. You can use the ARN to configure IAM access to the project. ',
    ),
  ),
})

export type CreateProjectResponse = typeof CreateProjectResponseSchema.infer

export const ProjectNameSchema = type('string')
  .and(/[a-zA-Z0-9_.\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ProjectName = typeof ProjectNameSchema.infer

export const CreateProjectRequestSchema = type({
  ProjectName: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project to create.'),
  ),
})

export type CreateProjectRequest = typeof CreateProjectRequestSchema.infer

export const CreateProjectVersionResponseSchema = type({
  'ProjectVersionArn?': type(ProjectVersionArnSchema).and(
    type('unknown').describe(
      'The ARN of the model version that was created. Use <code>DescribeProjectVersion</code> to get the current status of the training operation.',
    ),
  ),
})

export type CreateProjectVersionResponse = typeof CreateProjectVersionResponseSchema.infer

export const AssetSchema = type({ 'GroundTruthManifest?': GroundTruthManifestSchema }).describe(
  'Assets are the images that you use to train and evaluate a model version. Assets can also contain validation information that you use to debug a failed model training. ',
)

export type Asset = typeof AssetSchema.infer

export const AssetsSchema = type(AssetSchema).array()

export type Assets = typeof AssetsSchema.infer

export const TrainingDataSchema = type({
  'Assets?': type(AssetsSchema).and(
    type('unknown').describe(
      'A Sagemaker GroundTruth manifest file that contains the training images (assets).',
    ),
  ),
}).describe('The dataset used for training.')

export type TrainingData = typeof TrainingDataSchema.infer

export const TestingDataSchema = type({
  'Assets?': type(AssetsSchema).and(type('unknown').describe('The assets used for testing.')),
  'AutoCreate?': type(BooleanSchema).and(
    type('unknown').describe(
      'If specified, Amazon Rekognition Custom Labels temporarily splits the training dataset (80%) to create a test dataset (20%) for the training job. After training completes, the test dataset is not stored and the training dataset reverts to its previous size.',
    ),
  ),
}).describe(
  'The dataset used for testing. Optionally, if <code>AutoCreate</code> is set, Amazon Rekognition Custom Labels uses the training dataset to create a test dataset with a temporary split of the training dataset. ',
)

export type TestingData = typeof TestingDataSchema.infer

export const CreateProjectVersionRequestSchema = type({
  ProjectArn: type(ProjectArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Rekognition Custom Labels project that manages the model that you want to train.',
    ),
  ),
  VersionName: type(VersionNameSchema).and(
    type('unknown').describe('A name for the version of the model. This value must be unique.'),
  ),
  OutputConfig: type(OutputConfigSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket location to store the results of training. The S3 bucket can be in any AWS account as long as the caller has <code>s3:PutObject</code> permissions on the S3 bucket.',
    ),
  ),
  'TrainingData?': type(TrainingDataSchema).and(
    type('unknown').describe(
      'Specifies an external manifest that the services uses to train the model. If you specify <code>TrainingData</code> you must also specify <code>TestingData</code>. The project must not have any associated datasets. ',
    ),
  ),
  'TestingData?': type(TestingDataSchema).and(
    type('unknown').describe(
      'Specifies an external manifest that the service uses to test the model. If you specify <code>TestingData</code> you must also specify <code>TrainingData</code>. The project must not have any associated datasets.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      ' A set of tags (key-value pairs) that you want to attach to the model. ',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      "<p>The identifier for your AWS Key Management Service key (AWS KMS key). You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. The key is also used to encrypt training results and manifest files written to the output Amazon S3 bucket (<code>OutputConfig</code>).</p> <p>If you choose to use your own KMS key, you need the following permissions on the KMS key.</p> <ul> <li> <p>kms:CreateGrant</p> </li> <li> <p>kms:DescribeKey</p> </li> <li> <p>kms:GenerateDataKey</p> </li> <li> <p>kms:Decrypt</p> </li> </ul> <p>If you don't specify a value for <code>KmsKeyId</code>, images copied into the service are encrypted using a key that AWS owns and manages.</p>",
    ),
  ),
})

export type CreateProjectVersionRequest = typeof CreateProjectVersionRequestSchema.infer

export const StreamProcessorArnSchema = type('string').and(
  /(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:streamprocessor\/.+$)/,
)

export type StreamProcessorArn = typeof StreamProcessorArnSchema.infer

export const CreateStreamProcessorResponseSchema = type({
  'StreamProcessorArn?': type(StreamProcessorArnSchema).and(
    type('unknown').describe('Amazon Resource Number for the newly created stream processor.'),
  ),
})

export type CreateStreamProcessorResponse = typeof CreateStreamProcessorResponseSchema.infer

export const KinesisVideoArnSchema = type('string').and(
  /(^arn:([a-z\d-]+):kinesisvideo:([a-z\d-]+):\d{12}:.+$)/,
)

export type KinesisVideoArn = typeof KinesisVideoArnSchema.infer

export const KinesisVideoStreamSchema = type({
  'Arn?': type(KinesisVideoArnSchema).and(
    type('unknown').describe(
      'ARN of the Kinesis video stream stream that streams the source video.',
    ),
  ),
}).describe(
  'Kinesis video stream stream that provides the source streaming video for a Amazon Rekognition Video stream processor. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
)

export type KinesisVideoStream = typeof KinesisVideoStreamSchema.infer

export const StreamProcessorInputSchema = type({
  'KinesisVideoStream?': type(KinesisVideoStreamSchema).and(
    type('unknown').describe(
      'The Kinesis video stream input stream for the source streaming video.',
    ),
  ),
}).describe('Information about the source streaming video. ')

export type StreamProcessorInput = typeof StreamProcessorInputSchema.infer

export const KinesisDataArnSchema = type('string').and(
  /(^arn:([a-z\d-]+):kinesis:([a-z\d-]+):\d{12}:.+$)/,
)

export type KinesisDataArn = typeof KinesisDataArnSchema.infer

export const KinesisDataStreamSchema = type({
  'Arn?': type(KinesisDataArnSchema).and(
    type('unknown').describe('ARN of the output Amazon Kinesis Data Streams stream.'),
  ),
}).describe(
  'The Kinesis data stream Amazon Rekognition to which the analysis results of a Amazon Rekognition stream processor are streamed. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
)

export type KinesisDataStream = typeof KinesisDataStreamSchema.infer

export const S3DestinationSchema = type({
  'Bucket?': type(S3BucketSchema).and(
    type('unknown').describe(
      ' The name of the Amazon S3 bucket you want to associate with the streaming video project. You must be the owner of the Amazon S3 bucket. ',
    ),
  ),
  'KeyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      ' The prefix value of the location within the bucket that you want the information to be published to. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Using prefixes</a>. ',
    ),
  ),
}).describe(
  ' The Amazon S3 bucket location to which Amazon Rekognition publishes the detailed inference results of a video analysis operation. These results include the name of the stream processor resource, the session ID of the stream processing session, and labeled timestamps and bounding boxes for detected labels. ',
)

export type S3Destination = typeof S3DestinationSchema.infer

export const StreamProcessorOutputSchema = type({
  'KinesisDataStream?': type(KinesisDataStreamSchema).and(
    type('unknown').describe(
      'The Amazon Kinesis Data Streams stream to which the Amazon Rekognition stream processor streams the analysis results.',
    ),
  ),
  'S3Destination?': type(S3DestinationSchema).and(
    type('unknown').describe(
      ' The Amazon S3 bucket location to which Amazon Rekognition publishes the detailed inference results of a video analysis operation. ',
    ),
  ),
}).describe(
  'Information about the Amazon Kinesis Data Streams stream to which a Amazon Rekognition Video stream processor streams the results of a video analysis. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
)

export type StreamProcessorOutput = typeof StreamProcessorOutputSchema.infer

export const StreamProcessorNameSchema = type('string')
  .and(/[a-zA-Z0-9_.\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StreamProcessorName = typeof StreamProcessorNameSchema.infer

export const FaceSearchSettingsSchema = type({
  'CollectionId?': type(CollectionIdSchema).and(
    type('unknown').describe(
      'The ID of a collection that contains faces that you want to search for.',
    ),
  ),
  'FaceMatchThreshold?': type(PercentSchema).and(
    type('unknown').describe(
      'Minimum face match confidence score that must be met to return a result for a recognized face. The default is 80. 0 is the lowest confidence. 100 is the highest confidence. Values between 0 and 100 are accepted, and values lower than 80 are set to 80.',
    ),
  ),
}).describe(
  'Input face recognition parameters for an Amazon Rekognition stream processor. Includes the collection to use for face recognition and the face attributes to detect. Defining the settings is required in the request parameter for <a>CreateStreamProcessor</a>.',
)

export type FaceSearchSettings = typeof FaceSearchSettingsSchema.infer

export const ConnectedHomeLabelSchema = type('string')

export type ConnectedHomeLabel = typeof ConnectedHomeLabelSchema.infer

export const ConnectedHomeLabelsSchema = type(type(ConnectedHomeLabelSchema).array()).and(
  type('1 <= unknown[] <= 128'),
)

export type ConnectedHomeLabels = typeof ConnectedHomeLabelsSchema.infer

export const ConnectedHomeSettingsSchema = type({
  Labels: type(ConnectedHomeLabelsSchema).and(
    type('unknown').describe(
      ' Specifies what you want to detect in the video, such as people, packages, or pets. The current valid labels you can include in this list are: "PERSON", "PET", "PACKAGE", and "ALL". ',
    ),
  ),
  'MinConfidence?': type(PercentSchema).and(
    type('unknown').describe(' The minimum confidence required to label an object in the video. '),
  ),
}).describe(
  ' Label detection settings to use on a streaming video. Defining the settings is required in the request parameter for <a>CreateStreamProcessor</a>. Including this setting in the <code>CreateStreamProcessor</code> request enables you to use the stream processor for label detection. You can then select what you want the stream processor to detect, such as people or pets. When the stream processor has started, one notification is sent for each object class specified. For example, if packages and pets are selected, one SNS notification is published the first time a package is detected and one SNS notification is published the first time a pet is detected, as well as an end-of-session summary. ',
)

export type ConnectedHomeSettings = typeof ConnectedHomeSettingsSchema.infer

export const StreamProcessorSettingsSchema = type({
  'FaceSearch?': type(FaceSearchSettingsSchema).and(
    type('unknown').describe('Face search settings to use on a streaming video. '),
  ),
  'ConnectedHome?': ConnectedHomeSettingsSchema,
}).describe(
  'Input parameters used in a streaming video analyzed by a Amazon Rekognition stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels. ',
)

export type StreamProcessorSettings = typeof StreamProcessorSettingsSchema.infer

export const RoleArnSchema = type('string').and(
  /arn:aws:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/,
)

export type RoleArn = typeof RoleArnSchema.infer

export const SNSTopicArnSchema = type('string').and(/(^arn:aws:sns:.*:\w{12}:.+$)/)

export type SNSTopicArn = typeof SNSTopicArnSchema.infer

export const StreamProcessorNotificationChannelSchema = type({
  SNSTopicArn: type(SNSTopicArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Number (ARN) of the Amazon Amazon Simple Notification Service topic to which Amazon Rekognition posts the completion status. ',
    ),
  ),
}).describe(
  '<p>The Amazon Simple Notification Service topic to which Amazon Rekognition publishes the object detection results and completion status of a video analysis operation.</p> <p>Amazon Rekognition publishes a notification the first time an object of interest or a person is detected in the video stream. For example, if Amazon Rekognition detects a person at second 2, a pet at second 4, and a person again at second 5, Amazon Rekognition sends 2 object class detected notifications, one for a person at second 2 and one for a pet at second 4.</p> <p>Amazon Rekognition also publishes an an end-of-session notification with a summary when the stream processing session is complete.</p>',
)

export type StreamProcessorNotificationChannel =
  typeof StreamProcessorNotificationChannelSchema.infer

export const PointSchema = type({
  'X?': type(FloatSchema).and(
    type('unknown').describe(
      'The value of the X coordinate for a point on a <code>Polygon</code>.',
    ),
  ),
  'Y?': type(FloatSchema).and(
    type('unknown').describe(
      'The value of the Y coordinate for a point on a <code>Polygon</code>.',
    ),
  ),
}).describe(
  '<p>The X and Y coordinates of a point on an image or video frame. The X and Y values are ratios of the overall image size or video resolution. For example, if an input image is 700x200 and the values are X=0.5 and Y=0.25, then the point is at the (350,50) pixel coordinate on the image.</p> <p>An array of <code>Point</code> objects makes up a <code>Polygon</code>. A <code>Polygon</code> is returned by <a>DetectText</a> and by <a>DetectCustomLabels</a> <code>Polygon</code> represents a fine-grained polygon around a detected item. For more information, see Geometry in the Amazon Rekognition Developer Guide. </p>',
)

export type Point = typeof PointSchema.infer

export const PolygonSchema = type(PointSchema).array()

export type Polygon = typeof PolygonSchema.infer

export const RegionOfInterestSchema = type({
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe('The box representing a region of interest on screen.'),
  ),
  'Polygon?': type(PolygonSchema).and(
    type('unknown').describe(
      ' Specifies a shape made up of up to 10 <code>Point</code> objects to define a region of interest. ',
    ),
  ),
}).describe(
  '<p>Specifies a location within the frame that Rekognition checks for objects of interest such as text, labels, or faces. It uses a <code>BoundingBox</code> or <code>Polygon</code> to set a region of the screen.</p> <p>A word, face, or label is included in the region if it is more than half in that region. If there is more than one region, the word, face, or label is compared with all regions of the screen. Any object of interest that is more than half in a region is kept in the results.</p>',
)

export type RegionOfInterest = typeof RegionOfInterestSchema.infer

export const RegionsOfInterestSchema = type(type(RegionOfInterestSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type RegionsOfInterest = typeof RegionsOfInterestSchema.infer

export const StreamProcessorDataSharingPreferenceSchema = type({
  OptIn: type(BooleanSchema).and(
    type('unknown').describe(
      ' If this option is set to true, you choose to share data with Rekognition to improve model performance. ',
    ),
  ),
}).describe(
  ' Allows you to opt in or opt out to share data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
)

export type StreamProcessorDataSharingPreference =
  typeof StreamProcessorDataSharingPreferenceSchema.infer

export const CreateStreamProcessorRequestSchema = type({
  Input: type(StreamProcessorInputSchema).and(
    type('unknown').describe(
      'Kinesis video stream stream that provides the source streaming video. If you are using the AWS CLI, the parameter name is <code>StreamProcessorInput</code>. This is required for both face search and label detection stream processors.',
    ),
  ),
  Output: type(StreamProcessorOutputSchema).and(
    type('unknown').describe(
      'Kinesis data stream stream or Amazon S3 bucket location to which Amazon Rekognition Video puts the analysis results. If you are using the AWS CLI, the parameter name is <code>StreamProcessorOutput</code>. This must be a <a>S3Destination</a> of an Amazon S3 bucket that you own for a label detection stream processor or a Kinesis data stream ARN for a face search stream processor.',
    ),
  ),
  Name: type(StreamProcessorNameSchema).and(
    type('unknown').describe(
      'An identifier you assign to the stream processor. You can use <code>Name</code> to manage the stream processor. For example, you can get the current status of the stream processor by calling <a>DescribeStreamProcessor</a>. <code>Name</code> is idempotent. This is required for both face search and label detection stream processors. ',
    ),
  ),
  Settings: type(StreamProcessorSettingsSchema).and(
    type('unknown').describe(
      'Input parameters used in a streaming video analyzed by a stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels.',
    ),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the IAM role that allows access to the stream processor. The IAM role provides Rekognition read permissions for a Kinesis stream. It also provides write permissions to an Amazon S3 bucket and Amazon Simple Notification Service topic for a label detection stream processor. This is required for both face search and label detection stream processors.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      ' A set of tags (key-value pairs) that you want to attach to the stream processor. ',
    ),
  ),
  'NotificationChannel?': StreamProcessorNotificationChannelSchema,
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p> The identifier for your AWS Key Management Service key (AWS KMS key). This is an optional parameter for label detection stream processors and should not be used to create a face search stream processor. You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt results and data published to your Amazon S3 bucket, which includes image frames and hero images. Your source images are unaffected. </p> <p> </p>',
    ),
  ),
  'RegionsOfInterest?': type(RegionsOfInterestSchema).and(
    type('unknown').describe(
      ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. You can specify up to 10 regions of interest, and each region has either a polygon or a bounding box. This is an optional parameter for label detection stream processors and should not be used to create a face search stream processor. ',
    ),
  ),
  'DataSharingPreference?': type(StreamProcessorDataSharingPreferenceSchema).and(
    type('unknown').describe(
      ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
    ),
  ),
})

export type CreateStreamProcessorRequest = typeof CreateStreamProcessorRequestSchema.infer

export const CreateUserResponseSchema = type({})

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const CreateUserRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe(
      'The ID of an existing collection to which the new UserID needs to be created.',
    ),
  ),
  UserId: type(UserIdSchema).and(
    type('unknown').describe(
      'ID for the UserID to be created. This ID needs to be unique within the collection.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the request to <code>CreateUser</code>. If you use the same token with multiple <code>CreateUser</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
    ),
  ),
})

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const DeleteCollectionResponseSchema = type({
  'StatusCode?': type(UIntegerSchema).and(
    type('unknown').describe('HTTP status code that indicates the result of the operation.'),
  ),
})

export type DeleteCollectionResponse = typeof DeleteCollectionResponseSchema.infer

export const DeleteCollectionRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('ID of the collection to delete.'),
  ),
})

export type DeleteCollectionRequest = typeof DeleteCollectionRequestSchema.infer

export const DeleteDatasetResponseSchema = type({})

export type DeleteDatasetResponse = typeof DeleteDatasetResponseSchema.infer

export const DeleteDatasetRequestSchema = type({
  DatasetArn: type(DatasetArnSchema).and(
    type('unknown').describe(
      ' The ARN of the Amazon Rekognition Custom Labels dataset that you want to delete. ',
    ),
  ),
})

export type DeleteDatasetRequest = typeof DeleteDatasetRequestSchema.infer

export const FaceIdListSchema = type(type(FaceIdSchema).array()).and(type('1 <= unknown[] <= 4096'))

export type FaceIdList = typeof FaceIdListSchema.infer

export const UnsuccessfulFaceDeletionReasonSchema = type(
  "'ASSOCIATED_TO_AN_EXISTING_USER' | 'FACE_NOT_FOUND'",
)

export type UnsuccessfulFaceDeletionReason = typeof UnsuccessfulFaceDeletionReasonSchema.infer

export const UnsuccessfulFaceDeletionReasonsSchema = type(
  UnsuccessfulFaceDeletionReasonSchema,
).array()

export type UnsuccessfulFaceDeletionReasons = typeof UnsuccessfulFaceDeletionReasonsSchema.infer

export const UnsuccessfulFaceDeletionSchema = type({
  'FaceId?': type(FaceIdSchema).and(
    type('unknown').describe(' A unique identifier assigned to the face.'),
  ),
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe(' A provided ID for the UserID. Unique within the collection. '),
  ),
  'Reasons?': type(UnsuccessfulFaceDeletionReasonsSchema).and(
    type('unknown').describe('The reason why the deletion was unsuccessful. '),
  ),
}).describe(
  'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully deleted.',
)

export type UnsuccessfulFaceDeletion = typeof UnsuccessfulFaceDeletionSchema.infer

export const UnsuccessfulFaceDeletionsListSchema = type(
  type(UnsuccessfulFaceDeletionSchema).array(),
).and(type('0 <= unknown[] <= 4096'))

export type UnsuccessfulFaceDeletionsList = typeof UnsuccessfulFaceDeletionsListSchema.infer

export const DeleteFacesResponseSchema = type({
  'DeletedFaces?': type(FaceIdListSchema).and(
    type('unknown').describe('An array of strings (face IDs) of the faces that were deleted.'),
  ),
  'UnsuccessfulFaceDeletions?': type(UnsuccessfulFaceDeletionsListSchema).and(
    type('unknown').describe("An array of any faces that weren't deleted."),
  ),
})

export type DeleteFacesResponse = typeof DeleteFacesResponseSchema.infer

export const DeleteFacesRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('Collection from which to remove the specific faces.'),
  ),
  FaceIds: type(FaceIdListSchema).and(type('unknown').describe('An array of face IDs to delete.')),
})

export type DeleteFacesRequest = typeof DeleteFacesRequestSchema.infer

export const ProjectStatusSchema = type("'CREATING' | 'CREATED' | 'DELETING'")

export type ProjectStatus = typeof ProjectStatusSchema.infer

export const DeleteProjectResponseSchema = type({
  'Status?': type(ProjectStatusSchema).and(
    type('unknown').describe('The current status of the delete project operation.'),
  ),
})

export type DeleteProjectResponse = typeof DeleteProjectResponseSchema.infer

export const DeleteProjectRequestSchema = type({
  ProjectArn: type(ProjectArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project that you want to delete.',
    ),
  ),
})

export type DeleteProjectRequest = typeof DeleteProjectRequestSchema.infer

export const DeleteProjectPolicyResponseSchema = type({})

export type DeleteProjectPolicyResponse = typeof DeleteProjectPolicyResponseSchema.infer

export const ProjectPolicyNameSchema = type('string')
  .and(/[a-zA-Z0-9_.\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ProjectPolicyName = typeof ProjectPolicyNameSchema.infer

export const ProjectPolicyRevisionIdSchema = type('string')
  .and(/[0-9A-Fa-f]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ProjectPolicyRevisionId = typeof ProjectPolicyRevisionIdSchema.infer

export const DeleteProjectPolicyRequestSchema = type({
  ProjectArn: type(ProjectArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project that the project policy you want to delete is attached to.',
    ),
  ),
  PolicyName: type(ProjectPolicyNameSchema).and(
    type('unknown').describe('The name of the policy that you want to delete.'),
  ),
  'PolicyRevisionId?': type(ProjectPolicyRevisionIdSchema).and(
    type('unknown').describe('The ID of the project policy revision that you want to delete.'),
  ),
})

export type DeleteProjectPolicyRequest = typeof DeleteProjectPolicyRequestSchema.infer

export const InvalidPolicyRevisionIdExceptionSchema = type('unknown')

export type InvalidPolicyRevisionIdException = typeof InvalidPolicyRevisionIdExceptionSchema.infer

export const ProjectVersionStatusSchema = type(
  "'TRAINING_IN_PROGRESS' | 'TRAINING_COMPLETED' | 'TRAINING_FAILED' | 'STARTING' | 'RUNNING' | 'FAILED' | 'STOPPING' | 'STOPPED' | 'DELETING' | 'COPYING_IN_PROGRESS' | 'COPYING_COMPLETED' | 'COPYING_FAILED'",
)

export type ProjectVersionStatus = typeof ProjectVersionStatusSchema.infer

export const DeleteProjectVersionResponseSchema = type({
  'Status?': type(ProjectVersionStatusSchema).and(
    type('unknown').describe('The status of the deletion operation.'),
  ),
})

export type DeleteProjectVersionResponse = typeof DeleteProjectVersionResponseSchema.infer

export const DeleteProjectVersionRequestSchema = type({
  ProjectVersionArn: type(ProjectVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the model version that you want to delete.',
    ),
  ),
})

export type DeleteProjectVersionRequest = typeof DeleteProjectVersionRequestSchema.infer

export const DeleteStreamProcessorResponseSchema = type({})

export type DeleteStreamProcessorResponse = typeof DeleteStreamProcessorResponseSchema.infer

export const DeleteStreamProcessorRequestSchema = type({
  Name: type(StreamProcessorNameSchema).and(
    type('unknown').describe('The name of the stream processor you want to delete.'),
  ),
})

export type DeleteStreamProcessorRequest = typeof DeleteStreamProcessorRequestSchema.infer

export const DeleteUserResponseSchema = type({})

export type DeleteUserResponse = typeof DeleteUserResponseSchema.infer

export const DeleteUserRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe(
      'The ID of an existing collection from which the UserID needs to be deleted. ',
    ),
  ),
  UserId: type(UserIdSchema).and(type('unknown').describe('ID for the UserID to be deleted. ')),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the request to <code>DeleteUser</code>. If you use the same token with multiple <code>DeleteUser </code>requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
    ),
  ),
})

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const ULongSchema = type('number.integer >= 0')

export type ULong = typeof ULongSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTime = typeof DateTimeSchema.infer

export const DescribeCollectionResponseSchema = type({
  'FaceCount?': type(ULongSchema).and(
    type('unknown').describe(
      'The number of faces that are indexed into the collection. To index faces into a collection, use <a>IndexFaces</a>.',
    ),
  ),
  'FaceModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The version of the face model that's used by the collection for face detection.</p> <p>For more information, see Model versioning in the Amazon Rekognition Developer Guide.</p>",
    ),
  ),
  'CollectionARN?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the collection.'),
  ),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The number of milliseconds since the Unix epoch time until the creation of the collection. The Unix epoch time is 00:00:00 Coordinated Universal Time (UTC), Thursday, 1 January 1970.',
    ),
  ),
  'UserCount?': type(ULongSchema).and(
    type('unknown').describe('The number of UserIDs assigned to the specified colleciton.'),
  ),
})

export type DescribeCollectionResponse = typeof DescribeCollectionResponseSchema.infer

export const DescribeCollectionRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('The ID of the collection to describe.'),
  ),
})

export type DescribeCollectionRequest = typeof DescribeCollectionRequestSchema.infer

export const DatasetStatusSchema = type(
  "'CREATE_IN_PROGRESS' | 'CREATE_COMPLETE' | 'CREATE_FAILED' | 'UPDATE_IN_PROGRESS' | 'UPDATE_COMPLETE' | 'UPDATE_FAILED' | 'DELETE_IN_PROGRESS'",
)

export type DatasetStatus = typeof DatasetStatusSchema.infer

export const StatusMessageSchema = type('string')

export type StatusMessage = typeof StatusMessageSchema.infer

export const DatasetStatusMessageCodeSchema = type("'SUCCESS' | 'SERVICE_ERROR' | 'CLIENT_ERROR'")

export type DatasetStatusMessageCode = typeof DatasetStatusMessageCodeSchema.infer

export const DatasetStatsSchema = type({
  'LabeledEntries?': type(UIntegerSchema).and(
    type('unknown').describe(' The total number of images in the dataset that have labels. '),
  ),
  'TotalEntries?': type(UIntegerSchema).and(
    type('unknown').describe(' The total number of images in the dataset. '),
  ),
  'TotalLabels?': type(UIntegerSchema).and(
    type('unknown').describe(' The total number of labels declared in the dataset. '),
  ),
  'ErrorEntries?': type(UIntegerSchema).and(
    type('unknown').describe(' The total number of entries that contain at least one error. '),
  ),
}).describe(
  ' Provides statistics about a dataset. For more information, see <a>DescribeDataset</a>. ',
)

export type DatasetStats = typeof DatasetStatsSchema.infer

export const DatasetDescriptionSchema = type({
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      ' The Unix timestamp for the time and date that the dataset was created. ',
    ),
  ),
  'LastUpdatedTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      ' The Unix timestamp for the date and time that the dataset was last updated. ',
    ),
  ),
  'Status?': type(DatasetStatusSchema).and(
    type('unknown').describe(' The status of the dataset. '),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(' The status message for the dataset. '),
  ),
  'StatusMessageCode?': type(DatasetStatusMessageCodeSchema).and(
    type('unknown').describe(
      ' The status message code for the dataset operation. If a service error occurs, try the API call again later. If a client error occurs, check the input parameters to the dataset API call that failed. ',
    ),
  ),
  'DatasetStats?': type(DatasetStatsSchema).and(
    type('unknown').describe(' The status message code for the dataset. '),
  ),
}).describe(
  '<p> A description for a dataset. For more information, see <a>DescribeDataset</a>.</p> <p>The status fields <code>Status</code>, <code>StatusMessage</code>, and <code>StatusMessageCode</code> reflect the last operation on the dataset. </p>',
)

export type DatasetDescription = typeof DatasetDescriptionSchema.infer

export const DescribeDatasetResponseSchema = type({
  'DatasetDescription?': type(DatasetDescriptionSchema).and(
    type('unknown').describe(' The description for the dataset. '),
  ),
})

export type DescribeDatasetResponse = typeof DescribeDatasetResponseSchema.infer

export const DescribeDatasetRequestSchema = type({
  DatasetArn: type(DatasetArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the dataset that you want to describe. ',
    ),
  ),
})

export type DescribeDatasetRequest = typeof DescribeDatasetRequestSchema.infer

export const InferenceUnitsSchema = type('number.integer >= 1')

export type InferenceUnits = typeof InferenceUnitsSchema.infer

export const ValidationDataSchema = type({
  'Assets?': type(AssetsSchema).and(
    type('unknown').describe('The assets that comprise the validation data. '),
  ),
}).describe(
  '<p>Contains the Amazon S3 bucket location of the validation data for a model training job. </p> <p>The validation data includes error information for individual JSON Lines in the dataset. For more information, see <i>Debugging a Failed Model Training</i> in the Amazon Rekognition Custom Labels Developer Guide. </p> <p>You get the <code>ValidationData</code> object for the training dataset (<a>TrainingDataResult</a>) and the test dataset (<a>TestingDataResult</a>) by calling <a>DescribeProjectVersions</a>. </p> <p>The assets array contains a single <a>Asset</a> object. The <a>GroundTruthManifest</a> field of the Asset object contains the S3 bucket location of the validation data. </p>',
)

export type ValidationData = typeof ValidationDataSchema.infer

export const TrainingDataResultSchema = type({
  'Input?': type(TrainingDataSchema).and(
    type('unknown').describe('The training assets that you supplied for training.'),
  ),
  'Output?': type(TrainingDataSchema).and(
    type('unknown').describe(
      'The images (assets) that were actually trained by Amazon Rekognition Custom Labels. ',
    ),
  ),
  'Validation?': type(ValidationDataSchema).and(
    type('unknown').describe(
      'The location of the data validation manifest. The data validation manifest is created for the training dataset during model training.',
    ),
  ),
}).describe(
  'Sagemaker Groundtruth format manifest files for the input, output and validation datasets that are used and created during testing.',
)

export type TrainingDataResult = typeof TrainingDataResultSchema.infer

export const TestingDataResultSchema = type({
  'Input?': type(TestingDataSchema).and(
    type('unknown').describe('The testing dataset that was supplied for training.'),
  ),
  'Output?': type(TestingDataSchema).and(
    type('unknown').describe(
      'The subset of the dataset that was actually tested. Some images (assets) might not be tested due to file formatting and other issues. ',
    ),
  ),
  'Validation?': type(ValidationDataSchema).and(
    type('unknown').describe(
      'The location of the data validation manifest. The data validation manifest is created for the test dataset during model training.',
    ),
  ),
}).describe(
  'Sagemaker Groundtruth format manifest files for the input, output and validation datasets that are used and created during testing.',
)

export type TestingDataResult = typeof TestingDataResultSchema.infer

export const SummarySchema = type({ 'S3Object?': S3ObjectSchema }).describe(
  '<p>The S3 bucket that contains the training summary. The training summary includes aggregated evaluation metrics for the entire testing dataset and metrics for each individual label. </p> <p>You get the training summary S3 bucket location by calling <a>DescribeProjectVersions</a>. </p>',
)

export type Summary = typeof SummarySchema.infer

export const EvaluationResultSchema = type({
  'F1Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The F1 score for the evaluation of all labels. The F1 score metric evaluates the overall precision and recall performance of the model as a single value. A higher value indicates better precision and recall performance. A lower score indicates that precision, recall, or both are performing poorly. ',
    ),
  ),
  'Summary?': type(SummarySchema).and(
    type('unknown').describe('The S3 bucket that contains the training summary.'),
  ),
}).describe('The evaluation results for the training of a model.')

export type EvaluationResult = typeof EvaluationResultSchema.infer

export const ProjectVersionDescriptionSchema = type({
  'ProjectVersionArn?': type(ProjectVersionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the model version. '),
  ),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe('The Unix datetime for the date and time that training started.'),
  ),
  'MinInferenceUnits?': type(InferenceUnitsSchema).and(
    type('unknown').describe(
      'The minimum number of inference units used by the model. For more information, see <a>StartProjectVersion</a>.',
    ),
  ),
  'Status?': type(ProjectVersionStatusSchema).and(
    type('unknown').describe('The current status of the model version.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('A descriptive message for an error or warning that occurred.'),
  ),
  'BillableTrainingTimeInSeconds?': type(ULongSchema).and(
    type('unknown').describe(
      'The duration, in seconds, that you were billed for a successful training of the model version. This value is only returned if the model version has been successfully trained.',
    ),
  ),
  'TrainingEndTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe('The Unix date and time that training of the model ended.'),
  ),
  'OutputConfig?': type(OutputConfigSchema).and(
    type('unknown').describe('The location where training results are saved.'),
  ),
  'TrainingDataResult?': type(TrainingDataResultSchema).and(
    type('unknown').describe('Contains information about the training results.'),
  ),
  'TestingDataResult?': type(TestingDataResultSchema).and(
    type('unknown').describe('Contains information about the testing results.'),
  ),
  'EvaluationResult?': type(EvaluationResultSchema).and(
    type('unknown').describe(
      'The training results. <code>EvaluationResult</code> is only returned if training is successful.',
    ),
  ),
  'ManifestSummary?': type(GroundTruthManifestSchema).and(
    type('unknown').describe(
      'The location of the summary manifest. The summary manifest provides aggregate data validation results for the training and test datasets.',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'The identifer for the AWS Key Management Service key (AWS KMS key) that was used to encrypt the model during training. ',
    ),
  ),
  'MaxInferenceUnits?': type(InferenceUnitsSchema).and(
    type('unknown').describe(
      'The maximum number of inference units Amazon Rekognition Custom Labels uses to auto-scale the model. For more information, see <a>StartProjectVersion</a>.',
    ),
  ),
  'SourceProjectVersionArn?': type(ProjectVersionArnSchema).and(
    type('unknown').describe(
      'If the model version was copied from a different project, <code>SourceProjectVersionArn</code> contains the ARN of the source model version. ',
    ),
  ),
}).describe('A description of a version of an Amazon Rekognition Custom Labels model.')

export type ProjectVersionDescription = typeof ProjectVersionDescriptionSchema.infer

export const ProjectVersionDescriptionsSchema = type(ProjectVersionDescriptionSchema).array()

export type ProjectVersionDescriptions = typeof ProjectVersionDescriptionsSchema.infer

export const ExtendedPaginationTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type ExtendedPaginationToken = typeof ExtendedPaginationTokenSchema.infer

export const DescribeProjectVersionsResponseSchema = type({
  'ProjectVersionDescriptions?': type(ProjectVersionDescriptionsSchema).and(
    type('unknown').describe(
      'A list of model descriptions. The list is sorted by the creation date and time of the model versions, latest to earliest.',
    ),
  ),
  'NextToken?': type(ExtendedPaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
    ),
  ),
})

export type DescribeProjectVersionsResponse = typeof DescribeProjectVersionsResponseSchema.infer

export const VersionNamesSchema = type(type(VersionNameSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type VersionNames = typeof VersionNamesSchema.infer

export const ProjectVersionsPageSizeSchema = type('number.integer >= 1 & number.integer <= 100')

export type ProjectVersionsPageSize = typeof ProjectVersionsPageSizeSchema.infer

export const DescribeProjectVersionsRequestSchema = type({
  ProjectArn: type(ProjectArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project that contains the models you want to describe.',
    ),
  ),
  'VersionNames?': type(VersionNamesSchema).and(
    type('unknown').describe(
      "A list of model version names that you want to describe. You can add up to 10 model version names to the list. If you don't specify a value, all model descriptions are returned. A version name is part of a model (ProjectVersion) ARN. For example, <code>my-model.2020-01-21T09.10.15</code> is the version name in the following ARN. <code>arn:aws:rekognition:us-east-1:123456789012:project/getting-started/version/<i>my-model.2020-01-21T09.10.15</i>/1234567890123</code>.",
    ),
  ),
  'NextToken?': type(ExtendedPaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
    ),
  ),
  'MaxResults?': type(ProjectVersionsPageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
    ),
  ),
})

export type DescribeProjectVersionsRequest = typeof DescribeProjectVersionsRequestSchema.infer

export const InvalidPaginationTokenExceptionSchema = type('unknown')

export type InvalidPaginationTokenException = typeof InvalidPaginationTokenExceptionSchema.infer

export const DatasetMetadataSchema = type({
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      ' The Unix timestamp for the date and time that the dataset was created. ',
    ),
  ),
  'DatasetType?': type(DatasetTypeSchema).and(
    type('unknown').describe(' The type of the dataset. '),
  ),
  'DatasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) for the dataset. '),
  ),
  'Status?': type(DatasetStatusSchema).and(
    type('unknown').describe(' The status for the dataset. '),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(' The status message for the dataset. '),
  ),
  'StatusMessageCode?': type(DatasetStatusMessageCodeSchema).and(
    type('unknown').describe(
      ' The status message code for the dataset operation. If a service error occurs, try the API call again later. If a client error occurs, check the input parameters to the dataset API call that failed. ',
    ),
  ),
}).describe(
  ' Summary information for an Amazon Rekognition Custom Labels dataset. For more information, see <a>ProjectDescription</a>. ',
)

export type DatasetMetadata = typeof DatasetMetadataSchema.infer

export const DatasetMetadataListSchema = type(DatasetMetadataSchema).array()

export type DatasetMetadataList = typeof DatasetMetadataListSchema.infer

export const ProjectDescriptionSchema = type({
  'ProjectArn?': type(ProjectArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the project.'),
  ),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The Unix timestamp for the date and time that the project was created.',
    ),
  ),
  'Status?': type(ProjectStatusSchema).and(
    type('unknown').describe('The current status of the project.'),
  ),
  'Datasets?': type(DatasetMetadataListSchema).and(
    type('unknown').describe(' Information about the training and test datasets in the project. '),
  ),
}).describe(
  'A description of an Amazon Rekognition Custom Labels project. For more information, see <a>DescribeProjects</a>.',
)

export type ProjectDescription = typeof ProjectDescriptionSchema.infer

export const ProjectDescriptionsSchema = type(ProjectDescriptionSchema).array()

export type ProjectDescriptions = typeof ProjectDescriptionsSchema.infer

export const DescribeProjectsResponseSchema = type({
  'ProjectDescriptions?': type(ProjectDescriptionsSchema).and(
    type('unknown').describe(
      'A list of project descriptions. The list is sorted by the date and time the projects are created.',
    ),
  ),
  'NextToken?': type(ExtendedPaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
    ),
  ),
})

export type DescribeProjectsResponse = typeof DescribeProjectsResponseSchema.infer

export const ProjectsPageSizeSchema = type('number.integer >= 1 & number.integer <= 100')

export type ProjectsPageSize = typeof ProjectsPageSizeSchema.infer

export const ProjectNamesSchema = type(type(ProjectNameSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type ProjectNames = typeof ProjectNamesSchema.infer

export const DescribeProjectsRequestSchema = type({
  'NextToken?': type(ExtendedPaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
    ),
  ),
  'MaxResults?': type(ProjectsPageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
    ),
  ),
  'ProjectNames?': type(ProjectNamesSchema).and(
    type('unknown').describe(
      "A list of the projects that you want Amazon Rekognition Custom Labels to describe. If you don't specify a value, the response includes descriptions for all the projects in your AWS account.",
    ),
  ),
})

export type DescribeProjectsRequest = typeof DescribeProjectsRequestSchema.infer

export const StreamProcessorStatusSchema = type(
  "'STOPPED' | 'STARTING' | 'RUNNING' | 'FAILED' | 'STOPPING' | 'UPDATING'",
)

export type StreamProcessorStatus = typeof StreamProcessorStatusSchema.infer

export const DescribeStreamProcessorResponseSchema = type({
  'Name?': type(StreamProcessorNameSchema).and(
    type('unknown').describe('Name of the stream processor. '),
  ),
  'StreamProcessorArn?': type(StreamProcessorArnSchema).and(
    type('unknown').describe('ARN of the stream processor.'),
  ),
  'Status?': type(StreamProcessorStatusSchema).and(
    type('unknown').describe('Current status of the stream processor.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe('Detailed status message about the stream processor.'),
  ),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe('Date and time the stream processor was created'),
  ),
  'LastUpdateTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time, in Unix format, the stream processor was last updated. For example, when the stream processor moves from a running state to a failed state, or when the user starts or stops the stream processor.',
    ),
  ),
  'Input?': type(StreamProcessorInputSchema).and(
    type('unknown').describe('Kinesis video stream that provides the source streaming video.'),
  ),
  'Output?': type(StreamProcessorOutputSchema).and(
    type('unknown').describe(
      'Kinesis data stream to which Amazon Rekognition Video puts the analysis results.',
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe('ARN of the IAM role that allows access to the stream processor.'),
  ),
  'Settings?': type(StreamProcessorSettingsSchema).and(
    type('unknown').describe(
      'Input parameters used in a streaming video analyzed by a stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels.',
    ),
  ),
  'NotificationChannel?': StreamProcessorNotificationChannelSchema,
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      ' The identifier for your AWS Key Management Service key (AWS KMS key). This is an optional parameter for label detection stream processors. ',
    ),
  ),
  'RegionsOfInterest?': type(RegionsOfInterestSchema).and(
    type('unknown').describe(
      ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. This is an optional parameter for label detection stream processors. ',
    ),
  ),
  'DataSharingPreference?': type(StreamProcessorDataSharingPreferenceSchema).and(
    type('unknown').describe(
      ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
    ),
  ),
})

export type DescribeStreamProcessorResponse = typeof DescribeStreamProcessorResponseSchema.infer

export const DescribeStreamProcessorRequestSchema = type({
  Name: type(StreamProcessorNameSchema).and(
    type('unknown').describe('Name of the stream processor for which you want information.'),
  ),
})

export type DescribeStreamProcessorRequest = typeof DescribeStreamProcessorRequestSchema.infer

export const GeometrySchema = type({
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe(
      "An axis-aligned coarse representation of the detected item's location on the image.",
    ),
  ),
  'Polygon?': type(PolygonSchema).and(
    type('unknown').describe(
      'Within the bounding box, a fine-grained polygon around the detected item.',
    ),
  ),
}).describe(
  'Information about where an object (<a>DetectCustomLabels</a>) or text (<a>DetectText</a>) is located on an image.',
)

export type Geometry = typeof GeometrySchema.infer

export const CustomLabelSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the custom label.')),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence that the model has in the detection of the custom label. The range is 0-100. A higher value indicates a higher confidence.',
    ),
  ),
  'Geometry?': type(GeometrySchema).and(
    type('unknown').describe(
      'The location of the detected object on the image that corresponds to the custom label. Includes an axis aligned coarse bounding box surrounding the object and a finer grain polygon for more accurate spatial information.',
    ),
  ),
}).describe('A custom label detected in an image by a call to <a>DetectCustomLabels</a>.')

export type CustomLabel = typeof CustomLabelSchema.infer

export const CustomLabelsSchema = type(CustomLabelSchema).array()

export type CustomLabels = typeof CustomLabelsSchema.infer

export const DetectCustomLabelsResponseSchema = type({
  'CustomLabels?': type(CustomLabelsSchema).and(
    type('unknown').describe('An array of custom labels detected in the input image.'),
  ),
})

export type DetectCustomLabelsResponse = typeof DetectCustomLabelsResponseSchema.infer

export const DetectCustomLabelsRequestSchema = type({
  ProjectVersionArn: type(ProjectVersionArnSchema).and(
    type('unknown').describe('The ARN of the model version that you want to use.'),
  ),
  Image: ImageSchema,
  'MaxResults?': type(UIntegerSchema).and(
    type('unknown').describe(
      'Maximum number of results you want the service to return in the response. The service returns the specified number of highest confidence labels ranked from highest confidence to lowest.',
    ),
  ),
  'MinConfidence?': type(PercentSchema).and(
    type('unknown').describe(
      "Specifies the minimum confidence level for the labels to return. <code>DetectCustomLabels</code> doesn't return any labels with a confidence value that's lower than this specified value. If you specify a value of 0, <code>DetectCustomLabels</code> returns all labels, regardless of the assumed threshold applied to each label. If you don't specify a value for <code>MinConfidence</code>, <code>DetectCustomLabels</code> returns labels based on the assumed threshold of each label.",
    ),
  ),
})

export type DetectCustomLabelsRequest = typeof DetectCustomLabelsRequestSchema.infer

export const ResourceNotReadyExceptionSchema = type('unknown')

export type ResourceNotReadyException = typeof ResourceNotReadyExceptionSchema.infer

export const AgeRangeSchema = type({
  'Low?': type(UIntegerSchema).and(type('unknown').describe('The lowest estimated age.')),
  'High?': type(UIntegerSchema).and(type('unknown').describe('The highest estimated age.')),
}).describe(
  '<p>Structure containing the estimated age range, in years, for a face.</p> <p>Amazon Rekognition estimates an age range for faces detected in the input image. Estimated age ranges can overlap. A face of a 5-year-old might have an estimated range of 4-6, while the face of a 6-year-old might have an estimated range of 4-8.</p>',
)

export type AgeRange = typeof AgeRangeSchema.infer

export const EyeglassesSchema = type({
  'Value?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean value that indicates whether the face is wearing eye glasses or not.',
    ),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence in the determination.'),
  ),
}).describe(
  'Indicates whether or not the face is wearing eye glasses, and the confidence level in the determination.',
)

export type Eyeglasses = typeof EyeglassesSchema.infer

export const SunglassesSchema = type({
  'Value?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean value that indicates whether the face is wearing sunglasses or not.',
    ),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence in the determination.'),
  ),
}).describe(
  'Indicates whether or not the face is wearing sunglasses, and the confidence level in the determination.',
)

export type Sunglasses = typeof SunglassesSchema.infer

export const GenderTypeSchema = type("'Male' | 'Female'")

export type GenderType = typeof GenderTypeSchema.infer

export const GenderSchema = type({
  'Value?': type(GenderTypeSchema).and(
    type('unknown').describe('The predicted gender of the face.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence in the prediction.'),
  ),
}).describe(
  "<p>The predicted gender of a detected face. </p> <p>Amazon Rekognition makes gender binary (male/female) predictions based on the physical appearance of a face in a particular image. This kind of prediction is not designed to categorize a person’s gender identity, and you shouldn't use Amazon Rekognition to make such a determination. For example, a male actor wearing a long-haired wig and earrings for a role might be predicted as female.</p> <p>Using Amazon Rekognition to make gender binary predictions is best suited for use cases where aggregate gender distribution statistics need to be analyzed without identifying specific users. For example, the percentage of female users compared to male users on a social media platform. </p> <p>We don't recommend using gender binary predictions to make decisions that impact an individual's rights, privacy, or access to services.</p>",
)

export type Gender = typeof GenderSchema.infer

export const BeardSchema = type({
  'Value?': type(BooleanSchema).and(
    type('unknown').describe('Boolean value that indicates whether the face has beard or not.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence in the determination.'),
  ),
}).describe(
  'Indicates whether or not the face has a beard, and the confidence level in the determination.',
)

export type Beard = typeof BeardSchema.infer

export const MustacheSchema = type({
  'Value?': type(BooleanSchema).and(
    type('unknown').describe('Boolean value that indicates whether the face has mustache or not.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence in the determination.'),
  ),
}).describe(
  'Indicates whether or not the face has a mustache, and the confidence level in the determination.',
)

export type Mustache = typeof MustacheSchema.infer

export const EyeOpenSchema = type({
  'Value?': type(BooleanSchema).and(
    type('unknown').describe('Boolean value that indicates whether the eyes on the face are open.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence in the determination.'),
  ),
}).describe(
  'Indicates whether or not the eyes on the face are open, and the confidence level in the determination.',
)

export type EyeOpen = typeof EyeOpenSchema.infer

export const MouthOpenSchema = type({
  'Value?': type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean value that indicates whether the mouth on the face is open or not.',
    ),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('Level of confidence in the determination.'),
  ),
}).describe(
  'Indicates whether or not the mouth on the face is open, and the confidence level in the determination.',
)

export type MouthOpen = typeof MouthOpenSchema.infer

export const FaceOccludedSchema = type({
  'Value?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. False if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others.',
    ),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence that the service has detected the presence of a face occlusion.',
    ),
  ),
}).describe(
  '<p> <code>FaceOccluded</code> should return "true" with a high confidence score if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. <code>FaceOccluded</code> should return "false" with a high confidence score if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others. </p> <p>You can use <code>FaceOccluded</code> to determine if an obstruction on a face negatively impacts using the image for face matching.</p>',
)

export type FaceOccluded = typeof FaceOccludedSchema.infer

export const EyeDirectionSchema = type({
  'Yaw?': type(DegreeSchema).and(
    type('unknown').describe('Value representing eye direction on the yaw axis.'),
  ),
  'Pitch?': type(DegreeSchema).and(
    type('unknown').describe('Value representing eye direction on the pitch axis.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe('The confidence that the service has in its predicted eye direction.'),
  ),
}).describe(
  'Indicates the direction the eyes are gazing in (independent of the head pose) as determined by its pitch and yaw. ',
)

export type EyeDirection = typeof EyeDirectionSchema.infer

export const FaceDetailSchema = type({
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe('Bounding box of the face. Default attribute.'),
  ),
  'AgeRange?': type(AgeRangeSchema).and(
    type('unknown').describe(
      'The estimated age range, in years, for the face. Low represents the lowest estimated age and High represents the highest estimated age.',
    ),
  ),
  'Smile?': type(SmileSchema).and(
    type('unknown').describe(
      'Indicates whether or not the face is smiling, and the confidence level in the determination.',
    ),
  ),
  'Eyeglasses?': type(EyeglassesSchema).and(
    type('unknown').describe(
      'Indicates whether or not the face is wearing eye glasses, and the confidence level in the determination.',
    ),
  ),
  'Sunglasses?': type(SunglassesSchema).and(
    type('unknown').describe(
      'Indicates whether or not the face is wearing sunglasses, and the confidence level in the determination.',
    ),
  ),
  'Gender?': type(GenderSchema).and(
    type('unknown').describe('The predicted gender of a detected face. '),
  ),
  'Beard?': type(BeardSchema).and(
    type('unknown').describe(
      'Indicates whether or not the face has a beard, and the confidence level in the determination.',
    ),
  ),
  'Mustache?': type(MustacheSchema).and(
    type('unknown').describe(
      'Indicates whether or not the face has a mustache, and the confidence level in the determination.',
    ),
  ),
  'EyesOpen?': type(EyeOpenSchema).and(
    type('unknown').describe(
      'Indicates whether or not the eyes on the face are open, and the confidence level in the determination.',
    ),
  ),
  'MouthOpen?': type(MouthOpenSchema).and(
    type('unknown').describe(
      'Indicates whether or not the mouth on the face is open, and the confidence level in the determination.',
    ),
  ),
  'Emotions?': type(EmotionsSchema).and(
    type('unknown').describe(
      "The emotions that appear to be expressed on the face, and the confidence level in the determination. The API is only making a determination of the physical appearance of a person's face. It is not a determination of the person’s internal emotional state and should not be used in such a way. For example, a person pretending to have a sad face might not be sad emotionally.",
    ),
  ),
  'Landmarks?': type(LandmarksSchema).and(
    type('unknown').describe('Indicates the location of landmarks on the face. Default attribute.'),
  ),
  'Pose?': type(PoseSchema).and(
    type('unknown').describe(
      'Indicates the pose of the face as determined by its pitch, roll, and yaw. Default attribute.',
    ),
  ),
  'Quality?': type(ImageQualitySchema).and(
    type('unknown').describe('Identifies image brightness and sharpness. Default attribute.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'Confidence level that the bounding box contains a face (and not a different object such as a tree). Default attribute.',
    ),
  ),
  'FaceOccluded?': type(FaceOccludedSchema).and(
    type('unknown').describe(
      ' <code>FaceOccluded</code> should return "true" with a high confidence score if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. <code>FaceOccluded</code> should return "false" with a high confidence score if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others. ',
    ),
  ),
  'EyeDirection?': type(EyeDirectionSchema).and(
    type('unknown').describe(
      'Indicates the direction the eyes are gazing in, as defined by pitch and yaw.',
    ),
  ),
}).describe(
  "<p>Structure containing attributes of the face that the algorithm detected.</p> <p>A <code>FaceDetail</code> object contains either the default facial attributes or all facial attributes. The default attributes are <code>BoundingBox</code>, <code>Confidence</code>, <code>Landmarks</code>, <code>Pose</code>, and <code>Quality</code>.</p> <p> <a>GetFaceDetection</a> is the only Amazon Rekognition Video stored video operation that can return a <code>FaceDetail</code> object with all attributes. To specify which attributes to return, use the <code>FaceAttributes</code> input parameter for <a>StartFaceDetection</a>. The following Amazon Rekognition Video operations return only the default attributes. The corresponding Start operations don't have a <code>FaceAttributes</code> input parameter:</p> <ul> <li> <p>GetCelebrityRecognition</p> </li> <li> <p>GetPersonTracking</p> </li> <li> <p>GetFaceSearch</p> </li> </ul> <p>The Amazon Rekognition Image <a>DetectFaces</a> and <a>IndexFaces</a> operations can return all facial attributes. To specify which attributes to return, use the <code>Attributes</code> input parameter for <code>DetectFaces</code>. For <code>IndexFaces</code>, use the <code>DetectAttributes</code> input parameter.</p>",
)

export type FaceDetail = typeof FaceDetailSchema.infer

export const FaceDetailListSchema = type(FaceDetailSchema).array()

export type FaceDetailList = typeof FaceDetailListSchema.infer

export const DetectFacesResponseSchema = type({
  'FaceDetails?': type(FaceDetailListSchema).and(
    type('unknown').describe('Details of each face found in the image. '),
  ),
  'OrientationCorrection?': type(OrientationCorrectionSchema).and(
    type('unknown').describe(
      "<p>The value of <code>OrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
    ),
  ),
})

export type DetectFacesResponse = typeof DetectFacesResponseSchema.infer

export const AttributeSchema = type(
  "'DEFAULT' | 'ALL' | 'AGE_RANGE' | 'BEARD' | 'EMOTIONS' | 'EYE_DIRECTION' | 'EYEGLASSES' | 'EYES_OPEN' | 'GENDER' | 'MOUTH_OPEN' | 'MUSTACHE' | 'FACE_OCCLUDED' | 'SMILE' | 'SUNGLASSES'",
)

export type Attribute = typeof AttributeSchema.infer

export const AttributesSchema = type(AttributeSchema).array()

export type Attributes = typeof AttributesSchema.infer

export const DetectFacesRequestSchema = type({
  Image: type(ImageSchema).and(
    type('unknown').describe(
      '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
    ),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      '<p>An array of facial attributes you want to be returned. A <code>DEFAULT</code> subset of facial attributes - <code>BoundingBox</code>, <code>Confidence</code>, <code>Pose</code>, <code>Quality</code>, and <code>Landmarks</code> - will always be returned. You can request for specific facial attributes (in addition to the default list) - by using [<code>"DEFAULT", "FACE_OCCLUDED"</code>] or just [<code>"FACE_OCCLUDED"</code>]. You can request for all facial attributes by using [<code>"ALL"]</code>. Requesting more attributes may increase response time.</p> <p>If you provide both, <code>["ALL", "DEFAULT"]</code>, the service uses a logical "AND" operator to determine which attributes to return (in this case, all attributes). </p> <p>Note that while the FaceOccluded and EyeDirection attributes are supported when using <code>DetectFaces</code>, they aren\'t supported when analyzing videos with <code>StartFaceDetection</code> and <code>GetFaceDetection</code>.</p>',
    ),
  ),
})

export type DetectFacesRequest = typeof DetectFacesRequestSchema.infer

export const DominantColorSchema = type({
  'Red?': type(UIntegerSchema).and(
    type('unknown').describe('The Red RGB value for a dominant color.'),
  ),
  'Blue?': type(UIntegerSchema).and(
    type('unknown').describe('The Blue RGB value for a dominant color.'),
  ),
  'Green?': type(UIntegerSchema).and(
    type('unknown').describe('The Green RGB value for a dominant color.'),
  ),
  'HexCode?': type(StringSchema).and(
    type('unknown').describe('The Hex code equivalent of the RGB values for a dominant color.'),
  ),
  'CSSColor?': type(StringSchema).and(
    type('unknown').describe('The CSS color name of a dominant color.'),
  ),
  'SimplifiedColor?': type(StringSchema).and(
    type('unknown').describe('One of 12 simplified color names applied to a dominant color.'),
  ),
  'PixelPercent?': type(PercentSchema).and(
    type('unknown').describe('The percentage of image pixels that have a given dominant color.'),
  ),
}).describe('A description of the dominant colors in an image.')

export type DominantColor = typeof DominantColorSchema.infer

export const DominantColorsSchema = type(DominantColorSchema).array()

export type DominantColors = typeof DominantColorsSchema.infer

export const InstanceSchema = type({
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe('The position of the label instance on the image.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence that Amazon Rekognition has in the accuracy of the bounding box.',
    ),
  ),
  'DominantColors?': type(DominantColorsSchema).and(
    type('unknown').describe('The dominant colors found in an individual instance of a label.'),
  ),
}).describe(
  'An instance of a label returned by Amazon Rekognition Image (<a>DetectLabels</a>) or by Amazon Rekognition Video (<a>GetLabelDetection</a>).',
)

export type Instance = typeof InstanceSchema.infer

export const InstancesSchema = type(InstanceSchema).array()

export type Instances = typeof InstancesSchema.infer

export const ParentSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the parent label.')),
}).describe('A parent label for a label. A label can have 0, 1, or more parents. ')

export type Parent = typeof ParentSchema.infer

export const ParentsSchema = type(ParentSchema).array()

export type Parents = typeof ParentsSchema.infer

export const LabelAliasSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of an alias for a given label.'),
  ),
}).describe('A potential alias of for a given label.')

export type LabelAlias = typeof LabelAliasSchema.infer

export const LabelAliasesSchema = type(LabelAliasSchema).array()

export type LabelAliases = typeof LabelAliasesSchema.infer

export const LabelCategorySchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of a category that applies to a given label.'),
  ),
}).describe('The category that applies to a given label.')

export type LabelCategory = typeof LabelCategorySchema.infer

export const LabelCategoriesSchema = type(LabelCategorySchema).array()

export type LabelCategories = typeof LabelCategoriesSchema.infer

export const LabelSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name (label) of the object or scene.'),
  ),
  'Confidence?': type(PercentSchema).and(type('unknown').describe('Level of confidence.')),
  'Instances?': type(InstancesSchema).and(
    type('unknown').describe(
      'If <code>Label</code> represents an object, <code>Instances</code> contains the bounding boxes for each instance of the detected object. Bounding boxes are returned for common object labels such as people, cars, furniture, apparel or pets.',
    ),
  ),
  'Parents?': type(ParentsSchema).and(
    type('unknown').describe(
      'The parent labels for a label. The response includes all ancestor labels.',
    ),
  ),
  'Aliases?': type(LabelAliasesSchema).and(
    type('unknown').describe('A list of potential aliases for a given label.'),
  ),
  'Categories?': type(LabelCategoriesSchema).and(
    type('unknown').describe('A list of the categories associated with a given label.'),
  ),
}).describe(
  '<p>Structure containing details about the detected label, including the name, detected instances, parent labels, and level of confidence.</p> <p> </p>',
)

export type Label = typeof LabelSchema.infer

export const LabelsSchema = type(LabelSchema).array()

export type Labels = typeof LabelsSchema.infer

export const DetectLabelsImageQualitySchema = type({
  'Brightness?': type(FloatSchema).and(
    type('unknown').describe('The brightness of an image provided for label detection.'),
  ),
  'Sharpness?': type(FloatSchema).and(
    type('unknown').describe('The sharpness of an image provided for label detection.'),
  ),
  'Contrast?': type(FloatSchema).and(
    type('unknown').describe('The contrast of an image provided for label detection.'),
  ),
}).describe(
  'The quality of an image provided for label detection, with regard to brightness, sharpness, and contrast.',
)

export type DetectLabelsImageQuality = typeof DetectLabelsImageQualitySchema.infer

export const DetectLabelsImageForegroundSchema = type({
  'Quality?': type(DetectLabelsImageQualitySchema).and(
    type('unknown').describe(
      'The quality of the image foreground as defined by brightness and sharpness.',
    ),
  ),
  'DominantColors?': type(DominantColorsSchema).and(
    type('unknown').describe(
      'The dominant colors found in the foreground of an image, defined with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
    ),
  ),
}).describe('The foreground of the image with regard to image quality and dominant colors.')

export type DetectLabelsImageForeground = typeof DetectLabelsImageForegroundSchema.infer

export const DetectLabelsImageBackgroundSchema = type({
  'Quality?': type(DetectLabelsImageQualitySchema).and(
    type('unknown').describe(
      'The quality of the image background as defined by brightness and sharpness.',
    ),
  ),
  'DominantColors?': type(DominantColorsSchema).and(
    type('unknown').describe(
      'The dominant colors found in the background of an image, defined with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
    ),
  ),
}).describe('The background of the image with regard to image quality and dominant colors.')

export type DetectLabelsImageBackground = typeof DetectLabelsImageBackgroundSchema.infer

export const DetectLabelsImagePropertiesSchema = type({
  'Quality?': type(DetectLabelsImageQualitySchema).and(
    type('unknown').describe(
      'Information about the quality of the image foreground as defined by brightness, sharpness, and contrast. The higher the value the greater the brightness, sharpness, and contrast respectively.',
    ),
  ),
  'DominantColors?': type(DominantColorsSchema).and(
    type('unknown').describe(
      'Information about the dominant colors found in an image, described with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
    ),
  ),
  'Foreground?': type(DetectLabelsImageForegroundSchema).and(
    type('unknown').describe(
      'Information about the properties of an image’s foreground, including the foreground’s quality and dominant colors, including the quality and dominant colors of the image.',
    ),
  ),
  'Background?': type(DetectLabelsImageBackgroundSchema).and(
    type('unknown').describe(
      'Information about the properties of an image’s background, including the background’s quality and dominant colors, including the quality and dominant colors of the image.',
    ),
  ),
}).describe(
  'Information about the quality and dominant colors of an input image. Quality and color information is returned for the entire image, foreground, and background.',
)

export type DetectLabelsImageProperties = typeof DetectLabelsImagePropertiesSchema.infer

export const DetectLabelsResponseSchema = type({
  'Labels?': type(LabelsSchema).and(
    type('unknown').describe('An array of labels for the real-world objects detected. '),
  ),
  'OrientationCorrection?': type(OrientationCorrectionSchema).and(
    type('unknown').describe(
      "<p>The value of <code>OrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
    ),
  ),
  'LabelModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the label detection model that was used to detect labels.',
    ),
  ),
  'ImageProperties?': type(DetectLabelsImagePropertiesSchema).and(
    type('unknown').describe(
      'Information about the properties of the input image, such as brightness, sharpness, contrast, and dominant colors.',
    ),
  ),
})

export type DetectLabelsResponse = typeof DetectLabelsResponseSchema.infer

export const DetectLabelsFeatureNameSchema = type("'GENERAL_LABELS' | 'IMAGE_PROPERTIES'")

export type DetectLabelsFeatureName = typeof DetectLabelsFeatureNameSchema.infer

export const DetectLabelsFeatureListSchema = type(type(DetectLabelsFeatureNameSchema).array()).and(
  type('0 <= unknown[] <= 2'),
)

export type DetectLabelsFeatureList = typeof DetectLabelsFeatureListSchema.infer

export const GeneralLabelsFilterValueSchema = type('string')
  .and(/[A-Za-z0-9àâèçñó'-_(). ]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type GeneralLabelsFilterValue = typeof GeneralLabelsFilterValueSchema.infer

export const GeneralLabelsFilterListSchema = type(type(GeneralLabelsFilterValueSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type GeneralLabelsFilterList = typeof GeneralLabelsFilterListSchema.infer

export const GeneralLabelsSettingsSchema = type({
  'LabelInclusionFilters?': type(GeneralLabelsFilterListSchema).and(
    type('unknown').describe('The labels that should be included in the return from DetectLabels.'),
  ),
  'LabelExclusionFilters?': type(GeneralLabelsFilterListSchema).and(
    type('unknown').describe(
      'The labels that should be excluded from the return from DetectLabels.',
    ),
  ),
  'LabelCategoryInclusionFilters?': type(GeneralLabelsFilterListSchema).and(
    type('unknown').describe(
      'The label categories that should be included in the return from DetectLabels.',
    ),
  ),
  'LabelCategoryExclusionFilters?': type(GeneralLabelsFilterListSchema).and(
    type('unknown').describe(
      'The label categories that should be excluded from the return from DetectLabels.',
    ),
  ),
}).describe(
  'Contains filters for the object labels returned by DetectLabels. Filters can be inclusive, exclusive, or a combination of both and can be applied to individual labels or entire label categories. To see a list of label categories, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/labels.html">Detecting Labels</a>.',
)

export type GeneralLabelsSettings = typeof GeneralLabelsSettingsSchema.infer

export const DetectLabelsMaxDominantColorsSchema = type(
  'number.integer >= 0 & number.integer <= 20',
)

export type DetectLabelsMaxDominantColors = typeof DetectLabelsMaxDominantColorsSchema.infer

export const DetectLabelsImagePropertiesSettingsSchema = type({
  'MaxDominantColors?': type(DetectLabelsMaxDominantColorsSchema).and(
    type('unknown').describe(
      'The maximum number of dominant colors to return when detecting labels in an image. The default value is 10.',
    ),
  ),
}).describe('Settings for the IMAGE_PROPERTIES feature type.')

export type DetectLabelsImagePropertiesSettings =
  typeof DetectLabelsImagePropertiesSettingsSchema.infer

export const DetectLabelsSettingsSchema = type({
  'GeneralLabels?': type(GeneralLabelsSettingsSchema).and(
    type('unknown').describe('Contains the specified filters for GENERAL_LABELS.'),
  ),
  'ImageProperties?': type(DetectLabelsImagePropertiesSettingsSchema).and(
    type('unknown').describe('Contains the chosen number of maximum dominant colors in an image.'),
  ),
}).describe(
  'Settings for the DetectLabels request. Settings can include filters for both GENERAL_LABELS and IMAGE_PROPERTIES. GENERAL_LABELS filters can be inclusive or exclusive and applied to individual labels or label categories. IMAGE_PROPERTIES filters allow specification of a maximum number of dominant colors.',
)

export type DetectLabelsSettings = typeof DetectLabelsSettingsSchema.infer

export const DetectLabelsRequestSchema = type({
  Image: type(ImageSchema).and(
    type('unknown').describe(
      '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing image bytes is not supported. Images stored in an S3 Bucket do not need to be base64-encoded.</p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
    ),
  ),
  'MaxLabels?': type(UIntegerSchema).and(
    type('unknown').describe(
      'Maximum number of labels you want the service to return in the response. The service returns the specified number of highest confidence labels. Only valid when GENERAL_LABELS is specified as a feature type in the Feature input parameter.',
    ),
  ),
  'MinConfidence?': type(PercentSchema).and(
    type('unknown').describe(
      "<p>Specifies the minimum confidence level for the labels to return. Amazon Rekognition doesn't return any labels with confidence lower than this specified value.</p> <p>If <code>MinConfidence</code> is not specified, the operation returns labels with a confidence values greater than or equal to 55 percent. Only valid when GENERAL_LABELS is specified as a feature type in the Feature input parameter.</p>",
    ),
  ),
  'Features?': type(DetectLabelsFeatureListSchema).and(
    type('unknown').describe(
      'A list of the types of analysis to perform. Specifying GENERAL_LABELS uses the label detection feature, while specifying IMAGE_PROPERTIES returns information regarding image color and quality. If no option is specified GENERAL_LABELS is used by default.',
    ),
  ),
  'Settings?': type(DetectLabelsSettingsSchema).and(
    type('unknown').describe(
      'A list of the filters to be applied to returned detected labels and image properties. Specified filters can be inclusive, exclusive, or a combination of both. Filters can be used for individual labels or label categories. The exact label names or label categories must be supplied. For a full list of labels and label categories, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/labels.html">Detecting labels</a>.',
    ),
  ),
})

export type DetectLabelsRequest = typeof DetectLabelsRequestSchema.infer

export const ModerationLabelSchema = type({
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      "<p>Specifies the confidence that Amazon Rekognition has that the label has been correctly identified.</p> <p>If you don't specify the <code>MinConfidence</code> parameter in the call to <code>DetectModerationLabels</code>, the operation returns labels with a confidence value greater than or equal to 50 percent.</p>",
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The label name for the type of unsafe content detected in the image.',
    ),
  ),
  'ParentName?': type(StringSchema).and(
    type('unknown').describe(
      'The name for the parent label. Labels at the top level of the hierarchy have the parent label <code>""</code>.',
    ),
  ),
}).describe(
  'Provides information about a single type of inappropriate, unwanted, or offensive content found in an image or video. Each type of moderated content has a label within a hierarchical taxonomy. For more information, see Content moderation in the Amazon Rekognition Developer Guide.',
)

export type ModerationLabel = typeof ModerationLabelSchema.infer

export const ModerationLabelsSchema = type(ModerationLabelSchema).array()

export type ModerationLabels = typeof ModerationLabelsSchema.infer

export const HumanLoopArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type HumanLoopArn = typeof HumanLoopArnSchema.infer

export const HumanLoopActivationReasonSchema = type('string')

export type HumanLoopActivationReason = typeof HumanLoopActivationReasonSchema.infer

export const HumanLoopActivationReasonsSchema = type(
  type(HumanLoopActivationReasonSchema).array(),
).and(type('unknown[] >= 1'))

export type HumanLoopActivationReasons = typeof HumanLoopActivationReasonsSchema.infer

export const HumanLoopActivationConditionsEvaluationResultsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'),
)

export type HumanLoopActivationConditionsEvaluationResults =
  typeof HumanLoopActivationConditionsEvaluationResultsSchema.infer

export const HumanLoopActivationOutputSchema = type({
  'HumanLoopArn?': type(HumanLoopArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the HumanLoop created.'),
  ),
  'HumanLoopActivationReasons?': type(HumanLoopActivationReasonsSchema).and(
    type('unknown').describe('Shows if and why human review was needed.'),
  ),
  'HumanLoopActivationConditionsEvaluationResults?': type(
    HumanLoopActivationConditionsEvaluationResultsSchema,
  ).and(
    type('unknown').describe(
      'Shows the result of condition evaluations, including those conditions which activated a human review.',
    ),
  ),
}).describe(
  'Shows the results of the human in the loop evaluation. If there is no HumanLoopArn, the input did not trigger human review.',
)

export type HumanLoopActivationOutput = typeof HumanLoopActivationOutputSchema.infer

export const DetectModerationLabelsResponseSchema = type({
  'ModerationLabels?': type(ModerationLabelsSchema).and(
    type('unknown').describe(
      'Array of detected Moderation labels and the time, in milliseconds from the start of the video, they were detected.',
    ),
  ),
  'ModerationModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the moderation detection model that was used to detect unsafe content.',
    ),
  ),
  'HumanLoopActivationOutput?': type(HumanLoopActivationOutputSchema).and(
    type('unknown').describe('Shows the results of the human in the loop evaluation.'),
  ),
})

export type DetectModerationLabelsResponse = typeof DetectModerationLabelsResponseSchema.infer

export const HumanLoopNameSchema = type('string')
  .and(/^[a-z0-9](-*[a-z0-9])*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type HumanLoopName = typeof HumanLoopNameSchema.infer

export const FlowDefinitionArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type FlowDefinitionArn = typeof FlowDefinitionArnSchema.infer

export const ContentClassifierSchema = type(
  "'FreeOfPersonallyIdentifiableInformation' | 'FreeOfAdultContent'",
)

export type ContentClassifier = typeof ContentClassifierSchema.infer

export const ContentClassifiersSchema = type(type(ContentClassifierSchema).array()).and(
  type('unknown[] <= 256'),
)

export type ContentClassifiers = typeof ContentClassifiersSchema.infer

export const HumanLoopDataAttributesSchema = type({
  'ContentClassifiers?': type(ContentClassifiersSchema).and(
    type('unknown').describe(
      'Sets whether the input image is free of personally identifiable information.',
    ),
  ),
}).describe(
  'Allows you to set attributes of the image. Currently, you can declare an image as free of personally identifiable information.',
)

export type HumanLoopDataAttributes = typeof HumanLoopDataAttributesSchema.infer

export const HumanLoopConfigSchema = type({
  HumanLoopName: type(HumanLoopNameSchema).and(
    type('unknown').describe(
      'The name of the human review used for this image. This should be kept unique within a region.',
    ),
  ),
  FlowDefinitionArn: type(FlowDefinitionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the flow definition. You can create a flow definition by using the Amazon Sagemaker <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/API_CreateFlowDefinition.html">CreateFlowDefinition</a> Operation. ',
    ),
  ),
  'DataAttributes?': type(HumanLoopDataAttributesSchema).and(
    type('unknown').describe('Sets attributes of the input data.'),
  ),
}).describe(
  'Sets up the flow definition the image will be sent to if one of the conditions is met. You can also set certain attributes of the image before review.',
)

export type HumanLoopConfig = typeof HumanLoopConfigSchema.infer

export const DetectModerationLabelsRequestSchema = type({
  Image: type(ImageSchema).and(
    type('unknown').describe(
      '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
    ),
  ),
  'MinConfidence?': type(PercentSchema).and(
    type('unknown').describe(
      "<p>Specifies the minimum confidence level for the labels to return. Amazon Rekognition doesn't return any labels with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinConfidence</code>, the operation returns labels with confidence values greater than or equal to 50 percent.</p>",
    ),
  ),
  'HumanLoopConfig?': type(HumanLoopConfigSchema).and(
    type('unknown').describe(
      'Sets up the configuration for human evaluation, including the FlowDefinition the image will be sent to.',
    ),
  ),
})

export type DetectModerationLabelsRequest = typeof DetectModerationLabelsRequestSchema.infer

export const HumanLoopQuotaExceededExceptionSchema = type('unknown')

export type HumanLoopQuotaExceededException = typeof HumanLoopQuotaExceededExceptionSchema.infer

export const BodyPartSchema = type("'FACE' | 'HEAD' | 'LEFT_HAND' | 'RIGHT_HAND'")

export type BodyPart = typeof BodyPartSchema.infer

export const ProtectiveEquipmentTypeSchema = type("'FACE_COVER' | 'HAND_COVER' | 'HEAD_COVER'")

export type ProtectiveEquipmentType = typeof ProtectiveEquipmentTypeSchema.infer

export const CoversBodyPartSchema = type({
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence that Amazon Rekognition has in the value of <code>Value</code>.',
    ),
  ),
  'Value?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if the PPE covers the corresponding body part, otherwise false.',
    ),
  ),
}).describe(
  'Information about an item of Personal Protective Equipment covering a corresponding body part. For more information, see <a>DetectProtectiveEquipment</a>.',
)

export type CoversBodyPart = typeof CoversBodyPartSchema.infer

export const EquipmentDetectionSchema = type({
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe('A bounding box surrounding the item of detected PPE.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence that Amazon Rekognition has that the bounding box (<code>BoundingBox</code>) contains an item of PPE.',
    ),
  ),
  'Type?': type(ProtectiveEquipmentTypeSchema).and(
    type('unknown').describe('The type of detected PPE.'),
  ),
  'CoversBodyPart?': type(CoversBodyPartSchema).and(
    type('unknown').describe('Information about the body part covered by the detected PPE.'),
  ),
}).describe(
  'Information about an item of Personal Protective Equipment (PPE) detected by <a>DetectProtectiveEquipment</a>. For more information, see <a>DetectProtectiveEquipment</a>.',
)

export type EquipmentDetection = typeof EquipmentDetectionSchema.infer

export const EquipmentDetectionsSchema = type(EquipmentDetectionSchema).array()

export type EquipmentDetections = typeof EquipmentDetectionsSchema.infer

export const ProtectiveEquipmentBodyPartSchema = type({
  'Name?': type(BodyPartSchema).and(type('unknown').describe('The detected body part.')),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence that Amazon Rekognition has in the detection accuracy of the detected body part. ',
    ),
  ),
  'EquipmentDetections?': type(EquipmentDetectionsSchema).and(
    type('unknown').describe(
      'An array of Personal Protective Equipment items detected around a body part.',
    ),
  ),
}).describe(
  'Information about a body part detected by <a>DetectProtectiveEquipment</a> that contains PPE. An array of <code>ProtectiveEquipmentBodyPart</code> objects is returned for each person detected by <code>DetectProtectiveEquipment</code>. ',
)

export type ProtectiveEquipmentBodyPart = typeof ProtectiveEquipmentBodyPartSchema.infer

export const BodyPartsSchema = type(ProtectiveEquipmentBodyPartSchema).array()

export type BodyParts = typeof BodyPartsSchema.infer

export const ProtectiveEquipmentPersonSchema = type({
  'BodyParts?': type(BodyPartsSchema).and(
    type('unknown').describe(
      "An array of body parts detected on a person's body (including body parts without PPE). ",
    ),
  ),
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe('A bounding box around the detected person.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence that Amazon Rekognition has that the bounding box contains a person.',
    ),
  ),
  'Id?': type(UIntegerSchema).and(
    type('unknown').describe(
      'The identifier for the detected person. The identifier is only unique for a single call to <code>DetectProtectiveEquipment</code>.',
    ),
  ),
}).describe(
  'A person detected by a call to <a>DetectProtectiveEquipment</a>. The API returns all persons detected in the input image in an array of <code>ProtectiveEquipmentPerson</code> objects.',
)

export type ProtectiveEquipmentPerson = typeof ProtectiveEquipmentPersonSchema.infer

export const ProtectiveEquipmentPersonsSchema = type(ProtectiveEquipmentPersonSchema).array()

export type ProtectiveEquipmentPersons = typeof ProtectiveEquipmentPersonsSchema.infer

export const ProtectiveEquipmentPersonIdsSchema = type(UIntegerSchema).array()

export type ProtectiveEquipmentPersonIds = typeof ProtectiveEquipmentPersonIdsSchema.infer

export const ProtectiveEquipmentSummarySchema = type({
  'PersonsWithRequiredEquipment?': type(ProtectiveEquipmentPersonIdsSchema).and(
    type('unknown').describe(
      'An array of IDs for persons who are wearing detected personal protective equipment. ',
    ),
  ),
  'PersonsWithoutRequiredEquipment?': type(ProtectiveEquipmentPersonIdsSchema).and(
    type('unknown').describe(
      'An array of IDs for persons who are not wearing all of the types of PPE specified in the <code>RequiredEquipmentTypes</code> field of the detected personal protective equipment. ',
    ),
  ),
  'PersonsIndeterminate?': type(ProtectiveEquipmentPersonIdsSchema).and(
    type('unknown').describe(
      'An array of IDs for persons where it was not possible to determine if they are wearing personal protective equipment. ',
    ),
  ),
}).describe(
  '<p>Summary information for required items of personal protective equipment (PPE) detected on persons by a call to <a>DetectProtectiveEquipment</a>. You specify the required type of PPE in the <code>SummarizationAttributes</code> (<a>ProtectiveEquipmentSummarizationAttributes</a>) input parameter. The summary includes which persons were detected wearing the required personal protective equipment (<code>PersonsWithRequiredEquipment</code>), which persons were detected as not wearing the required PPE (<code>PersonsWithoutRequiredEquipment</code>), and the persons in which a determination could not be made (<code>PersonsIndeterminate</code>).</p> <p>To get a total for each category, use the size of the field array. For example, to find out how many people were detected as wearing the specified PPE, use the size of the <code>PersonsWithRequiredEquipment</code> array. If you want to find out more about a person, such as the location (<a>BoundingBox</a>) of the person on the image, use the person ID in each array element. Each person ID matches the ID field of a <a>ProtectiveEquipmentPerson</a> object returned in the <code>Persons</code> array by <code>DetectProtectiveEquipment</code>.</p>',
)

export type ProtectiveEquipmentSummary = typeof ProtectiveEquipmentSummarySchema.infer

export const DetectProtectiveEquipmentResponseSchema = type({
  'ProtectiveEquipmentModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version number of the PPE detection model used to detect PPE in the image.',
    ),
  ),
  'Persons?': type(ProtectiveEquipmentPersonsSchema).and(
    type('unknown').describe(
      'An array of persons detected in the image (including persons not wearing PPE).',
    ),
  ),
  'Summary?': type(ProtectiveEquipmentSummarySchema).and(
    type('unknown').describe(
      'Summary information for the types of PPE specified in the <code>SummarizationAttributes</code> input parameter.',
    ),
  ),
})

export type DetectProtectiveEquipmentResponse = typeof DetectProtectiveEquipmentResponseSchema.infer

export const ProtectiveEquipmentTypesSchema = type(ProtectiveEquipmentTypeSchema).array()

export type ProtectiveEquipmentTypes = typeof ProtectiveEquipmentTypesSchema.infer

export const ProtectiveEquipmentSummarizationAttributesSchema = type({
  MinConfidence: type(PercentSchema).and(
    type('unknown').describe(
      "<p>The minimum confidence level for which you want summary information. The confidence level applies to person detection, body part detection, equipment detection, and body part coverage. Amazon Rekognition doesn't return summary information with a confidence than this specified value. There isn't a default value.</p> <p>Specify a <code>MinConfidence</code> value that is between 50-100% as <code>DetectProtectiveEquipment</code> returns predictions only where the detection confidence is between 50% - 100%. If you specify a value that is less than 50%, the results are the same specifying a value of 50%.</p> <p> </p>",
    ),
  ),
  RequiredEquipmentTypes: type(ProtectiveEquipmentTypesSchema).and(
    type('unknown').describe(
      "An array of personal protective equipment types for which you want summary information. If a person is detected wearing a required requipment type, the person's ID is added to the <code>PersonsWithRequiredEquipment</code> array field returned in <a>ProtectiveEquipmentSummary</a> by <code>DetectProtectiveEquipment</code>. ",
    ),
  ),
}).describe(
  'Specifies summary attributes to return from a call to <a>DetectProtectiveEquipment</a>. You can specify which types of PPE to summarize. You can also specify a minimum confidence value for detections. Summary information is returned in the <code>Summary</code> (<a>ProtectiveEquipmentSummary</a>) field of the response from <code>DetectProtectiveEquipment</code>. The summary includes which persons in an image were detected wearing the requested types of person protective equipment (PPE), which persons were detected as not wearing PPE, and the persons in which a determination could not be made. For more information, see <a>ProtectiveEquipmentSummary</a>.',
)

export type ProtectiveEquipmentSummarizationAttributes =
  typeof ProtectiveEquipmentSummarizationAttributesSchema.infer

export const DetectProtectiveEquipmentRequestSchema = type({
  Image: type(ImageSchema).and(
    type('unknown').describe(
      'The image in which you want to detect PPE on detected persons. The image can be passed as image bytes or you can reference an image stored in an Amazon S3 bucket. ',
    ),
  ),
  'SummarizationAttributes?': type(ProtectiveEquipmentSummarizationAttributesSchema).and(
    type('unknown').describe('An array of PPE types that you want to summarize.'),
  ),
})

export type DetectProtectiveEquipmentRequest = typeof DetectProtectiveEquipmentRequestSchema.infer

export const TextTypesSchema = type("'LINE' | 'WORD'")

export type TextTypes = typeof TextTypesSchema.infer

export const TextDetectionSchema = type({
  'DetectedText?': type(StringSchema).and(
    type('unknown').describe('The word or line of text recognized by Amazon Rekognition. '),
  ),
  'Type?': type(TextTypesSchema).and(
    type('unknown').describe('The type of text that was detected.'),
  ),
  'Id?': type(UIntegerSchema).and(
    type('unknown').describe(
      'The identifier for the detected text. The identifier is only unique for a single call to <code>DetectText</code>. ',
    ),
  ),
  'ParentId?': type(UIntegerSchema).and(
    type('unknown').describe(
      'The Parent identifier for the detected text identified by the value of <code>ID</code>. If the type of detected text is <code>LINE</code>, the value of <code>ParentId</code> is <code>Null</code>. ',
    ),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence that Amazon Rekognition has in the accuracy of the detected text and the accuracy of the geometry points around the detected text.',
    ),
  ),
  'Geometry?': type(GeometrySchema).and(
    type('unknown').describe(
      'The location of the detected text on the image. Includes an axis aligned coarse bounding box surrounding the text and a finer grain polygon for more accurate spatial information.',
    ),
  ),
}).describe(
  '<p>Information about a word or line of text detected by <a>DetectText</a>.</p> <p>The <code>DetectedText</code> field contains the text that Amazon Rekognition detected in the image. </p> <p>Every word and line has an identifier (<code>Id</code>). Each word belongs to a line and has a parent identifier (<code>ParentId</code>) that identifies the line of text in which the word appears. The word <code>Id</code> is also an index for the word within a line of words. </p> <p>For more information, see Detecting text in the Amazon Rekognition Developer Guide.</p>',
)

export type TextDetection = typeof TextDetectionSchema.infer

export const TextDetectionListSchema = type(TextDetectionSchema).array()

export type TextDetectionList = typeof TextDetectionListSchema.infer

export const DetectTextResponseSchema = type({
  'TextDetections?': type(TextDetectionListSchema).and(
    type('unknown').describe('An array of text that was detected in the input image.'),
  ),
  'TextModelVersion?': type(StringSchema).and(
    type('unknown').describe('The model version used to detect text.'),
  ),
})

export type DetectTextResponse = typeof DetectTextResponseSchema.infer

export const BoundingBoxHeightSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(1)

export type BoundingBoxHeight = typeof BoundingBoxHeightSchema.infer

export const BoundingBoxWidthSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(1)

export type BoundingBoxWidth = typeof BoundingBoxWidthSchema.infer

export const DetectionFilterSchema = type({
  'MinConfidence?': type(PercentSchema).and(
    type('unknown').describe(
      'Sets the confidence of word detection. Words with detection confidence below this will be excluded from the result. Values should be between 0 and 100. The default MinConfidence is 80.',
    ),
  ),
  'MinBoundingBoxHeight?': type(BoundingBoxHeightSchema).and(
    type('unknown').describe(
      'Sets the minimum height of the word bounding box. Words with bounding box heights lesser than this value will be excluded from the result. Value is relative to the video frame height.',
    ),
  ),
  'MinBoundingBoxWidth?': type(BoundingBoxWidthSchema).and(
    type('unknown').describe(
      'Sets the minimum width of the word bounding box. Words with bounding boxes widths lesser than this value will be excluded from the result. Value is relative to the video frame width.',
    ),
  ),
}).describe(
  'A set of parameters that allow you to filter out certain results from your returned results.',
)

export type DetectionFilter = typeof DetectionFilterSchema.infer

export const DetectTextFiltersSchema = type({
  'WordFilter?': DetectionFilterSchema,
  'RegionsOfInterest?': type(RegionsOfInterestSchema).and(
    type('unknown').describe(
      ' A Filter focusing on a certain area of the image. Uses a <code>BoundingBox</code> object to set the region of the image.',
    ),
  ),
}).describe(
  'A set of optional parameters that you can use to set the criteria that the text must meet to be included in your response. <code>WordFilter</code> looks at a word’s height, width, and minimum confidence. <code>RegionOfInterest</code> lets you set a specific region of the image to look for text in. ',
)

export type DetectTextFilters = typeof DetectTextFiltersSchema.infer

export const DetectTextRequestSchema = type({
  Image: type(ImageSchema).and(
    type('unknown').describe(
      "<p>The input image as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Rekognition operations, you can't pass image bytes. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>",
    ),
  ),
  'Filters?': type(DetectTextFiltersSchema).and(
    type('unknown').describe(
      'Optional parameters that let you set the criteria that the text must meet to be included in your response.',
    ),
  ),
})

export type DetectTextRequest = typeof DetectTextRequestSchema.infer

export const DisassociatedFaceSchema = type({
  'FaceId?': type(FaceIdSchema).and(
    type('unknown').describe('Unique identifier assigned to the face.'),
  ),
}).describe('Provides face metadata for the faces that are disassociated from a specific UserID.')

export type DisassociatedFace = typeof DisassociatedFaceSchema.infer

export const DisassociatedFacesListSchema = type(type(DisassociatedFaceSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type DisassociatedFacesList = typeof DisassociatedFacesListSchema.infer

export const UnsuccessfulFaceDisassociationReasonSchema = type(
  "'FACE_NOT_FOUND' | 'ASSOCIATED_TO_A_DIFFERENT_USER'",
)

export type UnsuccessfulFaceDisassociationReason =
  typeof UnsuccessfulFaceDisassociationReasonSchema.infer

export const UnsuccessfulFaceDisassociationReasonsSchema = type(
  UnsuccessfulFaceDisassociationReasonSchema,
).array()

export type UnsuccessfulFaceDisassociationReasons =
  typeof UnsuccessfulFaceDisassociationReasonsSchema.infer

export const UnsuccessfulFaceDisassociationSchema = type({
  'FaceId?': type(FaceIdSchema).and(
    type('unknown').describe('A unique identifier assigned to the face. '),
  ),
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe('A provided ID for the UserID. Unique within the collection. '),
  ),
  'Reasons?': type(UnsuccessfulFaceDisassociationReasonsSchema).and(
    type('unknown').describe('The reason why the deletion was unsuccessful. '),
  ),
}).describe(
  'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully disassociated.',
)

export type UnsuccessfulFaceDisassociation = typeof UnsuccessfulFaceDisassociationSchema.infer

export const UnsuccessfulFaceDisassociationListSchema = type(
  type(UnsuccessfulFaceDisassociationSchema).array(),
).and(type('0 <= unknown[] <= 500'))

export type UnsuccessfulFaceDisassociationList =
  typeof UnsuccessfulFaceDisassociationListSchema.infer

export const DisassociateFacesResponseSchema = type({
  'DisassociatedFaces?': type(DisassociatedFacesListSchema).and(
    type('unknown').describe(
      'An array of DissociatedFace objects containing FaceIds that are successfully disassociated with the UserID is returned. Returned if the DisassociatedFaces action is successful.',
    ),
  ),
  'UnsuccessfulFaceDisassociations?': type(UnsuccessfulFaceDisassociationListSchema).and(
    type('unknown').describe(
      'An array of UnsuccessfulDisassociation objects containing FaceIds that are not successfully associated, along with the reasons for the failure to associate. Returned if the DisassociateFaces action is successful.',
    ),
  ),
  'UserStatus?': type(UserStatusSchema).and(
    type('unknown').describe(
      'The status of an update made to a User. Reflects if the User has been updated for every requested change.',
    ),
  ),
})

export type DisassociateFacesResponse = typeof DisassociateFacesResponseSchema.infer

export const DisassociateFacesRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('The ID of an existing collection containing the UserID.'),
  ),
  UserId: type(UserIdSchema).and(type('unknown').describe('ID for the existing UserID.')),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the request to <code>DisassociateFaces</code>. If you use the same token with multiple <code>DisassociateFaces</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
    ),
  ),
  FaceIds: type(UserFaceIdListSchema).and(
    type('unknown').describe('An array of face IDs to disassociate from the UserID. '),
  ),
})

export type DisassociateFacesRequest = typeof DisassociateFacesRequestSchema.infer

export const DistributeDatasetEntriesResponseSchema = type({})

export type DistributeDatasetEntriesResponse = typeof DistributeDatasetEntriesResponseSchema.infer

export const DistributeDatasetSchema = type({
  Arn: type(DatasetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset that you want to use. ',
    ),
  ),
}).describe(
  ' A training dataset or a test dataset used in a dataset distribution operation. For more information, see <a>DistributeDatasetEntries</a>. ',
)

export type DistributeDataset = typeof DistributeDatasetSchema.infer

export const DistributeDatasetMetadataListSchema = type(type(DistributeDatasetSchema).array()).and(
  type('unknown[] == 2'),
)

export type DistributeDatasetMetadataList = typeof DistributeDatasetMetadataListSchema.infer

export const DistributeDatasetEntriesRequestSchema = type({
  Datasets: type(DistributeDatasetMetadataListSchema).and(
    type('unknown').describe(
      'The ARNS for the training dataset and test dataset that you want to use. The datasets must belong to the same project. The test dataset must be empty. ',
    ),
  ),
})

export type DistributeDatasetEntriesRequest = typeof DistributeDatasetEntriesRequestSchema.infer

export const UrlSchema = type('string')

export type Url = typeof UrlSchema.infer

export const UrlsSchema = type(type(UrlSchema).array()).and(type('0 <= unknown[] <= 255'))

export type Urls = typeof UrlsSchema.infer

export const KnownGenderTypeSchema = type("'Male' | 'Female' | 'Nonbinary' | 'Unlisted'").describe(
  'A list of enum string of possible gender values that Celebrity returns.',
)

export type KnownGenderType = typeof KnownGenderTypeSchema.infer

export const KnownGenderSchema = type({
  'Type?': type(KnownGenderTypeSchema).and(
    type('unknown').describe('A string value of the KnownGender info about the Celebrity.'),
  ),
}).describe(
  'The known gender identity for the celebrity that matches the provided ID. The known gender identity can be Male, Female, Nonbinary, or Unlisted.',
)

export type KnownGender = typeof KnownGenderSchema.infer

export const GetCelebrityInfoResponseSchema = type({
  'Urls?': type(UrlsSchema).and(
    type('unknown').describe('An array of URLs pointing to additional celebrity information. '),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the celebrity.')),
  'KnownGender?': type(KnownGenderSchema).and(
    type('unknown').describe('Retrieves the known gender for the celebrity.'),
  ),
})

export type GetCelebrityInfoResponse = typeof GetCelebrityInfoResponseSchema.infer

export const RekognitionUniqueIdSchema = type('string').and(/[0-9A-Za-z]*/)

export type RekognitionUniqueId = typeof RekognitionUniqueIdSchema.infer

export const GetCelebrityInfoRequestSchema = type({
  Id: type(RekognitionUniqueIdSchema).and(
    type('unknown').describe(
      'The ID for the celebrity. You get the celebrity ID from a call to the <a>RecognizeCelebrities</a> operation, which recognizes celebrities in an image. ',
    ),
  ),
})

export type GetCelebrityInfoRequest = typeof GetCelebrityInfoRequestSchema.infer

export const VideoJobStatusSchema = type("'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'")

export type VideoJobStatus = typeof VideoJobStatusSchema.infer

export const VideoColorRangeSchema = type("'FULL' | 'LIMITED'")

export type VideoColorRange = typeof VideoColorRangeSchema.infer

export const VideoMetadataSchema = type({
  'Codec?': type(StringSchema).and(
    type('unknown').describe('Type of compression used in the analyzed video. '),
  ),
  'DurationMillis?': type(ULongSchema).and(
    type('unknown').describe('Length of the video in milliseconds.'),
  ),
  'Format?': type(StringSchema).and(
    type('unknown').describe(
      'Format of the analyzed video. Possible values are MP4, MOV and AVI. ',
    ),
  ),
  'FrameRate?': type(FloatSchema).and(
    type('unknown').describe('Number of frames per second in the video.'),
  ),
  'FrameHeight?': type(ULongSchema).and(
    type('unknown').describe('Vertical pixel dimension of the video.'),
  ),
  'FrameWidth?': type(ULongSchema).and(
    type('unknown').describe('Horizontal pixel dimension of the video.'),
  ),
  'ColorRange?': type(VideoColorRangeSchema).and(
    type('unknown').describe(
      ' A description of the range of luminance values in a video, either LIMITED (16 to 235) or FULL (0 to 255). ',
    ),
  ),
}).describe(
  'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
)

export type VideoMetadata = typeof VideoMetadataSchema.infer

export const PaginationTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type PaginationToken = typeof PaginationTokenSchema.infer

export const TimestampSchema = type('number.integer')

export type Timestamp = typeof TimestampSchema.infer

export const CelebrityDetailSchema = type({
  'Urls?': type(UrlsSchema).and(
    type('unknown').describe('An array of URLs pointing to additional celebrity information. '),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the celebrity.')),
  'Id?': type(RekognitionUniqueIdSchema).and(
    type('unknown').describe('The unique identifier for the celebrity. '),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence, in percentage, that Amazon Rekognition has that the recognized face is the celebrity. ',
    ),
  ),
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe('Bounding box around the body of a celebrity.'),
  ),
  'Face?': type(FaceDetailSchema).and(
    type('unknown').describe('Face details for the recognized celebrity.'),
  ),
  'KnownGender?': type(KnownGenderSchema).and(
    type('unknown').describe('Retrieves the known gender for the celebrity.'),
  ),
}).describe('Information about a recognized celebrity.')

export type CelebrityDetail = typeof CelebrityDetailSchema.infer

export const CelebrityRecognitionSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time, in milliseconds from the start of the video, that the celebrity was recognized. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the celebrity first appears.',
    ),
  ),
  'Celebrity?': type(CelebrityDetailSchema).and(
    type('unknown').describe('Information about a recognized celebrity.'),
  ),
}).describe(
  'Information about a detected celebrity and the time the celebrity was detected in a stored video. For more information, see GetCelebrityRecognition in the Amazon Rekognition Developer Guide.',
)

export type CelebrityRecognition = typeof CelebrityRecognitionSchema.infer

export const CelebrityRecognitionsSchema = type(CelebrityRecognitionSchema).array()

export type CelebrityRecognitions = typeof CelebrityRecognitionsSchema.infer

export const JobIdSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type JobId = typeof JobIdSchema.infer

export const VideoSchema = type({
  'S3Object?': type(S3ObjectSchema).and(
    type('unknown').describe('The Amazon S3 bucket name and file name for the video.'),
  ),
}).describe(
  'Video file stored in an Amazon S3 bucket. Amazon Rekognition video start operations such as <a>StartLabelDetection</a> use <code>Video</code> to specify a video for analysis. The supported file formats are .mp4, .mov and .avi.',
)

export type Video = typeof VideoSchema.infer

export const JobTagSchema = type('string')
  .and(/[a-zA-Z0-9_.\-:+=\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type JobTag = typeof JobTagSchema.infer

export const GetCelebrityRecognitionResponseSchema = type({
  'JobStatus?': type(VideoJobStatusSchema).and(
    type('unknown').describe('The current status of the celebrity recognition job.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
    ),
  ),
  'VideoMetadata?': type(VideoMetadataSchema).and(
    type('unknown').describe(
      'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of celebrities.',
    ),
  ),
  'Celebrities?': type(CelebrityRecognitionsSchema).and(
    type('unknown').describe('Array of celebrities recognized in the video.'),
  ),
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the celebrity recognition operation for which you want to obtain results. The job identifer is returned by an initial call to StartCelebrityRecognition.',
    ),
  ),
  'Video?': VideoSchema,
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      'A job identifier specified in the call to StartCelebrityRecognition and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
    ),
  ),
})

export type GetCelebrityRecognitionResponse = typeof GetCelebrityRecognitionResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1')

export type MaxResults = typeof MaxResultsSchema.infer

export const CelebrityRecognitionSortBySchema = type("'ID' | 'TIMESTAMP'")

export type CelebrityRecognitionSortBy = typeof CelebrityRecognitionSortBySchema.infer

export const GetCelebrityRecognitionRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the required celebrity recognition analysis. You can get the job identifer from a call to <code>StartCelebrityRecognition</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more recognized celebrities to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of celebrities. ',
    ),
  ),
  'SortBy?': type(CelebrityRecognitionSortBySchema).and(
    type('unknown').describe(
      'Sort to use for celebrities returned in <code>Celebrities</code> field. Specify <code>ID</code> to sort by the celebrity identifier, specify <code>TIMESTAMP</code> to sort by the time the celebrity was recognized.',
    ),
  ),
})

export type GetCelebrityRecognitionRequest = typeof GetCelebrityRecognitionRequestSchema.infer

export const ContentModerationDetectionSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time, in milliseconds from the beginning of the video, that the content moderation label was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the moderated content first appears.',
    ),
  ),
  'ModerationLabel?': type(ModerationLabelSchema).and(
    type('unknown').describe('The content moderation label detected by in the stored video.'),
  ),
  'StartTimestampMillis?': type(ULongSchema).and(
    type('unknown').describe(
      'The time in milliseconds defining the start of the timeline segment containing a continuously detected moderation label.',
    ),
  ),
  'EndTimestampMillis?': type(ULongSchema).and(
    type('unknown').describe(
      ' The time in milliseconds defining the end of the timeline segment containing a continuously detected moderation label. ',
    ),
  ),
  'DurationMillis?': type(ULongSchema).and(
    type('unknown').describe(
      ' The time duration of a segment in milliseconds, I.e. time elapsed from StartTimestampMillis to EndTimestampMillis. ',
    ),
  ),
}).describe(
  'Information about an inappropriate, unwanted, or offensive content label detection in a stored video.',
)

export type ContentModerationDetection = typeof ContentModerationDetectionSchema.infer

export const ContentModerationDetectionsSchema = type(ContentModerationDetectionSchema).array()

export type ContentModerationDetections = typeof ContentModerationDetectionsSchema.infer

export const ContentModerationSortBySchema = type("'NAME' | 'TIMESTAMP'")

export type ContentModerationSortBy = typeof ContentModerationSortBySchema.infer

export const ContentModerationAggregateBySchema = type("'TIMESTAMPS' | 'SEGMENTS'")

export type ContentModerationAggregateBy = typeof ContentModerationAggregateBySchema.infer

export const GetContentModerationRequestMetadataSchema = type({
  'SortBy?': type(ContentModerationSortBySchema).and(
    type('unknown').describe('The sorting method chosen for a GetContentModeration request.'),
  ),
  'AggregateBy?': type(ContentModerationAggregateBySchema).and(
    type('unknown').describe('The aggregation method chosen for a GetContentModeration request.'),
  ),
}).describe(
  'Contains metadata about a content moderation request, including the SortBy and AggregateBy options.',
)

export type GetContentModerationRequestMetadata =
  typeof GetContentModerationRequestMetadataSchema.infer

export const GetContentModerationResponseSchema = type({
  'JobStatus?': type(VideoJobStatusSchema).and(
    type('unknown').describe('The current status of the content moderation analysis job.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
    ),
  ),
  'VideoMetadata?': type(VideoMetadataSchema).and(
    type('unknown').describe(
      'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from <code>GetContentModeration</code>. ',
    ),
  ),
  'ModerationLabels?': type(ContentModerationDetectionsSchema).and(
    type('unknown').describe(
      'The detected inappropriate, unwanted, or offensive content moderation labels and the time(s) they were detected.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of content moderation labels. ',
    ),
  ),
  'ModerationModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the moderation detection model that was used to detect inappropriate, unwanted, or offensive content.',
    ),
  ),
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the content moderation operation for which you want to obtain results. The job identifer is returned by an initial call to StartContentModeration.',
    ),
  ),
  'Video?': VideoSchema,
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      'A job identifier specified in the call to StartContentModeration and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
    ),
  ),
  'GetRequestMetadata?': type(GetContentModerationRequestMetadataSchema).and(
    type('unknown').describe(
      'Information about the paramters used when getting a response. Includes information on aggregation and sorting methods.',
    ),
  ),
})

export type GetContentModerationResponse = typeof GetContentModerationResponseSchema.infer

export const GetContentModerationRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier for the inappropriate, unwanted, or offensive content moderation job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetContentModeration</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Rekognition returns a pagination token in the response. You can use this pagination token to retrieve the next set of content moderation labels.',
    ),
  ),
  'SortBy?': type(ContentModerationSortBySchema).and(
    type('unknown').describe(
      'Sort to use for elements in the <code>ModerationLabelDetections</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time labels are detected. Use <code>NAME</code> to alphabetically group elements for a label together. Within each label group, the array element are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
    ),
  ),
  'AggregateBy?': type(ContentModerationAggregateBySchema).and(
    type('unknown').describe(
      'Defines how to aggregate results of the StartContentModeration request. Default aggregation option is TIMESTAMPS. SEGMENTS mode aggregates moderation labels over time.',
    ),
  ),
})

export type GetContentModerationRequest = typeof GetContentModerationRequestSchema.infer

export const FaceDetectionSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time, in milliseconds from the start of the video, that the face was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the face first appears.',
    ),
  ),
  'Face?': type(FaceDetailSchema).and(
    type('unknown').describe('The face properties for the detected face.'),
  ),
}).describe(
  'Information about a face detected in a video analysis request and the time the face was detected in the video. ',
)

export type FaceDetection = typeof FaceDetectionSchema.infer

export const FaceDetectionsSchema = type(FaceDetectionSchema).array()

export type FaceDetections = typeof FaceDetectionsSchema.infer

export const GetFaceDetectionResponseSchema = type({
  'JobStatus?': type(VideoJobStatusSchema).and(
    type('unknown').describe('The current status of the face detection job.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
    ),
  ),
  'VideoMetadata?': type(VideoMetadataSchema).and(
    type('unknown').describe(
      'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of faces. ',
    ),
  ),
  'Faces?': type(FaceDetectionsSchema).and(
    type('unknown').describe(
      "An array of faces detected in the video. Each element contains a detected face's details and the time, in milliseconds from the start of the video, the face was detected. ",
    ),
  ),
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the face detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartFaceDetection.',
    ),
  ),
  'Video?': VideoSchema,
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      'A job identifier specified in the call to StartFaceDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
    ),
  ),
})

export type GetFaceDetectionResponse = typeof GetFaceDetectionResponseSchema.infer

export const GetFaceDetectionRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'Unique identifier for the face detection job. The <code>JobId</code> is returned from <code>StartFaceDetection</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there are more faces to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of faces.',
    ),
  ),
})

export type GetFaceDetectionRequest = typeof GetFaceDetectionRequestSchema.infer

export const LivenessSessionStatusSchema = type(
  "'CREATED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'EXPIRED'",
)

export type LivenessSessionStatus = typeof LivenessSessionStatusSchema.infer

export const LivenessImageBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'))

export type LivenessImageBlob = typeof LivenessImageBlobSchema.infer

export const AuditImageSchema = type({
  'Bytes?': type(LivenessImageBlobSchema).and(
    type('unknown').describe(
      'The Base64-encoded bytes representing an image selected from the Face Liveness video and returned for audit purposes.',
    ),
  ),
  'S3Object?': S3ObjectSchema,
  'BoundingBox?': BoundingBoxSchema,
}).describe(
  'An image that is picked from the Face Liveness video and returned for audit trail purposes, returned as Base64-encoded bytes.',
)

export type AuditImage = typeof AuditImageSchema.infer

export const AuditImagesSchema = type(AuditImageSchema).array()

export type AuditImages = typeof AuditImagesSchema.infer

export const GetFaceLivenessSessionResultsResponseSchema = type({
  SessionId: type(LivenessSessionIdSchema).and(
    type('unknown').describe('The sessionId for which this request was called.'),
  ),
  Status: type(LivenessSessionStatusSchema).and(
    type('unknown').describe(
      'Represents a status corresponding to the state of the session. Possible statuses are: CREATED, IN_PROGRESS, SUCCEEDED, FAILED, EXPIRED.',
    ),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'Probabalistic confidence score for if the person in the given video was live, represented as a float value between 0 to 100.',
    ),
  ),
  'ReferenceImage?': type(AuditImageSchema).and(
    type('unknown').describe(
      "A high-quality image from the Face Liveness video that can be used for face comparison or search. It includes a bounding box of the face and the Base64-encoded bytes that return an image. If the CreateFaceLivenessSession request included an OutputConfig argument, the image will be uploaded to an S3Object specified in the output configuration. In case the reference image is not returned, it's recommended to retry the Liveness check.",
    ),
  ),
  'AuditImages?': type(AuditImagesSchema).and(
    type('unknown').describe(
      'A set of images from the Face Liveness video that can be used for audit purposes. It includes a bounding box of the face and the Base64-encoded bytes that return an image. If the CreateFaceLivenessSession request included an OutputConfig argument, the image will be uploaded to an S3Object specified in the output configuration. If no Amazon S3 bucket is defined, raw bytes are sent instead.',
    ),
  ),
})

export type GetFaceLivenessSessionResultsResponse =
  typeof GetFaceLivenessSessionResultsResponseSchema.infer

export const GetFaceLivenessSessionResultsRequestSchema = type({
  SessionId: type(LivenessSessionIdSchema).and(
    type('unknown').describe(
      'A unique 128-bit UUID. This is used to uniquely identify the session and also acts as an idempotency token for all operations associated with the session.',
    ),
  ),
})

export type GetFaceLivenessSessionResultsRequest =
  typeof GetFaceLivenessSessionResultsRequestSchema.infer

export const SessionNotFoundExceptionSchema = type('unknown')

export type SessionNotFoundException = typeof SessionNotFoundExceptionSchema.infer

export const PersonIndexSchema = type('number.integer')

export type PersonIndex = typeof PersonIndexSchema.infer

export const PersonDetailSchema = type({
  'Index?': type(PersonIndexSchema).and(
    type('unknown').describe(
      'Identifier for the person detected person within a video. Use to keep track of the person throughout the video. The identifier is not stored by Amazon Rekognition.',
    ),
  ),
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe('Bounding box around the detected person.'),
  ),
  'Face?': type(FaceDetailSchema).and(
    type('unknown').describe('Face details for the detected person.'),
  ),
}).describe('Details about a person detected in a video analysis request.')

export type PersonDetail = typeof PersonDetailSchema.infer

export const ImageIdSchema = type('string').and(
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/,
)

export type ImageId = typeof ImageIdSchema.infer

export const ExternalImageIdSchema = type('string')
  .and(/[a-zA-Z0-9_.\-:]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ExternalImageId = typeof ExternalImageIdSchema.infer

export const IndexFacesModelVersionSchema = type('string').and(/[0-9\.]+/)

export type IndexFacesModelVersion = typeof IndexFacesModelVersionSchema.infer

export const FaceSchema = type({
  'FaceId?': type(FaceIdSchema).and(
    type('unknown').describe('Unique identifier that Amazon Rekognition assigns to the face.'),
  ),
  'BoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe('Bounding box of the face.'),
  ),
  'ImageId?': type(ImageIdSchema).and(
    type('unknown').describe(
      'Unique identifier that Amazon Rekognition assigns to the input image.',
    ),
  ),
  'ExternalImageId?': type(ExternalImageIdSchema).and(
    type('unknown').describe('Identifier that you assign to all the faces in the input image.'),
  ),
  'Confidence?': type(PercentSchema).and(
    type('unknown').describe(
      'Confidence level that the bounding box contains a face (and not a different object such as a tree).',
    ),
  ),
  'IndexFacesModelVersion?': type(IndexFacesModelVersionSchema).and(
    type('unknown').describe(
      ' The version of the face detect and storage model that was used when indexing the face vector. ',
    ),
  ),
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe('Unique identifier assigned to the user.'),
  ),
}).describe(
  'Describes the face properties such as the bounding box, face ID, image ID of the input image, and external image ID that you assigned. ',
)

export type Face = typeof FaceSchema.infer

export const FaceMatchSchema = type({
  'Similarity?': type(PercentSchema).and(
    type('unknown').describe('Confidence in the match of this face with the input face.'),
  ),
  'Face?': type(FaceSchema).and(
    type('unknown').describe(
      'Describes the face properties such as the bounding box, face ID, image ID of the source image, and external image ID that you assigned.',
    ),
  ),
}).describe(
  'Provides face metadata. In addition, it also provides the confidence in the match of this face with the input face.',
)

export type FaceMatch = typeof FaceMatchSchema.infer

export const FaceMatchListSchema = type(FaceMatchSchema).array()

export type FaceMatchList = typeof FaceMatchListSchema.infer

export const PersonMatchSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time, in milliseconds from the beginning of the video, that the person was matched in the video.',
    ),
  ),
  'Person?': type(PersonDetailSchema).and(
    type('unknown').describe('Information about the matched person.'),
  ),
  'FaceMatches?': type(FaceMatchListSchema).and(
    type('unknown').describe(
      'Information about the faces in the input collection that match the face of a person in the video.',
    ),
  ),
}).describe(
  'Information about a person whose face matches a face(s) in an Amazon Rekognition collection. Includes information about the faces in the Amazon Rekognition collection (<a>FaceMatch</a>), information about the person (<a>PersonDetail</a>), and the time stamp for when the person was detected in a video. An array of <code>PersonMatch</code> objects is returned by <a>GetFaceSearch</a>. ',
)

export type PersonMatch = typeof PersonMatchSchema.infer

export const PersonMatchesSchema = type(PersonMatchSchema).array()

export type PersonMatches = typeof PersonMatchesSchema.infer

export const GetFaceSearchResponseSchema = type({
  'JobStatus?': type(VideoJobStatusSchema).and(
    type('unknown').describe('The current status of the face search job.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of search results. ',
    ),
  ),
  'VideoMetadata?': type(VideoMetadataSchema).and(
    type('unknown').describe(
      'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation. ',
    ),
  ),
  'Persons?': type(PersonMatchesSchema).and(
    type('unknown').describe(
      'An array of persons, <a>PersonMatch</a>, in the video whose face(s) match the face(s) in an Amazon Rekognition collection. It also includes time information for when persons are matched in the video. You specify the input collection in an initial call to <code>StartFaceSearch</code>. Each <code>Persons</code> element includes a time the person was matched, face match details (<code>FaceMatches</code>) for matching faces in the collection, and person information (<code>Person</code>) for the matched person. ',
    ),
  ),
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the face search operation for which you want to obtain results. The job identifer is returned by an initial call to StartFaceSearch.',
    ),
  ),
  'Video?': VideoSchema,
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      'A job identifier specified in the call to StartFaceSearch and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
    ),
  ),
})

export type GetFaceSearchResponse = typeof GetFaceSearchResponseSchema.infer

export const FaceSearchSortBySchema = type("'INDEX' | 'TIMESTAMP'")

export type FaceSearchSortBy = typeof FaceSearchSortBySchema.infer

export const GetFaceSearchRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The job identifer for the search request. You get the job identifier from an initial call to <code>StartFaceSearch</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more search results to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of search results. ',
    ),
  ),
  'SortBy?': type(FaceSearchSortBySchema).and(
    type('unknown').describe(
      'Sort to use for grouping faces in the response. Use <code>TIMESTAMP</code> to group faces by the time that they are recognized. Use <code>INDEX</code> to sort by recognized faces. ',
    ),
  ),
})

export type GetFaceSearchRequest = typeof GetFaceSearchRequestSchema.infer

export const LabelDetectionSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time, in milliseconds from the start of the video, that the label was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the label first appears.',
    ),
  ),
  'Label?': type(LabelSchema).and(type('unknown').describe('Details about the detected label.')),
  'StartTimestampMillis?': type(ULongSchema).and(
    type('unknown').describe(
      'The time in milliseconds defining the start of the timeline segment containing a continuously detected label.',
    ),
  ),
  'EndTimestampMillis?': type(ULongSchema).and(
    type('unknown').describe(
      'The time in milliseconds defining the end of the timeline segment containing a continuously detected label.',
    ),
  ),
  'DurationMillis?': type(ULongSchema).and(
    type('unknown').describe(
      'The time duration of a segment in milliseconds, I.e. time elapsed from StartTimestampMillis to EndTimestampMillis.',
    ),
  ),
}).describe(
  'Information about a label detected in a video analysis request and the time the label was detected in the video. ',
)

export type LabelDetection = typeof LabelDetectionSchema.infer

export const LabelDetectionsSchema = type(LabelDetectionSchema).array()

export type LabelDetections = typeof LabelDetectionsSchema.infer

export const LabelDetectionSortBySchema = type("'NAME' | 'TIMESTAMP'")

export type LabelDetectionSortBy = typeof LabelDetectionSortBySchema.infer

export const LabelDetectionAggregateBySchema = type("'TIMESTAMPS' | 'SEGMENTS'")

export type LabelDetectionAggregateBy = typeof LabelDetectionAggregateBySchema.infer

export const GetLabelDetectionRequestMetadataSchema = type({
  'SortBy?': type(LabelDetectionSortBySchema).and(
    type('unknown').describe('The sorting method chosen for a GetLabelDetection request.'),
  ),
  'AggregateBy?': type(LabelDetectionAggregateBySchema).and(
    type('unknown').describe('The aggregation method chosen for a GetLabelDetection request.'),
  ),
}).describe(
  'Contains metadata about a label detection request, including the SortBy and AggregateBy options.',
)

export type GetLabelDetectionRequestMetadata = typeof GetLabelDetectionRequestMetadataSchema.infer

export const GetLabelDetectionResponseSchema = type({
  'JobStatus?': type(VideoJobStatusSchema).and(
    type('unknown').describe('The current status of the label detection job.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
    ),
  ),
  'VideoMetadata?': type(VideoMetadataSchema).and(
    type('unknown').describe(
      'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of labels.',
    ),
  ),
  'Labels?': type(LabelDetectionsSchema).and(
    type('unknown').describe(
      'An array of labels detected in the video. Each element contains the detected label and the time, in milliseconds from the start of the video, that the label was detected. ',
    ),
  ),
  'LabelModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the label detection model that was used to detect labels.',
    ),
  ),
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the label detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartLabelDetection.',
    ),
  ),
  'Video?': VideoSchema,
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      'A job identifier specified in the call to StartLabelDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
    ),
  ),
  'GetRequestMetadata?': type(GetLabelDetectionRequestMetadataSchema).and(
    type('unknown').describe(
      'Information about the paramters used when getting a response. Includes information on aggregation and sorting methods.',
    ),
  ),
})

export type GetLabelDetectionResponse = typeof GetLabelDetectionResponseSchema.infer

export const GetLabelDetectionRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the label detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartlabelDetection</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of labels. ',
    ),
  ),
  'SortBy?': type(LabelDetectionSortBySchema).and(
    type('unknown').describe(
      'Sort to use for elements in the <code>Labels</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time labels are detected. Use <code>NAME</code> to alphabetically group elements for a label together. Within each label group, the array element are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
    ),
  ),
  'AggregateBy?': type(LabelDetectionAggregateBySchema).and(
    type('unknown').describe(
      'Defines how to aggregate the returned results. Results can be aggregated by timestamps or segments.',
    ),
  ),
})

export type GetLabelDetectionRequest = typeof GetLabelDetectionRequestSchema.infer

export const PersonDetectionSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time, in milliseconds from the start of the video, that the person's path was tracked. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the person's path first appears.",
    ),
  ),
  'Person?': type(PersonDetailSchema).and(
    type('unknown').describe('Details about a person whose path was tracked in a video.'),
  ),
}).describe(
  "<p>Details and path tracking information for a single time a person's path is tracked in a video. Amazon Rekognition operations that track people's paths return an array of <code>PersonDetection</code> objects with elements for each time a person's path is tracked in a video. </p> <p>For more information, see GetPersonTracking in the Amazon Rekognition Developer Guide. </p>",
)

export type PersonDetection = typeof PersonDetectionSchema.infer

export const PersonDetectionsSchema = type(PersonDetectionSchema).array()

export type PersonDetections = typeof PersonDetectionsSchema.infer

export const GetPersonTrackingResponseSchema = type({
  'JobStatus?': type(VideoJobStatusSchema).and(
    type('unknown').describe('The current status of the person tracking job.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
    ),
  ),
  'VideoMetadata?': type(VideoMetadataSchema).and(
    type('unknown').describe(
      'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of persons. ',
    ),
  ),
  'Persons?': type(PersonDetectionsSchema).and(
    type('unknown').describe(
      "An array of the persons detected in the video and the time(s) their path was tracked throughout the video. An array element will exist for each time a person's path is tracked. ",
    ),
  ),
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the person tracking operation for which you want to obtain results. The job identifer is returned by an initial call to StartPersonTracking.',
    ),
  ),
  'Video?': VideoSchema,
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      'A job identifier specified in the call to StartCelebrityRecognition and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
    ),
  ),
})

export type GetPersonTrackingResponse = typeof GetPersonTrackingResponseSchema.infer

export const PersonTrackingSortBySchema = type("'INDEX' | 'TIMESTAMP'")

export type PersonTrackingSortBy = typeof PersonTrackingSortBySchema.infer

export const GetPersonTrackingRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier for a job that tracks persons in a video. You get the <code>JobId</code> from a call to <code>StartPersonTracking</code>. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there are more persons to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of persons. ',
    ),
  ),
  'SortBy?': type(PersonTrackingSortBySchema).and(
    type('unknown').describe(
      'Sort to use for elements in the <code>Persons</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time persons are detected. Use <code>INDEX</code> to sort by the tracked persons. If you sort by <code>INDEX</code>, the array elements for each person are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
    ),
  ),
})

export type GetPersonTrackingRequest = typeof GetPersonTrackingRequestSchema.infer

export const VideoMetadataListSchema = type(VideoMetadataSchema).array()

export type VideoMetadataList = typeof VideoMetadataListSchema.infer

export const AudioMetadataSchema = type({
  'Codec?': type(StringSchema).and(
    type('unknown').describe('The audio codec used to encode or decode the audio stream. '),
  ),
  'DurationMillis?': type(ULongSchema).and(
    type('unknown').describe('The duration of the audio stream in milliseconds.'),
  ),
  'SampleRate?': type(ULongSchema).and(
    type('unknown').describe('The sample rate for the audio stream.'),
  ),
  'NumberOfChannels?': type(ULongSchema).and(
    type('unknown').describe('The number of audio channels in the segment.'),
  ),
}).describe(
  'Metadata information about an audio stream. An array of <code>AudioMetadata</code> objects for the audio streams found in a stored video is returned by <a>GetSegmentDetection</a>. ',
)

export type AudioMetadata = typeof AudioMetadataSchema.infer

export const AudioMetadataListSchema = type(AudioMetadataSchema).array()

export type AudioMetadataList = typeof AudioMetadataListSchema.infer

export const SegmentTypeSchema = type("'TECHNICAL_CUE' | 'SHOT'")

export type SegmentType = typeof SegmentTypeSchema.infer

export const TimecodeSchema = type('string')

export type Timecode = typeof TimecodeSchema.infer

export const TechnicalCueTypeSchema = type(
  "'ColorBars' | 'EndCredits' | 'BlackFrames' | 'OpeningCredits' | 'StudioLogo' | 'Slate' | 'Content'",
)

export type TechnicalCueType = typeof TechnicalCueTypeSchema.infer

export const SegmentConfidenceSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(50)
  .atMost(100)

export type SegmentConfidence = typeof SegmentConfidenceSchema.infer

export const TechnicalCueSegmentSchema = type({
  'Type?': type(TechnicalCueTypeSchema).and(
    type('unknown').describe('The type of the technical cue.'),
  ),
  'Confidence?': type(SegmentConfidenceSchema).and(
    type('unknown').describe(
      'The confidence that Amazon Rekognition Video has in the accuracy of the detected segment.',
    ),
  ),
}).describe(
  'Information about a technical cue segment. For more information, see <a>SegmentDetection</a>.',
)

export type TechnicalCueSegment = typeof TechnicalCueSegmentSchema.infer

export const ShotSegmentSchema = type({
  'Index?': type(ULongSchema).and(
    type('unknown').describe('An Identifier for a shot detection segment detected in a video. '),
  ),
  'Confidence?': type(SegmentConfidenceSchema).and(
    type('unknown').describe(
      'The confidence that Amazon Rekognition Video has in the accuracy of the detected segment.',
    ),
  ),
}).describe(
  'Information about a shot detection segment detected in a video. For more information, see <a>SegmentDetection</a>.',
)

export type ShotSegment = typeof ShotSegmentSchema.infer

export const SegmentDetectionSchema = type({
  'Type?': type(SegmentTypeSchema).and(
    type('unknown').describe(
      'The type of the segment. Valid values are <code>TECHNICAL_CUE</code> and <code>SHOT</code>.',
    ),
  ),
  'StartTimestampMillis?': type(TimestampSchema).and(
    type('unknown').describe(
      'The start time of the detected segment in milliseconds from the start of the video. This value is rounded down. For example, if the actual timestamp is 100.6667 milliseconds, Amazon Rekognition Video returns a value of 100 millis.',
    ),
  ),
  'EndTimestampMillis?': type(TimestampSchema).and(
    type('unknown').describe(
      'The end time of the detected segment, in milliseconds, from the start of the video. This value is rounded down.',
    ),
  ),
  'DurationMillis?': type(ULongSchema).and(
    type('unknown').describe('The duration of the detected segment in milliseconds. '),
  ),
  'StartTimecodeSMPTE?': type(TimecodeSchema).and(
    type('unknown').describe(
      'The frame-accurate SMPTE timecode, from the start of a video, for the start of a detected segment. <code>StartTimecode</code> is in <i>HH:MM:SS:fr</i> format (and <i>;fr</i> for drop frame-rates). ',
    ),
  ),
  'EndTimecodeSMPTE?': type(TimecodeSchema).and(
    type('unknown').describe(
      'The frame-accurate SMPTE timecode, from the start of a video, for the end of a detected segment. <code>EndTimecode</code> is in <i>HH:MM:SS:fr</i> format (and <i>;fr</i> for drop frame-rates).',
    ),
  ),
  'DurationSMPTE?': type(TimecodeSchema).and(
    type('unknown').describe(
      'The duration of the timecode for the detected segment in SMPTE format.',
    ),
  ),
  'TechnicalCueSegment?': type(TechnicalCueSegmentSchema).and(
    type('unknown').describe(
      'If the segment is a technical cue, contains information about the technical cue.',
    ),
  ),
  'ShotSegment?': type(ShotSegmentSchema).and(
    type('unknown').describe(
      'If the segment is a shot detection, contains information about the shot detection.',
    ),
  ),
  'StartFrameNumber?': type(ULongSchema).and(
    type('unknown').describe(
      ' The frame number of the start of a video segment, using a frame index that starts with 0. ',
    ),
  ),
  'EndFrameNumber?': type(ULongSchema).and(
    type('unknown').describe(
      ' The frame number at the end of a video segment, using a frame index that starts with 0. ',
    ),
  ),
  'DurationFrames?': type(ULongSchema).and(
    type('unknown').describe(' The duration of a video segment, expressed in frames. '),
  ),
}).describe(
  'A technical cue or shot detection segment detected in a video. An array of <code>SegmentDetection</code> objects containing all segments detected in a stored video is returned by <a>GetSegmentDetection</a>. ',
)

export type SegmentDetection = typeof SegmentDetectionSchema.infer

export const SegmentDetectionsSchema = type(SegmentDetectionSchema).array()

export type SegmentDetections = typeof SegmentDetectionsSchema.infer

export const SegmentTypeInfoSchema = type({
  'Type?': type(SegmentTypeSchema).and(
    type('unknown').describe('The type of a segment (technical cue or shot detection).'),
  ),
  'ModelVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the model used to detect segments.'),
  ),
}).describe(
  'Information about the type of a segment requested in a call to <a>StartSegmentDetection</a>. An array of <code>SegmentTypeInfo</code> objects is returned by the response from <a>GetSegmentDetection</a>.',
)

export type SegmentTypeInfo = typeof SegmentTypeInfoSchema.infer

export const SegmentTypesInfoSchema = type(SegmentTypeInfoSchema).array()

export type SegmentTypesInfo = typeof SegmentTypesInfoSchema.infer

export const GetSegmentDetectionResponseSchema = type({
  'JobStatus?': type(VideoJobStatusSchema).and(
    type('unknown').describe('Current status of the segment detection job.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
    ),
  ),
  'VideoMetadata?': type(VideoMetadataListSchema).and(
    type('unknown').describe(
      'Currently, Amazon Rekognition Video returns a single object in the <code>VideoMetadata</code> array. The object contains information about the video stream in the input file that Amazon Rekognition Video chose to analyze. The <code>VideoMetadata</code> object includes the video codec, video format and other information. Video metadata is returned in each page of information returned by <code>GetSegmentDetection</code>.',
    ),
  ),
  'AudioMetadata?': type(AudioMetadataListSchema).and(
    type('unknown').describe(
      'An array of objects. There can be multiple audio streams. Each <code>AudioMetadata</code> object contains metadata for a single audio stream. Audio information in an <code>AudioMetadata</code> objects includes the audio codec, the number of audio channels, the duration of the audio stream, and the sample rate. Audio metadata is returned in each page of information returned by <code>GetSegmentDetection</code>.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of text.',
    ),
  ),
  'Segments?': type(SegmentDetectionsSchema).and(
    type('unknown').describe(
      'An array of segments detected in a video. The array is sorted by the segment types (TECHNICAL_CUE or SHOT) specified in the <code>SegmentTypes</code> input parameter of <code>StartSegmentDetection</code>. Within each segment type the array is sorted by timestamp values.',
    ),
  ),
  'SelectedSegmentTypes?': type(SegmentTypesInfoSchema).and(
    type('unknown').describe(
      'An array containing the segment types requested in the call to <code>StartSegmentDetection</code>. ',
    ),
  ),
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the segment detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartSegmentDetection.',
    ),
  ),
  'Video?': VideoSchema,
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      'A job identifier specified in the call to StartSegmentDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
    ),
  ),
})

export type GetSegmentDetectionResponse = typeof GetSegmentDetectionResponseSchema.infer

export const GetSegmentDetectionRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartSegmentDetection</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Maximum number of results to return per paginated call. The largest value you can specify is 1000.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of text.',
    ),
  ),
})

export type GetSegmentDetectionRequest = typeof GetSegmentDetectionRequestSchema.infer

export const TextDetectionResultSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time, in milliseconds from the start of the video, that the text was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the text first appears.',
    ),
  ),
  'TextDetection?': type(TextDetectionSchema).and(
    type('unknown').describe('Details about text detected in a video.'),
  ),
}).describe(
  'Information about text detected in a video. Incudes the detected text, the time in milliseconds from the start of the video that the text was detected, and where it was detected on the screen.',
)

export type TextDetectionResult = typeof TextDetectionResultSchema.infer

export const TextDetectionResultsSchema = type(TextDetectionResultSchema).array()

export type TextDetectionResults = typeof TextDetectionResultsSchema.infer

export const GetTextDetectionResponseSchema = type({
  'JobStatus?': type(VideoJobStatusSchema).and(
    type('unknown').describe('Current status of the text detection job.'),
  ),
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe(
      'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
    ),
  ),
  'VideoMetadata?': VideoMetadataSchema,
  'TextDetections?': type(TextDetectionResultsSchema).and(
    type('unknown').describe(
      'An array of text detected in the video. Each element contains the detected text, the time in milliseconds from the start of the video that the text was detected, and where it was detected on the screen.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of text.',
    ),
  ),
  'TextModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the text detection model that was used to detect text.',
    ),
  ),
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the text detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartTextDetection.',
    ),
  ),
  'Video?': VideoSchema,
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      'A job identifier specified in the call to StartTextDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
    ),
  ),
})

export type GetTextDetectionResponse = typeof GetTextDetectionResponseSchema.infer

export const GetTextDetectionRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartTextDetection</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Maximum number of results to return per paginated call. The largest value you can specify is 1000.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of text.',
    ),
  ),
})

export type GetTextDetectionRequest = typeof GetTextDetectionRequestSchema.infer

export const FaceRecordSchema = type({
  'Face?': type(FaceSchema).and(
    type('unknown').describe(
      'Describes the face properties such as the bounding box, face ID, image ID of the input image, and external image ID that you assigned. ',
    ),
  ),
  'FaceDetail?': type(FaceDetailSchema).and(
    type('unknown').describe(
      'Structure containing attributes of the face that the algorithm detected.',
    ),
  ),
}).describe(
  "Object containing both the face metadata (stored in the backend database), and facial attributes that are detected but aren't stored in the database.",
)

export type FaceRecord = typeof FaceRecordSchema.infer

export const FaceRecordListSchema = type(FaceRecordSchema).array()

export type FaceRecordList = typeof FaceRecordListSchema.infer

export const ReasonSchema = type(
  "'EXCEEDS_MAX_FACES' | 'EXTREME_POSE' | 'LOW_BRIGHTNESS' | 'LOW_SHARPNESS' | 'LOW_CONFIDENCE' | 'SMALL_BOUNDING_BOX' | 'LOW_FACE_QUALITY'",
)

export type Reason = typeof ReasonSchema.infer

export const ReasonsSchema = type(ReasonSchema).array()

export type Reasons = typeof ReasonsSchema.infer

export const UnindexedFaceSchema = type({
  'Reasons?': type(ReasonsSchema).and(
    type('unknown').describe(
      "<p>An array of reasons that specify why a face wasn't indexed. </p> <ul> <li> <p>EXTREME_POSE - The face is at a pose that can't be detected. For example, the head is turned too far away from the camera.</p> </li> <li> <p>EXCEEDS_MAX_FACES - The number of faces detected is already higher than that specified by the <code>MaxFaces</code> input parameter for <code>IndexFaces</code>.</p> </li> <li> <p>LOW_BRIGHTNESS - The image is too dark.</p> </li> <li> <p>LOW_SHARPNESS - The image is too blurry.</p> </li> <li> <p>LOW_CONFIDENCE - The face was detected with a low confidence.</p> </li> <li> <p>SMALL_BOUNDING_BOX - The bounding box around the face is too small.</p> </li> </ul>",
    ),
  ),
  'FaceDetail?': type(FaceDetailSchema).and(
    type('unknown').describe(
      "The structure that contains attributes of a face that <code>IndexFaces</code>detected, but didn't index. ",
    ),
  ),
}).describe(
  "A face that <a>IndexFaces</a> detected, but didn't index. Use the <code>Reasons</code> response attribute to determine why a face wasn't indexed.",
)

export type UnindexedFace = typeof UnindexedFaceSchema.infer

export const UnindexedFacesSchema = type(UnindexedFaceSchema).array()

export type UnindexedFaces = typeof UnindexedFacesSchema.infer

export const IndexFacesResponseSchema = type({
  'FaceRecords?': type(FaceRecordListSchema).and(
    type('unknown').describe(
      'An array of faces detected and added to the collection. For more information, see Searching Faces in a Collection in the Amazon Rekognition Developer Guide. ',
    ),
  ),
  'OrientationCorrection?': type(OrientationCorrectionSchema).and(
    type('unknown').describe(
      "<p>If your collection is associated with a face detection model that's later than version 3.0, the value of <code>OrientationCorrection</code> is always null and no orientation information is returned.</p> <p>If your collection is associated with a face detection model that's version 3.0 or earlier, the following applies:</p> <ul> <li> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction - the bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata. The value of <code>OrientationCorrection</code> is null.</p> </li> <li> <p>If the image doesn't contain orientation information in its Exif metadata, Amazon Rekognition returns an estimated orientation (ROTATE_0, ROTATE_90, ROTATE_180, ROTATE_270). Amazon Rekognition doesn’t perform image correction for images. The bounding box coordinates aren't translated and represent the object locations before the image is rotated.</p> </li> </ul> <p>Bounding box information is returned in the <code>FaceRecords</code> array. You can get the version of the face detection model by calling <a>DescribeCollection</a>. </p>",
    ),
  ),
  'FaceModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      "The version number of the face detection model that's associated with the input collection (<code>CollectionId</code>).",
    ),
  ),
  'UnindexedFaces?': type(UnindexedFacesSchema).and(
    type('unknown').describe(
      "An array of faces that were detected in the image but weren't indexed. They weren't indexed because the quality filter identified them as low quality, or the <code>MaxFaces</code> request parameter filtered them out. To use the quality filter, you specify the <code>QualityFilter</code> request parameter.",
    ),
  ),
})

export type IndexFacesResponse = typeof IndexFacesResponseSchema.infer

export const MaxFacesToIndexSchema = type('number.integer >= 1')

export type MaxFacesToIndex = typeof MaxFacesToIndexSchema.infer

export const IndexFacesRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe(
      'The ID of an existing collection to which you want to add the faces that are detected in the input images.',
    ),
  ),
  Image: type(ImageSchema).and(
    type('unknown').describe(
      "<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes isn't supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>",
    ),
  ),
  'ExternalImageId?': type(ExternalImageIdSchema).and(
    type('unknown').describe('The ID you want to assign to all the faces detected in the image.'),
  ),
  'DetectionAttributes?': type(AttributesSchema).and(
    type('unknown').describe(
      '<p>An array of facial attributes you want to be returned. A <code>DEFAULT</code> subset of facial attributes - <code>BoundingBox</code>, <code>Confidence</code>, <code>Pose</code>, <code>Quality</code>, and <code>Landmarks</code> - will always be returned. You can request for specific facial attributes (in addition to the default list) - by using <code>["DEFAULT", "FACE_OCCLUDED"]</code> or just <code>["FACE_OCCLUDED"]</code>. You can request for all facial attributes by using <code>["ALL"]</code>. Requesting more attributes may increase response time.</p> <p>If you provide both, <code>["ALL", "DEFAULT"]</code>, the service uses a logical AND operator to determine which attributes to return (in this case, all attributes). </p>',
    ),
  ),
  'MaxFaces?': type(MaxFacesToIndexSchema).and(
    type('unknown').describe(
      "<p>The maximum number of faces to index. The value of <code>MaxFaces</code> must be greater than or equal to 1. <code>IndexFaces</code> returns no more than 100 detected faces in an image, even if you specify a larger value for <code>MaxFaces</code>.</p> <p>If <code>IndexFaces</code> detects more faces than the value of <code>MaxFaces</code>, the faces with the lowest quality are filtered out first. If there are still more faces than the value of <code>MaxFaces</code>, the faces with the smallest bounding boxes are filtered out (up to the number that's needed to satisfy the value of <code>MaxFaces</code>). Information about the unindexed faces is available in the <code>UnindexedFaces</code> array. </p> <p>The faces that are returned by <code>IndexFaces</code> are sorted by the largest face bounding box size to the smallest size, in descending order.</p> <p> <code>MaxFaces</code> can be used with a collection associated with any version of the face model.</p>",
    ),
  ),
  'QualityFilter?': type(QualityFilterSchema).and(
    type('unknown').describe(
      "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't indexed. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The default value is <code>AUTO</code>. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
    ),
  ),
})

export type IndexFacesRequest = typeof IndexFacesRequestSchema.infer

export const CollectionIdListSchema = type(CollectionIdSchema).array()

export type CollectionIdList = typeof CollectionIdListSchema.infer

export const FaceModelVersionListSchema = type(StringSchema).array()

export type FaceModelVersionList = typeof FaceModelVersionListSchema.infer

export const ListCollectionsResponseSchema = type({
  'CollectionIds?': type(CollectionIdListSchema).and(
    type('unknown').describe('An array of collection IDs.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the result is truncated, the response provides a <code>NextToken</code> that you can use in the subsequent request to fetch the next set of collection IDs.',
    ),
  ),
  'FaceModelVersions?': type(FaceModelVersionListSchema).and(
    type('unknown').describe(
      'Version numbers of the face detection models associated with the collections in the array <code>CollectionIds</code>. For example, the value of <code>FaceModelVersions[2]</code> is the version number for the face detection model used by the collection in <code>CollectionId[2]</code>.',
    ),
  ),
})

export type ListCollectionsResponse = typeof ListCollectionsResponseSchema.infer

export const PageSizeSchema = type('number.integer >= 0 & number.integer <= 4096')

export type PageSize = typeof PageSizeSchema.infer

export const ListCollectionsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Pagination token from the previous response.'),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('Maximum number of collection IDs to return. '),
  ),
})

export type ListCollectionsRequest = typeof ListCollectionsRequestSchema.infer

export const DatasetEntrySchema = type('string')
  .and(/^\{.*\}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type DatasetEntry = typeof DatasetEntrySchema.infer

export const DatasetEntriesSchema = type(DatasetEntrySchema).array()

export type DatasetEntries = typeof DatasetEntriesSchema.infer

export const ListDatasetEntriesResponseSchema = type({
  'DatasetEntries?': type(DatasetEntriesSchema).and(
    type('unknown').describe(' A list of entries (images) in the dataset. '),
  ),
  'NextToken?': type(ExtendedPaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
    ),
  ),
})

export type ListDatasetEntriesResponse = typeof ListDatasetEntriesResponseSchema.infer

export const DatasetLabelSchema = type('string')
  .and(/.{1,}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DatasetLabel = typeof DatasetLabelSchema.infer

export const DatasetLabelsSchema = type(type(DatasetLabelSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DatasetLabels = typeof DatasetLabelsSchema.infer

export const IsLabeledSchema = type('boolean')

export type IsLabeled = typeof IsLabeledSchema.infer

export const QueryStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type QueryString = typeof QueryStringSchema.infer

export const HasErrorsSchema = type('boolean')

export type HasErrors = typeof HasErrorsSchema.infer

export const ListDatasetEntriesPageSizeSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListDatasetEntriesPageSize = typeof ListDatasetEntriesPageSizeSchema.infer

export const ListDatasetEntriesRequestSchema = type({
  DatasetArn: type(DatasetArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) for the dataset that you want to use. ',
    ),
  ),
  'ContainsLabels?': type(DatasetLabelsSchema).and(
    type('unknown').describe(
      'Specifies a label filter for the response. The response includes an entry only if one or more of the labels in <code>ContainsLabels</code> exist in the entry. ',
    ),
  ),
  'Labeled?': type(IsLabeledSchema).and(
    type('unknown').describe(
      " Specify <code>true</code> to get only the JSON Lines where the image is labeled. Specify <code>false</code> to get only the JSON Lines where the image isn't labeled. If you don't specify <code>Labeled</code>, <code>ListDatasetEntries</code> returns JSON Lines for labeled and unlabeled images. ",
    ),
  ),
  'SourceRefContains?': type(QueryStringSchema).and(
    type('unknown').describe(
      'If specified, <code>ListDatasetEntries</code> only returns JSON Lines where the value of <code>SourceRefContains</code> is part of the <code>source-ref</code> field. The <code>source-ref</code> field contains the Amazon S3 location of the image. You can use <code>SouceRefContains</code> for tasks such as getting the JSON Line for a single image, or gettting JSON Lines for all images within a specific folder.',
    ),
  ),
  'HasErrors?': type(HasErrorsSchema).and(
    type('unknown').describe(
      'Specifies an error filter for the response. Specify <code>True</code> to only include entries that have errors. ',
    ),
  ),
  'NextToken?': type(ExtendedPaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
    ),
  ),
  'MaxResults?': type(ListDatasetEntriesPageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
    ),
  ),
})

export type ListDatasetEntriesRequest = typeof ListDatasetEntriesRequestSchema.infer

export const DatasetLabelStatsSchema = type({
  'EntryCount?': type(UIntegerSchema).and(
    type('unknown').describe(' The total number of images that use the label. '),
  ),
  'BoundingBoxCount?': type(UIntegerSchema).and(
    type('unknown').describe(
      ' The total number of images that have the label assigned to a bounding box. ',
    ),
  ),
}).describe(
  ' Statistics about a label used in a dataset. For more information, see <a>DatasetLabelDescription</a>. ',
)

export type DatasetLabelStats = typeof DatasetLabelStatsSchema.infer

export const DatasetLabelDescriptionSchema = type({
  'LabelName?': type(DatasetLabelSchema).and(type('unknown').describe(' The name of the label. ')),
  'LabelStats?': type(DatasetLabelStatsSchema).and(
    type('unknown').describe(' Statistics about the label. '),
  ),
}).describe(' Describes a dataset label. For more information, see <a>ListDatasetLabels</a>. ')

export type DatasetLabelDescription = typeof DatasetLabelDescriptionSchema.infer

export const DatasetLabelDescriptionsSchema = type(DatasetLabelDescriptionSchema).array()

export type DatasetLabelDescriptions = typeof DatasetLabelDescriptionsSchema.infer

export const ListDatasetLabelsResponseSchema = type({
  'DatasetLabelDescriptions?': type(DatasetLabelDescriptionsSchema).and(
    type('unknown').describe(' A list of the labels in the dataset. '),
  ),
  'NextToken?': type(ExtendedPaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
    ),
  ),
})

export type ListDatasetLabelsResponse = typeof ListDatasetLabelsResponseSchema.infer

export const ListDatasetLabelsPageSizeSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListDatasetLabelsPageSize = typeof ListDatasetLabelsPageSizeSchema.infer

export const ListDatasetLabelsRequestSchema = type({
  DatasetArn: type(DatasetArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the dataset that you want to use. ',
    ),
  ),
  'NextToken?': type(ExtendedPaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
    ),
  ),
  'MaxResults?': type(ListDatasetLabelsPageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
    ),
  ),
})

export type ListDatasetLabelsRequest = typeof ListDatasetLabelsRequestSchema.infer

export const FaceListSchema = type(FaceSchema).array()

export type FaceList = typeof FaceListSchema.infer

export const ListFacesResponseSchema = type({
  'Faces?': type(FaceListSchema).and(
    type('unknown').describe('An array of <code>Face</code> objects. '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of faces.',
    ),
  ),
  'FaceModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
    ),
  ),
})

export type ListFacesResponse = typeof ListFacesResponseSchema.infer

export const ListFacesRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('ID of the collection from which to list the faces.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Rekognition returns a pagination token in the response. You can use this pagination token to retrieve the next set of faces.',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('Maximum number of faces to return.'),
  ),
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe(
      'An array of user IDs to filter results with when listing faces in a collection.',
    ),
  ),
  'FaceIds?': type(FaceIdListSchema).and(
    type('unknown').describe(
      'An array of face IDs to filter results with when listing faces in a collection.',
    ),
  ),
})

export type ListFacesRequest = typeof ListFacesRequestSchema.infer

export const ProjectPolicyDocumentSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type ProjectPolicyDocument = typeof ProjectPolicyDocumentSchema.infer

export const ProjectPolicySchema = type({
  'ProjectArn?': type(ProjectArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project to which the project policy is attached.',
    ),
  ),
  'PolicyName?': type(ProjectPolicyNameSchema).and(
    type('unknown').describe('The name of the project policy.'),
  ),
  'PolicyRevisionId?': type(ProjectPolicyRevisionIdSchema).and(
    type('unknown').describe('The revision ID of the project policy.'),
  ),
  'PolicyDocument?': type(ProjectPolicyDocumentSchema).and(
    type('unknown').describe('The JSON document for the project policy.'),
  ),
  'CreationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe('The Unix datetime for the creation of the project policy.'),
  ),
  'LastUpdatedTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe('The Unix datetime for when the project policy was last updated. '),
  ),
}).describe(
  '<p>Describes a project policy in the response from <a>ListProjectPolicies</a>. </p> <p> </p>',
)

export type ProjectPolicy = typeof ProjectPolicySchema.infer

export const ProjectPoliciesSchema = type(ProjectPolicySchema).array()

export type ProjectPolicies = typeof ProjectPoliciesSchema.infer

export const ListProjectPoliciesResponseSchema = type({
  'ProjectPolicies?': type(ProjectPoliciesSchema).and(
    type('unknown').describe('A list of project policies attached to the project.'),
  ),
  'NextToken?': type(ExtendedPaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of project policies.',
    ),
  ),
})

export type ListProjectPoliciesResponse = typeof ListProjectPoliciesResponseSchema.infer

export const ListProjectPoliciesPageSizeSchema = type('number.integer >= 1 & number.integer <= 5')

export type ListProjectPoliciesPageSize = typeof ListProjectPoliciesPageSizeSchema.infer

export const ListProjectPoliciesRequestSchema = type({
  ProjectArn: type(ProjectArnSchema).and(
    type('unknown').describe(
      'The ARN of the project for which you want to list the project policies.',
    ),
  ),
  'NextToken?': type(ExtendedPaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
    ),
  ),
  'MaxResults?': type(ListProjectPoliciesPageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results to return per paginated call. The largest value you can specify is 5. If you specify a value greater than 5, a ValidationException error occurs. The default value is 5. ',
    ),
  ),
})

export type ListProjectPoliciesRequest = typeof ListProjectPoliciesRequestSchema.infer

export const StreamProcessorSchema = type({
  'Name?': type(StreamProcessorNameSchema).and(
    type('unknown').describe('Name of the Amazon Rekognition stream processor. '),
  ),
  'Status?': type(StreamProcessorStatusSchema).and(
    type('unknown').describe('Current status of the Amazon Rekognition stream processor.'),
  ),
}).describe(
  'An object that recognizes faces or labels in a streaming video. An Amazon Rekognition stream processor is created by a call to <a>CreateStreamProcessor</a>. The request parameters for <code>CreateStreamProcessor</code> describe the Kinesis video stream source for the streaming video, face recognition parameters, and where to stream the analysis resullts. ',
)

export type StreamProcessor = typeof StreamProcessorSchema.infer

export const StreamProcessorListSchema = type(StreamProcessorSchema).array()

export type StreamProcessorList = typeof StreamProcessorListSchema.infer

export const ListStreamProcessorsResponseSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of stream processors. ',
    ),
  ),
  'StreamProcessors?': type(StreamProcessorListSchema).and(
    type('unknown').describe('List of stream processors that you have created.'),
  ),
})

export type ListStreamProcessorsResponse = typeof ListStreamProcessorsResponseSchema.infer

export const ListStreamProcessorsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the previous response was incomplete (because there are more stream processors to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of stream processors. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Maximum number of stream processors you want Amazon Rekognition Video to return in the response. The default is 1000. ',
    ),
  ),
})

export type ListStreamProcessorsRequest = typeof ListStreamProcessorsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(' A list of key-value tags assigned to the resource. '),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ResourceArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      ' Amazon Resource Name (ARN) of the model, collection, or stream processor that contains the tags that you want a list of. ',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const UserSchema = type({
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe(' A provided ID for the User. Unique within the collection.'),
  ),
  'UserStatus?': type(UserStatusSchema).and(
    type('unknown').describe(
      ' Communicates if the UserID has been updated with latest set of faces to be associated with the UserID. ',
    ),
  ),
}).describe('Metadata of the user stored in a collection.')

export type User = typeof UserSchema.infer

export const UserListSchema = type(type(UserSchema).array()).and(type('unknown[] <= 500'))

export type UserList = typeof UserListSchema.infer

export const ListUsersResponseSchema = type({
  'Users?': type(UserListSchema).and(
    type('unknown').describe('List of UsersID associated with the specified collection.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A pagination token to be used with the subsequent request if the response is truncated.',
    ),
  ),
})

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const MaxUserResultsSchema = type('number.integer >= 1 & number.integer <= 500')

export type MaxUserResults = typeof MaxUserResultsSchema.infer

export const ListUsersRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('The ID of an existing collection.'),
  ),
  'MaxResults?': type(MaxUserResultsSchema).and(
    type('unknown').describe('Maximum number of UsersID to return. '),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Pagingation token to receive the next set of UsersID.'),
  ),
})

export type ListUsersRequest = typeof ListUsersRequestSchema.infer

export const PutProjectPolicyResponseSchema = type({
  'PolicyRevisionId?': type(ProjectPolicyRevisionIdSchema).and(
    type('unknown').describe('The ID of the project policy.'),
  ),
})

export type PutProjectPolicyResponse = typeof PutProjectPolicyResponseSchema.infer

export const PutProjectPolicyRequestSchema = type({
  ProjectArn: type(ProjectArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project that the project policy is attached to.',
    ),
  ),
  PolicyName: type(ProjectPolicyNameSchema).and(type('unknown').describe('A name for the policy.')),
  'PolicyRevisionId?': type(ProjectPolicyRevisionIdSchema).and(
    type('unknown').describe(
      'The revision ID for the Project Policy. Each time you modify a policy, Amazon Rekognition Custom Labels generates and assigns a new <code>PolicyRevisionId</code> and then deletes the previous version of the policy.',
    ),
  ),
  PolicyDocument: type(ProjectPolicyDocumentSchema).and(
    type('unknown').describe(
      'A resource policy to add to the model. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html">IAM JSON policy reference</a>. ',
    ),
  ),
})

export type PutProjectPolicyRequest = typeof PutProjectPolicyRequestSchema.infer

export const MalformedPolicyDocumentExceptionSchema = type('unknown')

export type MalformedPolicyDocumentException = typeof MalformedPolicyDocumentExceptionSchema.infer

export const CelebritySchema = type({
  'Urls?': type(UrlsSchema).and(
    type('unknown').describe(
      'An array of URLs pointing to additional information about the celebrity. If there is no additional information about the celebrity, this list is empty.',
    ),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the celebrity.')),
  'Id?': type(RekognitionUniqueIdSchema).and(
    type('unknown').describe('A unique identifier for the celebrity. '),
  ),
  'Face?': type(ComparedFaceSchema).and(
    type('unknown').describe(
      "Provides information about the celebrity's face, such as its location on the image.",
    ),
  ),
  'MatchConfidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The confidence, in percentage, that Amazon Rekognition has that the recognized face is the celebrity.',
    ),
  ),
  'KnownGender?': KnownGenderSchema,
}).describe(
  'Provides information about a celebrity recognized by the <a>RecognizeCelebrities</a> operation.',
)

export type Celebrity = typeof CelebritySchema.infer

export const CelebrityListSchema = type(CelebritySchema).array()

export type CelebrityList = typeof CelebrityListSchema.infer

export const ComparedFaceListSchema = type(ComparedFaceSchema).array()

export type ComparedFaceList = typeof ComparedFaceListSchema.infer

export const RecognizeCelebritiesResponseSchema = type({
  'CelebrityFaces?': type(CelebrityListSchema).and(
    type('unknown').describe(
      'Details about each celebrity found in the image. Amazon Rekognition can detect a maximum of 64 celebrities in an image. Each celebrity object includes the following attributes: <code>Face</code>, <code>Confidence</code>, <code>Emotions</code>, <code>Landmarks</code>, <code>Pose</code>, <code>Quality</code>, <code>Smile</code>, <code>Id</code>, <code>KnownGender</code>, <code>MatchConfidence</code>, <code>Name</code>, <code>Urls</code>.',
    ),
  ),
  'UnrecognizedFaces?': type(ComparedFaceListSchema).and(
    type('unknown').describe('Details about each unrecognized face in the image.'),
  ),
  'OrientationCorrection?': type(OrientationCorrectionSchema).and(
    type('unknown').describe(
      "<note> <p>Support for estimating image orientation using the the OrientationCorrection field has ceased as of August 2021. Any returned values for this field included in an API response will always be NULL.</p> </note> <p>The orientation of the input image (counterclockwise direction). If your application displays the image, you can use this value to correct the orientation. The bounding box coordinates returned in <code>CelebrityFaces</code> and <code>UnrecognizedFaces</code> represent face locations before the image orientation is corrected. </p> <note> <p>If the input image is in .jpeg format, it might contain exchangeable image (Exif) metadata that includes the image's orientation. If so, and the Exif metadata for the input image populates the orientation field, the value of <code>OrientationCorrection</code> is null. The <code>CelebrityFaces</code> and <code>UnrecognizedFaces</code> bounding box coordinates represent face locations after Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata. </p> </note>",
    ),
  ),
})

export type RecognizeCelebritiesResponse = typeof RecognizeCelebritiesResponseSchema.infer

export const RecognizeCelebritiesRequestSchema = type({
  Image: type(ImageSchema).and(
    type('unknown').describe(
      '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
    ),
  ),
})

export type RecognizeCelebritiesRequest = typeof RecognizeCelebritiesRequestSchema.infer

export const SearchFacesResponseSchema = type({
  'SearchedFaceId?': type(FaceIdSchema).and(
    type('unknown').describe('ID of the face that was searched for matches in a collection.'),
  ),
  'FaceMatches?': type(FaceMatchListSchema).and(
    type('unknown').describe(
      'An array of faces that matched the input face, along with the confidence in the match.',
    ),
  ),
  'FaceModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
    ),
  ),
})

export type SearchFacesResponse = typeof SearchFacesResponseSchema.infer

export const MaxFacesSchema = type('number.integer >= 1 & number.integer <= 4096')

export type MaxFaces = typeof MaxFacesSchema.infer

export const SearchFacesRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('ID of the collection the face belongs to.'),
  ),
  FaceId: type(FaceIdSchema).and(
    type('unknown').describe('ID of a face to find matches for in the collection.'),
  ),
  'MaxFaces?': type(MaxFacesSchema).and(
    type('unknown').describe(
      'Maximum number of faces to return. The operation returns the maximum number of faces with the highest confidence in the match.',
    ),
  ),
  'FaceMatchThreshold?': type(PercentSchema).and(
    type('unknown').describe(
      "Optional value specifying the minimum confidence in the face match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%. ",
    ),
  ),
})

export type SearchFacesRequest = typeof SearchFacesRequestSchema.infer

export const SearchFacesByImageResponseSchema = type({
  'SearchedFaceBoundingBox?': type(BoundingBoxSchema).and(
    type('unknown').describe(
      'The bounding box around the face in the input image that Amazon Rekognition used for the search.',
    ),
  ),
  'SearchedFaceConfidence?': type(PercentSchema).and(
    type('unknown').describe(
      'The level of confidence that the <code>searchedFaceBoundingBox</code>, contains a face.',
    ),
  ),
  'FaceMatches?': type(FaceMatchListSchema).and(
    type('unknown').describe(
      'An array of faces that match the input face, along with the confidence in the match.',
    ),
  ),
  'FaceModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
    ),
  ),
})

export type SearchFacesByImageResponse = typeof SearchFacesByImageResponseSchema.infer

export const SearchFacesByImageRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('ID of the collection to search.'),
  ),
  Image: type(ImageSchema).and(
    type('unknown').describe(
      '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
    ),
  ),
  'MaxFaces?': type(MaxFacesSchema).and(
    type('unknown').describe(
      'Maximum number of faces to return. The operation returns the maximum number of faces with the highest confidence in the match.',
    ),
  ),
  'FaceMatchThreshold?': type(PercentSchema).and(
    type('unknown').describe(
      "(Optional) Specifies the minimum confidence in the face match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%.",
    ),
  ),
  'QualityFilter?': type(QualityFilterSchema).and(
    type('unknown').describe(
      "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't searched for in the collection. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. The default value is <code>NONE</code>. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
    ),
  ),
})

export type SearchFacesByImageRequest = typeof SearchFacesByImageRequestSchema.infer

export const MatchedUserSchema = type({
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe('A provided ID for the UserID. Unique within the collection.'),
  ),
  'UserStatus?': type(UserStatusSchema).and(
    type('unknown').describe('The status of the user matched to a provided FaceID.'),
  ),
}).describe('Contains metadata for a UserID matched with a given face.')

export type MatchedUser = typeof MatchedUserSchema.infer

export const UserMatchSchema = type({
  'Similarity?': type(PercentSchema).and(
    type('unknown').describe(' Describes the UserID metadata.'),
  ),
  'User?': type(MatchedUserSchema).and(
    type('unknown').describe(' Confidence in the match of this UserID with the input face. '),
  ),
}).describe(
  'Provides UserID metadata along with the confidence in the match of this UserID with the input face.',
)

export type UserMatch = typeof UserMatchSchema.infer

export const UserMatchListSchema = type(type(UserMatchSchema).array()).and(type('unknown[] <= 500'))

export type UserMatchList = typeof UserMatchListSchema.infer

export const SearchedFaceSchema = type({
  'FaceId?': type(FaceIdSchema).and(
    type('unknown').describe(' Unique identifier assigned to the face.'),
  ),
}).describe(
  'Provides face metadata such as FaceId, BoundingBox, Confidence of the input face used for search.',
)

export type SearchedFace = typeof SearchedFaceSchema.infer

export const SearchedUserSchema = type({
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe(' A provided ID for the UserID. Unique within the collection. '),
  ),
}).describe('Contains metadata about a User searched for within a collection.')

export type SearchedUser = typeof SearchedUserSchema.infer

export const SearchUsersResponseSchema = type({
  'UserMatches?': type(UserMatchListSchema).and(
    type('unknown').describe(
      'An array of UserMatch objects that matched the input face along with the confidence in the match. Array will be empty if there are no matches.',
    ),
  ),
  'FaceModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the face detection model associated with the input CollectionId.',
    ),
  ),
  'SearchedFace?': type(SearchedFaceSchema).and(
    type('unknown').describe(
      'Contains the ID of a face that was used to search for matches in a collection.',
    ),
  ),
  'SearchedUser?': type(SearchedUserSchema).and(
    type('unknown').describe(
      'Contains the ID of the UserID that was used to search for matches in a collection.',
    ),
  ),
})

export type SearchUsersResponse = typeof SearchUsersResponseSchema.infer

export const SearchUsersRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe(
      'The ID of an existing collection containing the UserID, used with a UserId or FaceId. If a FaceId is provided, UserId isn’t required to be present in the Collection.',
    ),
  ),
  'UserId?': type(UserIdSchema).and(type('unknown').describe('ID for the existing User.')),
  'FaceId?': type(FaceIdSchema).and(type('unknown').describe('ID for the existing face.')),
  'UserMatchThreshold?': type(PercentSchema).and(
    type('unknown').describe(
      'Optional value that specifies the minimum confidence in the matched UserID to return. Default value of 80.',
    ),
  ),
  'MaxUsers?': type(MaxUserResultsSchema).and(
    type('unknown').describe('Maximum number of identities to return.'),
  ),
})

export type SearchUsersRequest = typeof SearchUsersRequestSchema.infer

export const SearchedFaceDetailsSchema = type({ 'FaceDetail?': FaceDetailSchema }).describe(
  'Contains data regarding the input face used for a search.',
)

export type SearchedFaceDetails = typeof SearchedFaceDetailsSchema.infer

export const UnsearchedFaceReasonSchema = type(
  "'FACE_NOT_LARGEST' | 'EXCEEDS_MAX_FACES' | 'EXTREME_POSE' | 'LOW_BRIGHTNESS' | 'LOW_SHARPNESS' | 'LOW_CONFIDENCE' | 'SMALL_BOUNDING_BOX' | 'LOW_FACE_QUALITY'",
)

export type UnsearchedFaceReason = typeof UnsearchedFaceReasonSchema.infer

export const UnsearchedFaceReasonsSchema = type(UnsearchedFaceReasonSchema).array()

export type UnsearchedFaceReasons = typeof UnsearchedFaceReasonsSchema.infer

export const UnsearchedFaceSchema = type({
  'FaceDetails?': FaceDetailSchema,
  'Reasons?': type(UnsearchedFaceReasonsSchema).and(
    type('unknown').describe(" Reasons why a face wasn't used for Search. "),
  ),
}).describe(
  "Face details inferred from the image but not used for search. The response attribute contains reasons for why a face wasn't used for Search. ",
)

export type UnsearchedFace = typeof UnsearchedFaceSchema.infer

export const UnsearchedFacesListSchema = type(UnsearchedFaceSchema).array()

export type UnsearchedFacesList = typeof UnsearchedFacesListSchema.infer

export const SearchUsersByImageResponseSchema = type({
  'UserMatches?': type(UserMatchListSchema).and(
    type('unknown').describe(
      'An array of UserID objects that matched the input face, along with the confidence in the match. The returned structure will be empty if there are no matches. Returned if the SearchUsersByImageResponse action is successful.',
    ),
  ),
  'FaceModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Version number of the face detection model associated with the input collection CollectionId.',
    ),
  ),
  'SearchedFace?': type(SearchedFaceDetailsSchema).and(
    type('unknown').describe(
      'A list of FaceDetail objects containing the BoundingBox for the largest face in image, as well as the confidence in the bounding box, that was searched for matches. If no valid face is detected in the image the response will contain no SearchedFace object.',
    ),
  ),
  'UnsearchedFaces?': type(UnsearchedFacesListSchema).and(
    type('unknown').describe(
      "List of UnsearchedFace objects. Contains the face details infered from the specified image but not used for search. Contains reasons that describe why a face wasn't used for Search. ",
    ),
  ),
})

export type SearchUsersByImageResponse = typeof SearchUsersByImageResponseSchema.infer

export const SearchUsersByImageRequestSchema = type({
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe('The ID of an existing collection containing the UserID.'),
  ),
  Image: ImageSchema,
  'UserMatchThreshold?': type(PercentSchema).and(
    type('unknown').describe(
      'Specifies the minimum confidence in the UserID match to return. Default value is 80.',
    ),
  ),
  'MaxUsers?': type(MaxUserResultsSchema).and(
    type('unknown').describe('Maximum number of UserIDs to return.'),
  ),
  'QualityFilter?': type(QualityFilterSchema).and(
    type('unknown').describe(
      "A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't searched for in the collection. The default value is NONE.",
    ),
  ),
})

export type SearchUsersByImageRequest = typeof SearchUsersByImageRequestSchema.infer

export const StartCelebrityRecognitionResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier for the celebrity recognition analysis job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetCelebrityRecognition</code>.',
    ),
  ),
})

export type StartCelebrityRecognitionResponse = typeof StartCelebrityRecognitionResponseSchema.infer

export const NotificationChannelSchema = type({
  SNSTopicArn: type(SNSTopicArnSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic to which Amazon Rekognition posts the completion status.',
    ),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of an IAM role that gives Amazon Rekognition publishing permissions to the Amazon SNS topic. ',
    ),
  ),
}).describe(
  'The Amazon Simple Notification Service topic to which Amazon Rekognition publishes the completion status of a video analysis operation. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html">Calling Amazon Rekognition Video operations</a>. Note that the Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/api-video-roles.html#api-video-roles-all-topics">Giving access to multiple Amazon SNS topics</a>.',
)

export type NotificationChannel = typeof NotificationChannelSchema.infer

export const StartCelebrityRecognitionRequestSchema = type({
  Video: type(VideoSchema).and(
    type('unknown').describe(
      'The video in which you want to recognize celebrities. The video must be stored in an Amazon S3 bucket.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartCelebrityRecognition</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
    ),
  ),
  'NotificationChannel?': type(NotificationChannelSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic ARN that you want Amazon Rekognition Video to publish the completion status of the celebrity recognition analysis to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
    ),
  ),
})

export type StartCelebrityRecognitionRequest = typeof StartCelebrityRecognitionRequestSchema.infer

export const VideoTooLargeExceptionSchema = type('unknown')

export type VideoTooLargeException = typeof VideoTooLargeExceptionSchema.infer

export const StartContentModerationResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier for the content analysis job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetContentModeration</code>.',
    ),
  ),
})

export type StartContentModerationResponse = typeof StartContentModerationResponseSchema.infer

export const StartContentModerationRequestSchema = type({
  Video: type(VideoSchema).and(
    type('unknown').describe(
      'The video in which you want to detect inappropriate, unwanted, or offensive content. The video must be stored in an Amazon S3 bucket.',
    ),
  ),
  'MinConfidence?': type(PercentSchema).and(
    type('unknown').describe(
      "Specifies the minimum confidence that Amazon Rekognition must have in order to return a moderated content label. Confidence represents how certain Amazon Rekognition is that the moderated content is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition doesn't return any moderated content labels with a confidence level lower than this specified value. If you don't specify <code>MinConfidence</code>, <code>GetContentModeration</code> returns labels with confidence values greater than or equal to 50 percent.",
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartContentModeration</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
    ),
  ),
  'NotificationChannel?': type(NotificationChannelSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic ARN that you want Amazon Rekognition Video to publish the completion status of the content analysis to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
    ),
  ),
})

export type StartContentModerationRequest = typeof StartContentModerationRequestSchema.infer

export const StartFaceDetectionResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier for the face detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetFaceDetection</code>.',
    ),
  ),
})

export type StartFaceDetectionResponse = typeof StartFaceDetectionResponseSchema.infer

export const FaceAttributesSchema = type("'DEFAULT' | 'ALL'")

export type FaceAttributes = typeof FaceAttributesSchema.infer

export const StartFaceDetectionRequestSchema = type({
  Video: type(VideoSchema).and(
    type('unknown').describe(
      'The video in which you want to detect faces. The video must be stored in an Amazon S3 bucket.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartFaceDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
    ),
  ),
  'NotificationChannel?': type(NotificationChannelSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the face detection operation. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
    ),
  ),
  'FaceAttributes?': type(FaceAttributesSchema).and(
    type('unknown').describe(
      '<p>The face attributes you want returned.</p> <p> <code>DEFAULT</code> - The following subset of facial attributes are returned: BoundingBox, Confidence, Pose, Quality and Landmarks. </p> <p> <code>ALL</code> - All facial attributes are returned.</p>',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
    ),
  ),
})

export type StartFaceDetectionRequest = typeof StartFaceDetectionRequestSchema.infer

export const StartFaceSearchResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier for the search job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetFaceSearch</code>. ',
    ),
  ),
})

export type StartFaceSearchResponse = typeof StartFaceSearchResponseSchema.infer

export const StartFaceSearchRequestSchema = type({
  Video: type(VideoSchema).and(
    type('unknown').describe(
      'The video you want to search. The video must be stored in an Amazon S3 bucket. ',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartFaceSearch</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
    ),
  ),
  'FaceMatchThreshold?': type(PercentSchema).and(
    type('unknown').describe(
      "The minimum confidence in the person match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%.",
    ),
  ),
  CollectionId: type(CollectionIdSchema).and(
    type('unknown').describe(
      'ID of the collection that contains the faces you want to search for.',
    ),
  ),
  'NotificationChannel?': type(NotificationChannelSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the search. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
    ),
  ),
})

export type StartFaceSearchRequest = typeof StartFaceSearchRequestSchema.infer

export const StartLabelDetectionResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier for the label detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetLabelDetection</code>. ',
    ),
  ),
})

export type StartLabelDetectionResponse = typeof StartLabelDetectionResponseSchema.infer

export const LabelDetectionFeatureNameSchema = type("'GENERAL_LABELS'")

export type LabelDetectionFeatureName = typeof LabelDetectionFeatureNameSchema.infer

export const LabelDetectionFeatureListSchema = type(
  type(LabelDetectionFeatureNameSchema).array(),
).and(type('0 <= unknown[] <= 1'))

export type LabelDetectionFeatureList = typeof LabelDetectionFeatureListSchema.infer

export const LabelDetectionSettingsSchema = type({
  'GeneralLabels?': GeneralLabelsSettingsSchema,
}).describe(
  'Contains the specified filters that should be applied to a list of returned GENERAL_LABELS.',
)

export type LabelDetectionSettings = typeof LabelDetectionSettingsSchema.infer

export const StartLabelDetectionRequestSchema = type({
  Video: type(VideoSchema).and(
    type('unknown').describe(
      'The video in which you want to detect labels. The video must be stored in an Amazon S3 bucket.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartLabelDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
    ),
  ),
  'MinConfidence?': type(PercentSchema).and(
    type('unknown').describe(
      "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected label. Confidence represents how certain Amazon Rekognition is that a label is correctly identified.0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any labels with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinConfidence</code>, the operation returns labels and bounding boxes (if detected) with confidence values greater than or equal to 50 percent.</p>",
    ),
  ),
  'NotificationChannel?': type(NotificationChannelSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic ARN you want Amazon Rekognition Video to publish the completion status of the label detection operation to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
    ),
  ),
  'Features?': type(LabelDetectionFeatureListSchema).and(
    type('unknown').describe(
      'The features to return after video analysis. You can specify that GENERAL_LABELS are returned.',
    ),
  ),
  'Settings?': type(LabelDetectionSettingsSchema).and(
    type('unknown').describe(
      'The settings for a StartLabelDetection request.Contains the specified parameters for the label detection request of an asynchronous label analysis operation. Settings can include filters for GENERAL_LABELS.',
    ),
  ),
})

export type StartLabelDetectionRequest = typeof StartLabelDetectionRequestSchema.infer

export const StartPersonTrackingResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier for the person detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetPersonTracking</code>.',
    ),
  ),
})

export type StartPersonTrackingResponse = typeof StartPersonTrackingResponseSchema.infer

export const StartPersonTrackingRequestSchema = type({
  Video: type(VideoSchema).and(
    type('unknown').describe(
      'The video in which you want to detect people. The video must be stored in an Amazon S3 bucket.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartPersonTracking</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
    ),
  ),
  'NotificationChannel?': type(NotificationChannelSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic ARN you want Amazon Rekognition Video to publish the completion status of the people detection operation to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
    ),
  ),
})

export type StartPersonTrackingRequest = typeof StartPersonTrackingRequestSchema.infer

export const StartProjectVersionResponseSchema = type({
  'Status?': type(ProjectVersionStatusSchema).and(
    type('unknown').describe('The current running status of the model. '),
  ),
})

export type StartProjectVersionResponse = typeof StartProjectVersionResponseSchema.infer

export const StartProjectVersionRequestSchema = type({
  ProjectVersionArn: type(ProjectVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name(ARN) of the model version that you want to start.',
    ),
  ),
  MinInferenceUnits: type(InferenceUnitsSchema).and(
    type('unknown').describe(
      '<p>The minimum number of inference units to use. A single inference unit represents 1 hour of processing. </p> <p>For information about the number of transactions per second (TPS) that an inference unit can support, see <i>Running a trained Amazon Rekognition Custom Labels model</i> in the Amazon Rekognition Custom Labels Guide. </p> <p>Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. </p>',
    ),
  ),
  'MaxInferenceUnits?': type(InferenceUnitsSchema).and(
    type('unknown').describe(
      "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Rekognition Custom Labels doesn't auto-scale the model.",
    ),
  ),
})

export type StartProjectVersionRequest = typeof StartProjectVersionRequestSchema.infer

export const StartSegmentDetectionResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'Unique identifier for the segment detection job. The <code>JobId</code> is returned from <code>StartSegmentDetection</code>. ',
    ),
  ),
})

export type StartSegmentDetectionResponse = typeof StartSegmentDetectionResponseSchema.infer

export const MaxPixelThresholdSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(1)

export type MaxPixelThreshold = typeof MaxPixelThresholdSchema.infer

export const MinCoveragePercentageSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .atLeast(0)
  .atMost(100)

export type MinCoveragePercentage = typeof MinCoveragePercentageSchema.infer

export const BlackFrameSchema = type({
  'MaxPixelThreshold?': type(MaxPixelThresholdSchema).and(
    type('unknown').describe(
      '<p> A threshold used to determine the maximum luminance value for a pixel to be considered black. In a full color range video, luminance values range from 0-255. A pixel value of 0 is pure black, and the most strict filter. The maximum black pixel value is computed as follows: max_black_pixel_value = minimum_luminance + MaxPixelThreshold *luminance_range. </p> <p>For example, for a full range video with BlackPixelThreshold = 0.1, max_black_pixel_value is 0 + 0.1 * (255-0) = 25.5.</p> <p>The default value of MaxPixelThreshold is 0.2, which maps to a max_black_pixel_value of 51 for a full range video. You can lower this threshold to be more strict on black levels.</p>',
    ),
  ),
  'MinCoveragePercentage?': type(MinCoveragePercentageSchema).and(
    type('unknown').describe(
      '<p> The minimum percentage of pixels in a frame that need to have a luminance below the max_black_pixel_value for a frame to be considered a black frame. Luminance is calculated using the BT.709 matrix. </p> <p>The default value is 99, which means at least 99% of all pixels in the frame are black pixels as per the <code>MaxPixelThreshold</code> set. You can reduce this value to allow more noise on the black frame.</p>',
    ),
  ),
}).describe(
  ' A filter that allows you to control the black frame detection by specifying the black levels and pixel coverage of black pixels in a frame. As videos can come from multiple sources, formats, and time periods, they may contain different standards and varying noise levels for black frames that need to be accounted for. For more information, see <a>StartSegmentDetection</a>. ',
)

export type BlackFrame = typeof BlackFrameSchema.infer

export const StartTechnicalCueDetectionFilterSchema = type({
  'MinSegmentConfidence?': type(SegmentConfidenceSchema).and(
    type('unknown').describe(
      "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected segment. Confidence represents how certain Amazon Rekognition is that a segment is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any segments with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinSegmentConfidence</code>, <code>GetSegmentDetection</code> returns segments with confidence values greater than or equal to 50 percent.</p>",
    ),
  ),
  'BlackFrame?': type(BlackFrameSchema).and(
    type('unknown').describe(
      ' A filter that allows you to control the black frame detection by specifying the black levels and pixel coverage of black pixels in a frame. Videos can come from multiple sources, formats, and time periods, with different standards and varying noise levels for black frames that need to be accounted for. ',
    ),
  ),
}).describe(
  'Filters for the technical segments returned by <a>GetSegmentDetection</a>. For more information, see <a>StartSegmentDetectionFilters</a>.',
)

export type StartTechnicalCueDetectionFilter = typeof StartTechnicalCueDetectionFilterSchema.infer

export const StartShotDetectionFilterSchema = type({
  'MinSegmentConfidence?': type(SegmentConfidenceSchema).and(
    type('unknown').describe(
      "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected segment. Confidence represents how certain Amazon Rekognition is that a segment is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any segments with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinSegmentConfidence</code>, the <code>GetSegmentDetection</code> returns segments with confidence values greater than or equal to 50 percent.</p>",
    ),
  ),
}).describe(
  'Filters for the shot detection segments returned by <code>GetSegmentDetection</code>. For more information, see <a>StartSegmentDetectionFilters</a>.',
)

export type StartShotDetectionFilter = typeof StartShotDetectionFilterSchema.infer

export const StartSegmentDetectionFiltersSchema = type({
  'TechnicalCueFilter?': type(StartTechnicalCueDetectionFilterSchema).and(
    type('unknown').describe('Filters that are specific to technical cues.'),
  ),
  'ShotFilter?': type(StartShotDetectionFilterSchema).and(
    type('unknown').describe('Filters that are specific to shot detections.'),
  ),
}).describe(
  'Filters applied to the technical cue or shot detection segments. For more information, see <a>StartSegmentDetection</a>. ',
)

export type StartSegmentDetectionFilters = typeof StartSegmentDetectionFiltersSchema.infer

export const SegmentTypesSchema = type(type(SegmentTypeSchema).array()).and(type('unknown[] >= 1'))

export type SegmentTypes = typeof SegmentTypesSchema.infer

export const StartSegmentDetectionRequestSchema = type({
  Video: VideoSchema,
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartSegmentDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
    ),
  ),
  'NotificationChannel?': type(NotificationChannelSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the segment detection operation. Note that the Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
    ),
  ),
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
    ),
  ),
  'Filters?': type(StartSegmentDetectionFiltersSchema).and(
    type('unknown').describe('Filters for technical cue or shot detection.'),
  ),
  SegmentTypes: type(SegmentTypesSchema).and(
    type('unknown').describe(
      'An array of segment types to detect in the video. Valid values are TECHNICAL_CUE and SHOT.',
    ),
  ),
})

export type StartSegmentDetectionRequest = typeof StartSegmentDetectionRequestSchema.infer

export const StartStreamProcessorSessionIdSchema = type('string')

export type StartStreamProcessorSessionId = typeof StartStreamProcessorSessionIdSchema.infer

export const StartStreamProcessorResponseSchema = type({
  'SessionId?': type(StartStreamProcessorSessionIdSchema).and(
    type('unknown').describe(' A unique identifier for the stream processing session. '),
  ),
})

export type StartStreamProcessorResponse = typeof StartStreamProcessorResponseSchema.infer

export const KinesisVideoStreamFragmentNumberSchema = type('string')
  .and(/^[0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type KinesisVideoStreamFragmentNumber = typeof KinesisVideoStreamFragmentNumberSchema.infer

export const KinesisVideoStreamStartSelectorSchema = type({
  'ProducerTimestamp?': type(ULongSchema).and(
    type('unknown').describe(
      ' The timestamp from the producer corresponding to the fragment, in milliseconds, expressed in unix time format. ',
    ),
  ),
  'FragmentNumber?': type(KinesisVideoStreamFragmentNumberSchema).and(
    type('unknown').describe(
      ' The unique identifier of the fragment. This value monotonically increases based on the ingestion order. ',
    ),
  ),
}).describe(
  'Specifies the starting point in a Kinesis stream to start processing. You can use the producer timestamp or the fragment number. One of either producer timestamp or fragment number is required. If you use the producer timestamp, you must put the time in milliseconds. For more information about fragment numbers, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_reader_Fragment.html">Fragment</a>. ',
)

export type KinesisVideoStreamStartSelector = typeof KinesisVideoStreamStartSelectorSchema.infer

export const StreamProcessingStartSelectorSchema = type({
  'KVSStreamStartSelector?': type(KinesisVideoStreamStartSelectorSchema).and(
    type('unknown').describe(
      ' Specifies the starting point in the stream to start processing. This can be done with a producer timestamp or a fragment number in a Kinesis stream. ',
    ),
  ),
}).describe(
  'This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.',
)

export type StreamProcessingStartSelector = typeof StreamProcessingStartSelectorSchema.infer

export const MaxDurationInSecondsULongSchema = type('number.integer >= 1 & number.integer <= 120')

export type MaxDurationInSecondsULong = typeof MaxDurationInSecondsULongSchema.infer

export const StreamProcessingStopSelectorSchema = type({
  'MaxDurationInSeconds?': type(MaxDurationInSecondsULongSchema).and(
    type('unknown').describe(
      ' Specifies the maximum amount of time in seconds that you want the stream to be processed. The largest amount of time is 2 minutes. The default is 10 seconds. ',
    ),
  ),
}).describe(
  ' Specifies when to stop processing the stream. You can specify a maximum amount of time to process the video. ',
)

export type StreamProcessingStopSelector = typeof StreamProcessingStopSelectorSchema.infer

export const StartStreamProcessorRequestSchema = type({
  Name: type(StreamProcessorNameSchema).and(
    type('unknown').describe('The name of the stream processor to start processing.'),
  ),
  'StartSelector?': type(StreamProcessingStartSelectorSchema).and(
    type('unknown').describe(
      '<p> Specifies the starting point in the Kinesis stream to start processing. You can use the producer timestamp or the fragment number. If you use the producer timestamp, you must put the time in milliseconds. For more information about fragment numbers, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_reader_Fragment.html">Fragment</a>. </p> <p>This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.</p>',
    ),
  ),
  'StopSelector?': type(StreamProcessingStopSelectorSchema).and(
    type('unknown').describe(
      '<p> Specifies when to stop processing the stream. You can specify a maximum amount of time to process the video. </p> <p>This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.</p>',
    ),
  ),
})

export type StartStreamProcessorRequest = typeof StartStreamProcessorRequestSchema.infer

export const StartTextDetectionResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'Identifier for the text detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetTextDetection</code>.',
    ),
  ),
})

export type StartTextDetectionResponse = typeof StartTextDetectionResponseSchema.infer

export const StartTextDetectionFiltersSchema = type({
  'WordFilter?': type(DetectionFilterSchema).and(
    type('unknown').describe(
      'Filters focusing on qualities of the text, such as confidence or size.',
    ),
  ),
  'RegionsOfInterest?': type(RegionsOfInterestSchema).and(
    type('unknown').describe(
      'Filter focusing on a certain area of the frame. Uses a <code>BoundingBox</code> object to set the region of the screen.',
    ),
  ),
}).describe(
  "Set of optional parameters that let you set the criteria text must meet to be included in your response. <code>WordFilter</code> looks at a word's height, width and minimum confidence. <code>RegionOfInterest</code> lets you set a specific region of the screen to look for text in.",
)

export type StartTextDetectionFilters = typeof StartTextDetectionFiltersSchema.infer

export const StartTextDetectionRequestSchema = type({
  Video: VideoSchema,
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentaly started more than once.',
    ),
  ),
  'NotificationChannel?': NotificationChannelSchema,
  'JobTag?': type(JobTagSchema).and(
    type('unknown').describe(
      'An identifier returned in the completion status published by your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.',
    ),
  ),
  'Filters?': type(StartTextDetectionFiltersSchema).and(
    type('unknown').describe(
      'Optional parameters that let you set criteria the text must meet to be included in your response.',
    ),
  ),
})

export type StartTextDetectionRequest = typeof StartTextDetectionRequestSchema.infer

export const StopProjectVersionResponseSchema = type({
  'Status?': type(ProjectVersionStatusSchema).and(
    type('unknown').describe('The current status of the stop operation. '),
  ),
})

export type StopProjectVersionResponse = typeof StopProjectVersionResponseSchema.infer

export const StopProjectVersionRequestSchema = type({
  ProjectVersionArn: type(ProjectVersionArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the model version that you want to delete.</p> <p>This operation requires permissions to perform the <code>rekognition:StopProjectVersion</code> action.</p>',
    ),
  ),
})

export type StopProjectVersionRequest = typeof StopProjectVersionRequestSchema.infer

export const StopStreamProcessorResponseSchema = type({})

export type StopStreamProcessorResponse = typeof StopStreamProcessorResponseSchema.infer

export const StopStreamProcessorRequestSchema = type({
  Name: type(StreamProcessorNameSchema).and(
    type('unknown').describe(
      'The name of a stream processor created by <a>CreateStreamProcessor</a>.',
    ),
  ),
})

export type StopStreamProcessorRequest = typeof StopStreamProcessorRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      ' Amazon Resource Name (ARN) of the model, collection, or stream processor that you want to assign the tags to. ',
    ),
  ),
  Tags: type(TagMapSchema).and(
    type('unknown').describe(' The key-value tags to assign to the resource. '),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[\p{L}\p{Z}\p{N}_.:\/=+\-@]*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      ' Amazon Resource Name (ARN) of the model, collection, or stream processor that you want to remove the tags from. ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(' A list of the tags that you want to remove. '),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDatasetEntriesResponseSchema = type({})

export type UpdateDatasetEntriesResponse = typeof UpdateDatasetEntriesResponseSchema.infer

export const GroundTruthBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5242880 || ctx.mustBe('at most 5242880 characters'))

export type GroundTruthBlob = typeof GroundTruthBlobSchema.infer

export const DatasetChangesSchema = type({
  GroundTruth: type(GroundTruthBlobSchema).and(
    type('unknown').describe(
      "<p>A Base64-encoded binary data object containing one or JSON lines that either update the dataset or are additions to the dataset. You change a dataset by calling <a>UpdateDatasetEntries</a>. If you are using an AWS SDK to call <code>UpdateDatasetEntries</code>, you don't need to encode <code>Changes</code> as the SDK encodes the data for you. </p> <p>For example JSON lines, see Image-Level labels in manifest files and and Object localization in manifest files in the <i>Amazon Rekognition Custom Labels Developer Guide</i>. </p>",
    ),
  ),
}).describe(
  " Describes updates or additions to a dataset. A Single update or addition is an entry (JSON Line) that provides information about a single image. To update an existing entry, you match the <code>source-ref</code> field of the update entry with the <code>source-ref</code> filed of the entry that you want to update. If the <code>source-ref</code> field doesn't match an existing entry, the entry is added to dataset as a new entry. ",
)

export type DatasetChanges = typeof DatasetChangesSchema.infer

export const UpdateDatasetEntriesRequestSchema = type({
  DatasetArn: type(DatasetArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the dataset that you want to update. ',
    ),
  ),
  Changes: type(DatasetChangesSchema).and(
    type('unknown').describe(' The changes that you want to make to the dataset. '),
  ),
})

export type UpdateDatasetEntriesRequest = typeof UpdateDatasetEntriesRequestSchema.infer

export const UpdateStreamProcessorResponseSchema = type({})

export type UpdateStreamProcessorResponse = typeof UpdateStreamProcessorResponseSchema.infer

export const ConnectedHomeSettingsForUpdateSchema = type({
  'Labels?': type(ConnectedHomeLabelsSchema).and(
    type('unknown').describe(
      ' Specifies what you want to detect in the video, such as people, packages, or pets. The current valid labels you can include in this list are: "PERSON", "PET", "PACKAGE", and "ALL". ',
    ),
  ),
  'MinConfidence?': type(PercentSchema).and(
    type('unknown').describe(' The minimum confidence required to label an object in the video. '),
  ),
}).describe(
  ' The label detection settings you want to use in your stream processor. This includes the labels you want the stream processor to detect and the minimum confidence level allowed to label objects. ',
)

export type ConnectedHomeSettingsForUpdate = typeof ConnectedHomeSettingsForUpdateSchema.infer

export const StreamProcessorSettingsForUpdateSchema = type({
  'ConnectedHomeForUpdate?': type(ConnectedHomeSettingsForUpdateSchema).and(
    type('unknown').describe(
      ' The label detection settings you want to use for your stream processor. ',
    ),
  ),
}).describe(
  ' The stream processor settings that you want to update. <code>ConnectedHome</code> settings can be updated to detect different labels with a different minimum confidence. ',
)

export type StreamProcessorSettingsForUpdate = typeof StreamProcessorSettingsForUpdateSchema.infer

export const StreamProcessorParameterToDeleteSchema = type(
  "'ConnectedHomeMinConfidence' | 'RegionsOfInterest'",
)

export type StreamProcessorParameterToDelete = typeof StreamProcessorParameterToDeleteSchema.infer

export const StreamProcessorParametersToDeleteSchema = type(
  StreamProcessorParameterToDeleteSchema,
).array()

export type StreamProcessorParametersToDelete = typeof StreamProcessorParametersToDeleteSchema.infer

export const UpdateStreamProcessorRequestSchema = type({
  Name: type(StreamProcessorNameSchema).and(
    type('unknown').describe(' Name of the stream processor that you want to update. '),
  ),
  'SettingsForUpdate?': type(StreamProcessorSettingsForUpdateSchema).and(
    type('unknown').describe(
      ' The stream processor settings that you want to update. Label detection settings can be updated to detect different labels with a different minimum confidence. ',
    ),
  ),
  'RegionsOfInterestForUpdate?': type(RegionsOfInterestSchema).and(
    type('unknown').describe(
      ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. This is an optional parameter for label detection stream processors. ',
    ),
  ),
  'DataSharingPreferenceForUpdate?': type(StreamProcessorDataSharingPreferenceSchema).and(
    type('unknown').describe(
      ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
    ),
  ),
  'ParametersToDelete?': type(StreamProcessorParametersToDeleteSchema).and(
    type('unknown').describe(
      ' A list of parameters you want to delete from the stream processor. ',
    ),
  ),
})

export type UpdateStreamProcessorRequest = typeof UpdateStreamProcessorRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetRekognitionServiceAssociateFacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.AssociateFaces'",
    })['~standard'],
  },
  json: { '~standard': AssociateFacesRequestSchema['~standard'] },
  response: { '~standard': AssociateFacesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceCompareFacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.CompareFaces'",
    })['~standard'],
  },
  json: { '~standard': CompareFacesRequestSchema['~standard'] },
  response: { '~standard': CompareFacesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceCopyProjectVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.CopyProjectVersion'",
    })['~standard'],
  },
  json: { '~standard': CopyProjectVersionRequestSchema['~standard'] },
  response: { '~standard': CopyProjectVersionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceCreateCollectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.CreateCollection'",
    })['~standard'],
  },
  json: { '~standard': CreateCollectionRequestSchema['~standard'] },
  response: { '~standard': CreateCollectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceCreateDatasetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.CreateDataset'",
    })['~standard'],
  },
  json: { '~standard': CreateDatasetRequestSchema['~standard'] },
  response: { '~standard': CreateDatasetResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceCreateFaceLivenessSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.CreateFaceLivenessSession'",
    })['~standard'],
  },
  json: { '~standard': CreateFaceLivenessSessionRequestSchema['~standard'] },
  response: { '~standard': CreateFaceLivenessSessionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceCreateProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.CreateProject'",
    })['~standard'],
  },
  json: { '~standard': CreateProjectRequestSchema['~standard'] },
  response: { '~standard': CreateProjectResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceCreateProjectVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.CreateProjectVersion'",
    })['~standard'],
  },
  json: { '~standard': CreateProjectVersionRequestSchema['~standard'] },
  response: { '~standard': CreateProjectVersionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceCreateStreamProcessorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.CreateStreamProcessor'",
    })['~standard'],
  },
  json: { '~standard': CreateStreamProcessorRequestSchema['~standard'] },
  response: { '~standard': CreateStreamProcessorResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceCreateUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.CreateUser'",
    })['~standard'],
  },
  json: { '~standard': CreateUserRequestSchema['~standard'] },
  response: { '~standard': CreateUserResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDeleteCollectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DeleteCollection'",
    })['~standard'],
  },
  json: { '~standard': DeleteCollectionRequestSchema['~standard'] },
  response: { '~standard': DeleteCollectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDeleteDatasetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DeleteDataset'",
    })['~standard'],
  },
  json: { '~standard': DeleteDatasetRequestSchema['~standard'] },
  response: { '~standard': DeleteDatasetResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDeleteFacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DeleteFaces'",
    })['~standard'],
  },
  json: { '~standard': DeleteFacesRequestSchema['~standard'] },
  response: { '~standard': DeleteFacesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDeleteProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DeleteProject'",
    })['~standard'],
  },
  json: { '~standard': DeleteProjectRequestSchema['~standard'] },
  response: { '~standard': DeleteProjectResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDeleteProjectPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DeleteProjectPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteProjectPolicyRequestSchema['~standard'] },
  response: { '~standard': DeleteProjectPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDeleteProjectVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DeleteProjectVersion'",
    })['~standard'],
  },
  json: { '~standard': DeleteProjectVersionRequestSchema['~standard'] },
  response: { '~standard': DeleteProjectVersionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDeleteStreamProcessorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DeleteStreamProcessor'",
    })['~standard'],
  },
  json: { '~standard': DeleteStreamProcessorRequestSchema['~standard'] },
  response: { '~standard': DeleteStreamProcessorResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDeleteUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DeleteUser'",
    })['~standard'],
  },
  json: { '~standard': DeleteUserRequestSchema['~standard'] },
  response: { '~standard': DeleteUserResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDescribeCollectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DescribeCollection'",
    })['~standard'],
  },
  json: { '~standard': DescribeCollectionRequestSchema['~standard'] },
  response: { '~standard': DescribeCollectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDescribeDatasetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DescribeDataset'",
    })['~standard'],
  },
  json: { '~standard': DescribeDatasetRequestSchema['~standard'] },
  response: { '~standard': DescribeDatasetResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDescribeProjectVersionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DescribeProjectVersions'",
    })['~standard'],
  },
  json: { '~standard': DescribeProjectVersionsRequestSchema['~standard'] },
  response: { '~standard': DescribeProjectVersionsResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDescribeProjectsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DescribeProjects'",
    })['~standard'],
  },
  json: { '~standard': DescribeProjectsRequestSchema['~standard'] },
  response: { '~standard': DescribeProjectsResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDescribeStreamProcessorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DescribeStreamProcessor'",
    })['~standard'],
  },
  json: { '~standard': DescribeStreamProcessorRequestSchema['~standard'] },
  response: { '~standard': DescribeStreamProcessorResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDetectCustomLabelsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DetectCustomLabels'",
    })['~standard'],
  },
  json: { '~standard': DetectCustomLabelsRequestSchema['~standard'] },
  response: { '~standard': DetectCustomLabelsResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDetectFacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DetectFaces'",
    })['~standard'],
  },
  json: { '~standard': DetectFacesRequestSchema['~standard'] },
  response: { '~standard': DetectFacesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDetectLabelsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DetectLabels'",
    })['~standard'],
  },
  json: { '~standard': DetectLabelsRequestSchema['~standard'] },
  response: { '~standard': DetectLabelsResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDetectModerationLabelsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DetectModerationLabels'",
    })['~standard'],
  },
  json: { '~standard': DetectModerationLabelsRequestSchema['~standard'] },
  response: { '~standard': DetectModerationLabelsResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDetectProtectiveEquipmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DetectProtectiveEquipment'",
    })['~standard'],
  },
  json: { '~standard': DetectProtectiveEquipmentRequestSchema['~standard'] },
  response: { '~standard': DetectProtectiveEquipmentResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDetectTextHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DetectText'",
    })['~standard'],
  },
  json: { '~standard': DetectTextRequestSchema['~standard'] },
  response: { '~standard': DetectTextResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDisassociateFacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DisassociateFaces'",
    })['~standard'],
  },
  json: { '~standard': DisassociateFacesRequestSchema['~standard'] },
  response: { '~standard': DisassociateFacesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceDistributeDatasetEntriesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.DistributeDatasetEntries'",
    })['~standard'],
  },
  json: { '~standard': DistributeDatasetEntriesRequestSchema['~standard'] },
  response: { '~standard': DistributeDatasetEntriesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceGetCelebrityInfoHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.GetCelebrityInfo'",
    })['~standard'],
  },
  json: { '~standard': GetCelebrityInfoRequestSchema['~standard'] },
  response: { '~standard': GetCelebrityInfoResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceGetCelebrityRecognitionHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.GetCelebrityRecognition'",
    })['~standard'],
  },
  json: { '~standard': GetCelebrityRecognitionRequestSchema['~standard'] },
  response: { '~standard': GetCelebrityRecognitionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceGetContentModerationHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.GetContentModeration'",
    })['~standard'],
  },
  json: { '~standard': GetContentModerationRequestSchema['~standard'] },
  response: { '~standard': GetContentModerationResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceGetFaceDetectionHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.GetFaceDetection'",
    })['~standard'],
  },
  json: { '~standard': GetFaceDetectionRequestSchema['~standard'] },
  response: { '~standard': GetFaceDetectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.GetFaceLivenessSessionResults'",
    })['~standard'],
  },
  json: { '~standard': GetFaceLivenessSessionResultsRequestSchema['~standard'] },
  response: { '~standard': GetFaceLivenessSessionResultsResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceGetFaceSearchHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.GetFaceSearch'",
    })['~standard'],
  },
  json: { '~standard': GetFaceSearchRequestSchema['~standard'] },
  response: { '~standard': GetFaceSearchResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceGetLabelDetectionHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.GetLabelDetection'",
    })['~standard'],
  },
  json: { '~standard': GetLabelDetectionRequestSchema['~standard'] },
  response: { '~standard': GetLabelDetectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceGetPersonTrackingHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.GetPersonTracking'",
    })['~standard'],
  },
  json: { '~standard': GetPersonTrackingRequestSchema['~standard'] },
  response: { '~standard': GetPersonTrackingResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceGetSegmentDetectionHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.GetSegmentDetection'",
    })['~standard'],
  },
  json: { '~standard': GetSegmentDetectionRequestSchema['~standard'] },
  response: { '~standard': GetSegmentDetectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceGetTextDetectionHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.GetTextDetection'",
    })['~standard'],
  },
  json: { '~standard': GetTextDetectionRequestSchema['~standard'] },
  response: { '~standard': GetTextDetectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceIndexFacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.IndexFaces'",
    })['~standard'],
  },
  json: { '~standard': IndexFacesRequestSchema['~standard'] },
  response: { '~standard': IndexFacesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceListCollectionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.ListCollections'",
    })['~standard'],
  },
  json: { '~standard': ListCollectionsRequestSchema['~standard'] },
  response: { '~standard': ListCollectionsResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceListDatasetEntriesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.ListDatasetEntries'",
    })['~standard'],
  },
  json: { '~standard': ListDatasetEntriesRequestSchema['~standard'] },
  response: { '~standard': ListDatasetEntriesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceListDatasetLabelsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.ListDatasetLabels'",
    })['~standard'],
  },
  json: { '~standard': ListDatasetLabelsRequestSchema['~standard'] },
  response: { '~standard': ListDatasetLabelsResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceListFacesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.ListFaces'",
    })['~standard'],
  },
  json: { '~standard': ListFacesRequestSchema['~standard'] },
  response: { '~standard': ListFacesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceListProjectPoliciesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.ListProjectPolicies'",
    })['~standard'],
  },
  json: { '~standard': ListProjectPoliciesRequestSchema['~standard'] },
  response: { '~standard': ListProjectPoliciesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceListStreamProcessorsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.ListStreamProcessors'",
    })['~standard'],
  },
  json: { '~standard': ListStreamProcessorsRequestSchema['~standard'] },
  response: { '~standard': ListStreamProcessorsResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceListUsersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.ListUsers'",
    })['~standard'],
  },
  json: { '~standard': ListUsersRequestSchema['~standard'] },
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServicePutProjectPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.PutProjectPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutProjectPolicyRequestSchema['~standard'] },
  response: { '~standard': PutProjectPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceRecognizeCelebritiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.RecognizeCelebrities'",
    })['~standard'],
  },
  json: { '~standard': RecognizeCelebritiesRequestSchema['~standard'] },
  response: { '~standard': RecognizeCelebritiesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceSearchFacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.SearchFaces'",
    })['~standard'],
  },
  json: { '~standard': SearchFacesRequestSchema['~standard'] },
  response: { '~standard': SearchFacesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceSearchFacesByImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.SearchFacesByImage'",
    })['~standard'],
  },
  json: { '~standard': SearchFacesByImageRequestSchema['~standard'] },
  response: { '~standard': SearchFacesByImageResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceSearchUsersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.SearchUsers'",
    })['~standard'],
  },
  json: { '~standard': SearchUsersRequestSchema['~standard'] },
  response: { '~standard': SearchUsersResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceSearchUsersByImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.SearchUsersByImage'",
    })['~standard'],
  },
  json: { '~standard': SearchUsersByImageRequestSchema['~standard'] },
  response: { '~standard': SearchUsersByImageResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStartCelebrityRecognitionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartCelebrityRecognition'",
    })['~standard'],
  },
  json: { '~standard': StartCelebrityRecognitionRequestSchema['~standard'] },
  response: { '~standard': StartCelebrityRecognitionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStartContentModerationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartContentModeration'",
    })['~standard'],
  },
  json: { '~standard': StartContentModerationRequestSchema['~standard'] },
  response: { '~standard': StartContentModerationResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStartFaceDetectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartFaceDetection'",
    })['~standard'],
  },
  json: { '~standard': StartFaceDetectionRequestSchema['~standard'] },
  response: { '~standard': StartFaceDetectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStartFaceSearchHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartFaceSearch'",
    })['~standard'],
  },
  json: { '~standard': StartFaceSearchRequestSchema['~standard'] },
  response: { '~standard': StartFaceSearchResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStartLabelDetectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartLabelDetection'",
    })['~standard'],
  },
  json: { '~standard': StartLabelDetectionRequestSchema['~standard'] },
  response: { '~standard': StartLabelDetectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStartPersonTrackingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartPersonTracking'",
    })['~standard'],
  },
  json: { '~standard': StartPersonTrackingRequestSchema['~standard'] },
  response: { '~standard': StartPersonTrackingResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStartProjectVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartProjectVersion'",
    })['~standard'],
  },
  json: { '~standard': StartProjectVersionRequestSchema['~standard'] },
  response: { '~standard': StartProjectVersionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStartSegmentDetectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartSegmentDetection'",
    })['~standard'],
  },
  json: { '~standard': StartSegmentDetectionRequestSchema['~standard'] },
  response: { '~standard': StartSegmentDetectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStartStreamProcessorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartStreamProcessor'",
    })['~standard'],
  },
  json: { '~standard': StartStreamProcessorRequestSchema['~standard'] },
  response: { '~standard': StartStreamProcessorResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStartTextDetectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StartTextDetection'",
    })['~standard'],
  },
  json: { '~standard': StartTextDetectionRequestSchema['~standard'] },
  response: { '~standard': StartTextDetectionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStopProjectVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StopProjectVersion'",
    })['~standard'],
  },
  json: { '~standard': StopProjectVersionRequestSchema['~standard'] },
  response: { '~standard': StopProjectVersionResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceStopStreamProcessorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.StopStreamProcessor'",
    })['~standard'],
  },
  json: { '~standard': StopStreamProcessorRequestSchema['~standard'] },
  response: { '~standard': StopStreamProcessorResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceUpdateDatasetEntriesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.UpdateDatasetEntries'",
    })['~standard'],
  },
  json: { '~standard': UpdateDatasetEntriesRequestSchema['~standard'] },
  response: { '~standard': UpdateDatasetEntriesResponseSchema['~standard'] },
})

export const postXAmzTargetRekognitionServiceUpdateStreamProcessorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'RekognitionService.UpdateStreamProcessor'",
    })['~standard'],
  },
  json: { '~standard': UpdateStreamProcessorRequestSchema['~standard'] },
  response: { '~standard': UpdateStreamProcessorResponseSchema['~standard'] },
})
