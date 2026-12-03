import { t } from 'elysia'

export const FaceIdSchema = t.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export const AssociatedFaceSchema = t.Object(
  { FaceId: t.Optional(t.Intersect([FaceIdSchema, t.Unknown()])) },
  { description: 'Provides face metadata for the faces that are associated to a specific UserID.' },
)

export const AssociatedFacesListSchema = t.Array(AssociatedFaceSchema, {
  minItems: 0,
  maxItems: 100,
})

export const UserIdSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-:]+',
  minLength: 1,
  maxLength: 128,
})

export const PercentSchema = t.Number({ format: 'float', minimum: 0, maximum: 100 })

export const UnsuccessfulFaceAssociationReasonSchema = t.UnionEnum(
  ['FACE_NOT_FOUND', 'ASSOCIATED_TO_A_DIFFERENT_USER', 'LOW_MATCH_CONFIDENCE'],
  { default: undefined },
)

export const UnsuccessfulFaceAssociationReasonsSchema = t.Array(
  UnsuccessfulFaceAssociationReasonSchema,
)

export const UnsuccessfulFaceAssociationSchema = t.Object(
  {
    FaceId: t.Optional(t.Intersect([FaceIdSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Reasons: t.Optional(t.Intersect([UnsuccessfulFaceAssociationReasonsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully associated.',
  },
)

export const UnsuccessfulFaceAssociationListSchema = t.Array(UnsuccessfulFaceAssociationSchema, {
  minItems: 0,
  maxItems: 500,
})

export const UserStatusSchema = t.UnionEnum(['ACTIVE', 'UPDATING', 'CREATING', 'CREATED'], {
  default: undefined,
})

export const AssociateFacesResponseSchema = t.Object(
  {
    AssociatedFaces: t.Optional(t.Intersect([AssociatedFacesListSchema, t.Unknown()])),
    UnsuccessfulFaceAssociations: t.Optional(
      t.Intersect([UnsuccessfulFaceAssociationListSchema, t.Unknown()]),
    ),
    UserStatus: t.Optional(t.Intersect([UserStatusSchema, t.Unknown()])),
  },
  {
    example: {
      AssociatedFaces: [{ FaceId: '35ebbb41-7f67-4263-908d-dd0ecba05ab9' }],
      UnsuccessfulFaceAssociations: [
        {
          Confidence: 0.9375374913215637,
          FaceId: 'f5817d37-94f6-4335-bfee-6cf79a3d806e',
          Reasons: ['LOW_MATCH_CONFIDENCE'],
        },
        {
          FaceId: '851cb847-dccc-4fea-9309-9f4805967855',
          Reasons: ['ASSOCIATED_TO_A_DIFFERENT_USER'],
          UserId: 'demoUser2',
        },
      ],
      UserStatus: 'UPDATING',
    },
  },
)

export const CollectionIdSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-]+',
  minLength: 1,
  maxLength: 255,
})

export const UserFaceIdListSchema = t.Array(FaceIdSchema, { minItems: 1, maxItems: 100 })

export const ClientRequestTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export const AssociateFacesRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    UserId: t.Intersect([UserIdSchema, t.Unknown()]),
    FaceIds: t.Intersect([UserFaceIdListSchema, t.Unknown()]),
    UserMatchThreshold: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'AssociateFacesRequest' },
)

export const InvalidParameterExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ProvisionedThroughputExceededExceptionSchema = t.Unknown()

export const IdempotentParameterMismatchExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const FloatSchema = t.Number({ format: 'float' })

export const BoundingBoxSchema = t.Object(
  {
    Width: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Height: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Left: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Top: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Identifies the bounding box around the label, face, text, object of interest, or personal protective equipment. The <code>left</code> (x-coordinate) and <code>top</code> (y-coordinate) are coordinates representing the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>The <code>top</code> and <code>left</code> values returned are ratios of the overall image size. For example, if the input image is 700x200 pixels, and the top-left coordinate of the bounding box is 350x50 pixels, the API returns a <code>left</code> value of 0.5 (350/700) and a <code>top</code> value of 0.25 (50/200).</p> <p>The <code>width</code> and <code>height</code> values represent the dimensions of the bounding box as a ratio of the overall image dimension. For example, if the input image is 700x200 pixels, and the bounding box width is 70 pixels, the width returned is 0.1. </p> <note> <p> The bounding box coordinates can have negative values. For example, if Amazon Rekognition is able to detect a face that is at the image edge and is only partially visible, the service can return coordinates that are outside the image bounds and, depending on the image edge, you might get negative values or values greater than 1 for the <code>left</code> or <code>top</code> values. </p> </note>',
  },
)

export const ComparedSourceImageFaceSchema = t.Object(
  {
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Type that describes the face Amazon Rekognition chose to compare with the faces in the target. This contains a bounding box for the selected face and confidence level that the bounding box contains a face. Note that Amazon Rekognition selects the largest face in the source image for this comparison. ',
  },
)

export const LandmarkTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LandmarkSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([LandmarkTypeSchema, t.Unknown()])),
    X: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Y: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: 'Indicates the location of the landmark on the face.' },
)

export const LandmarksSchema = t.Array(LandmarkSchema)

export const DegreeSchema = t.Number({ format: 'float', minimum: -180, maximum: 180 })

export const PoseSchema = t.Object(
  {
    Roll: t.Optional(t.Intersect([DegreeSchema, t.Unknown()])),
    Yaw: t.Optional(t.Intersect([DegreeSchema, t.Unknown()])),
    Pitch: t.Optional(t.Intersect([DegreeSchema, t.Unknown()])),
  },
  { description: 'Indicates the pose of the face as determined by its pitch, roll, and yaw.' },
)

export const ImageQualitySchema = t.Object(
  {
    Brightness: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Sharpness: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: 'Identifies face image brightness and sharpness. ' },
)

export const EmotionNameSchema = t.UnionEnum(
  ['HAPPY', 'SAD', 'ANGRY', 'CONFUSED', 'DISGUSTED', 'SURPRISED', 'CALM', 'UNKNOWN', 'FEAR'],
  { default: undefined },
)

export const EmotionSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([EmotionNameSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      "The emotions that appear to be expressed on the face, and the confidence level in the determination. The API is only making a determination of the physical appearance of a person's face. It is not a determination of the person’s internal emotional state and should not be used in such a way. For example, a person pretending to have a sad face might not be sad emotionally.",
  },
)

export const EmotionsSchema = t.Array(EmotionSchema)

export const BooleanSchema = t.Boolean()

export const SmileSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether or not the face is smiling, and the confidence level in the determination.',
  },
)

export const ComparedFaceSchema = t.Object(
  {
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Landmarks: t.Optional(t.Intersect([LandmarksSchema, t.Unknown()])),
    Pose: t.Optional(t.Intersect([PoseSchema, t.Unknown()])),
    Quality: t.Optional(t.Intersect([ImageQualitySchema, t.Unknown()])),
    Emotions: t.Optional(t.Intersect([EmotionsSchema, t.Unknown()])),
    Smile: t.Optional(t.Intersect([SmileSchema, t.Unknown()])),
  },
  {
    description:
      'Provides face metadata for target image faces that are analyzed by <code>CompareFaces</code> and <code>RecognizeCelebrities</code>.',
  },
)

export const CompareFacesMatchSchema = t.Object(
  {
    Similarity: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Face: t.Optional(t.Intersect([ComparedFaceSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a face in a target image that matches the source image face analyzed by <code>CompareFaces</code>. The <code>Face</code> property contains the bounding box of the face in the target image. The <code>Similarity</code> property is the confidence that the source image face matches the face in the bounding box.',
  },
)

export const CompareFacesMatchListSchema = t.Array(CompareFacesMatchSchema)

export const CompareFacesUnmatchListSchema = t.Array(ComparedFaceSchema)

export const OrientationCorrectionSchema = t.UnionEnum(
  ['ROTATE_0', 'ROTATE_90', 'ROTATE_180', 'ROTATE_270'],
  { default: undefined },
)

export const CompareFacesResponseSchema = t.Object(
  {
    SourceImageFace: t.Optional(t.Intersect([ComparedSourceImageFaceSchema, t.Unknown()])),
    FaceMatches: t.Optional(t.Intersect([CompareFacesMatchListSchema, t.Unknown()])),
    UnmatchedFaces: t.Optional(t.Intersect([CompareFacesUnmatchListSchema, t.Unknown()])),
    SourceImageOrientationCorrection: t.Optional(
      t.Intersect([OrientationCorrectionSchema, t.Unknown()]),
    ),
    TargetImageOrientationCorrection: t.Optional(
      t.Intersect([OrientationCorrectionSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      FaceMatches: [
        {
          Face: {
            BoundingBox: {
              Height: 0.33481481671333313,
              Left: 0.31888890266418457,
              Top: 0.4933333396911621,
              Width: 0.25,
            },
            Confidence: 99.9991226196289,
          },
          Similarity: 100,
        },
      ],
      SourceImageFace: {
        BoundingBox: {
          Height: 0.33481481671333313,
          Left: 0.31888890266418457,
          Top: 0.4933333396911621,
          Width: 0.25,
        },
        Confidence: 99.9991226196289,
      },
    },
  },
)

export const ImageBlobSchema = t.String({ minLength: 1, maxLength: 5242880 })

export const S3BucketSchema = t.String({
  pattern: '[0-9A-Za-z\\.\\-_]*',
  minLength: 3,
  maxLength: 255,
})

export const S3ObjectNameSchema = t.String({ minLength: 1, maxLength: 1024 })

export const S3ObjectVersionSchema = t.String({ minLength: 1, maxLength: 1024 })

export const S3ObjectSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([S3ObjectNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([S3ObjectVersionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides the S3 bucket name and object name.</p> <p>The region for the S3 bucket containing the S3 object must match the region you use for Amazon Rekognition operations.</p> <p>For Amazon Rekognition to process an S3 object, the user must have permission to access the S3 object. For more information, see How Amazon Rekognition works with IAM in the Amazon Rekognition Developer Guide. </p>',
  },
)

export const ImageSchema = t.Object(
  {
    Bytes: t.Optional(t.Intersect([ImageBlobSchema, t.Unknown()])),
    S3Object: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides the input image either as bytes or an S3 object.</p> <p>You pass image bytes to an Amazon Rekognition API operation by using the <code>Bytes</code> property. For example, you would use the <code>Bytes</code> property to pass an image loaded from a local file system. Image bytes passed by using the <code>Bytes</code> property must be base64-encoded. Your code may not need to encode image bytes if you are using an AWS SDK to call Amazon Rekognition API operations. </p> <p>For more information, see Analyzing an Image Loaded from a Local File System in the Amazon Rekognition Developer Guide.</p> <p> You pass images stored in an S3 bucket to an Amazon Rekognition API operation by using the <code>S3Object</code> property. Images stored in an S3 bucket do not need to be base64-encoded.</p> <p>The region for the S3 bucket containing the S3 object must match the region you use for Amazon Rekognition operations.</p> <p>If you use the AWS CLI to call Amazon Rekognition operations, passing image bytes using the Bytes property is not supported. You must first upload the image to an Amazon S3 bucket and then call the operation using the S3Object property.</p> <p>For Amazon Rekognition to process an S3 object, the user must have permission to access the S3 object. For more information, see How Amazon Rekognition works with IAM in the Amazon Rekognition Developer Guide. </p>',
  },
)

export const QualityFilterSchema = t.UnionEnum(['NONE', 'AUTO', 'LOW', 'MEDIUM', 'HIGH'], {
  default: undefined,
})

export const CompareFacesRequestSchema = t.Object(
  {
    SourceImage: t.Intersect([ImageSchema, t.Unknown()]),
    TargetImage: t.Intersect([ImageSchema, t.Unknown()]),
    SimilarityThreshold: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    QualityFilter: t.Optional(t.Intersect([QualityFilterSchema, t.Unknown()])),
  },
  { title: 'CompareFacesRequest' },
)

export const InvalidS3ObjectExceptionSchema = t.Unknown()

export const ImageTooLargeExceptionSchema = t.Unknown()

export const InvalidImageFormatExceptionSchema = t.Unknown()

export const ProjectVersionArnSchema = t.String({
  pattern:
    '(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/version\\/[a-zA-Z0-9_.\\-]{1,255}\\/[0-9]+$)',
  minLength: 20,
  maxLength: 2048,
})

export const CopyProjectVersionResponseSchema = t.Object(
  { ProjectVersionArn: t.Optional(t.Intersect([ProjectVersionArnSchema, t.Unknown()])) },
  {
    example: {
      ProjectVersionArn:
        'arn:aws:rekognition:us-east-1:555555555555:project/DestinationProject/version/DestinationVersionName_cross_account/16567050987651',
    },
  },
)

export const ProjectArnSchema = t.String({
  pattern:
    '(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/[0-9]+$)',
  minLength: 20,
  maxLength: 2048,
})

export const VersionNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-]+',
  minLength: 1,
  maxLength: 255,
})

export const S3KeyPrefixSchema = t.String({ maxLength: 1024 })

export const OutputConfigSchema = t.Object(
  {
    S3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    S3KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
  },
  { description: 'The S3 bucket and folder location where training output is placed.' },
)

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 200,
})

export const KmsKeyIdSchema = t.String({
  pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
  minLength: 1,
  maxLength: 2048,
})

export const CopyProjectVersionRequestSchema = t.Object(
  {
    SourceProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
    SourceProjectVersionArn: t.Intersect([ProjectVersionArnSchema, t.Unknown()]),
    DestinationProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
    VersionName: t.Intersect([VersionNameSchema, t.Unknown()]),
    OutputConfig: t.Intersect([OutputConfigSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { title: 'CopyProjectVersionRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const UIntegerSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const StringSchema = t.String()

export const CreateCollectionResponseSchema = t.Object(
  {
    StatusCode: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    CollectionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FaceModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      CollectionArn: 'aws:rekognition:us-west-2:123456789012:collection/myphotos',
      StatusCode: 200,
    },
  },
)

export const CreateCollectionRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateCollectionRequest' },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const DatasetArnSchema = t.String({
  pattern:
    '(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/dataset\\/(train|test)\\/[0-9]+$)',
  minLength: 20,
  maxLength: 2048,
})

export const CreateDatasetResponseSchema = t.Object(
  { DatasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])) },
  {
    example: {
      DatasetArn:
        'arn:aws:rekognition:us-east-1:111122223333:project/my-project/dataset/train/1690476084535',
    },
  },
)

export const GroundTruthManifestSchema = t.Object(
  { S3Object: t.Optional(S3ObjectSchema) },
  {
    description:
      'The S3 bucket that contains an Amazon Sagemaker Ground Truth format manifest file. ',
  },
)

export const DatasetSourceSchema = t.Object(
  {
    GroundTruthManifest: t.Optional(GroundTruthManifestSchema),
    DatasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
  },
  {
    description:
      "<p> The source that Amazon Rekognition Custom Labels uses to create a dataset. To use an Amazon Sagemaker format manifest file, specify the S3 bucket location in the <code>GroundTruthManifest</code> field. The S3 bucket must be in your AWS account. To create a copy of an existing dataset, specify the Amazon Resource Name (ARN) of an existing dataset in <code>DatasetArn</code>.</p> <p>You need to specify a value for <code>DatasetArn</code> or <code>GroundTruthManifest</code>, but not both. if you supply both values, or if you don't specify any values, an InvalidParameterException exception occurs. </p> <p>For more information, see <a>CreateDataset</a>.</p>",
  },
)

export const DatasetTypeSchema = t.UnionEnum(['TRAIN', 'TEST'], { default: undefined })

export const CreateDatasetRequestSchema = t.Object(
  {
    DatasetSource: t.Optional(t.Intersect([DatasetSourceSchema, t.Unknown()])),
    DatasetType: t.Intersect([DatasetTypeSchema, t.Unknown()]),
    ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
  },
  { title: 'CreateDatasetRequest' },
)

export const LivenessSessionIdSchema = t.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 36,
  maxLength: 36,
})

export const CreateFaceLivenessSessionResponseSchema = t.Object({
  SessionId: t.Intersect([LivenessSessionIdSchema, t.Unknown()]),
})

export const LivenessS3KeyPrefixSchema = t.String({ pattern: '\\S*', maxLength: 950 })

export const LivenessOutputConfigSchema = t.Object(
  {
    S3Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    S3KeyPrefix: t.Optional(t.Intersect([LivenessS3KeyPrefixSchema, t.Unknown()])),
  },
  {
    description:
      "Contains settings that specify the location of an Amazon S3 bucket used to store the output of a Face Liveness session. Note that the S3 bucket must be located in the caller's AWS account and in the same region as the Face Liveness end-point. Additionally, the Amazon S3 object keys are auto-generated by the Face Liveness system. ",
  },
)

export const AuditImagesLimitSchema = t.Integer({ minimum: 0, maximum: 4 })

export const CreateFaceLivenessSessionRequestSettingsSchema = t.Object(
  {
    OutputConfig: t.Optional(t.Intersect([LivenessOutputConfigSchema, t.Unknown()])),
    AuditImagesLimit: t.Optional(t.Intersect([AuditImagesLimitSchema, t.Unknown()])),
  },
  {
    description:
      'A session settings object. It contains settings for the operation to be performed. It accepts arguments for OutputConfig and AuditImagesLimit.',
  },
)

export const CreateFaceLivenessSessionRequestSchema = t.Object(
  {
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    Settings: t.Optional(
      t.Intersect([CreateFaceLivenessSessionRequestSettingsSchema, t.Unknown()]),
    ),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'CreateFaceLivenessSessionRequest' },
)

export const CreateProjectResponseSchema = t.Object(
  { ProjectArn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])) },
  {
    example: {
      ProjectArn: 'arn:aws:rekognition:us-east-1:111122223333:project/my-project/1690405809285',
    },
  },
)

export const ProjectNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-]+',
  minLength: 1,
  maxLength: 255,
})

export const CreateProjectRequestSchema = t.Object(
  { ProjectName: t.Intersect([ProjectNameSchema, t.Unknown()]) },
  { title: 'CreateProjectRequest' },
)

export const CreateProjectVersionResponseSchema = t.Object(
  { ProjectVersionArn: t.Optional(t.Intersect([ProjectVersionArnSchema, t.Unknown()])) },
  {
    example: {
      ProjectVersionArn:
        'arn:aws:rekognition:us-east-1:111122223333:project/my-project/version/1/1690556751958',
    },
  },
)

export const AssetSchema = t.Object(
  { GroundTruthManifest: t.Optional(GroundTruthManifestSchema) },
  {
    description:
      'Assets are the images that you use to train and evaluate a model version. Assets can also contain validation information that you use to debug a failed model training. ',
  },
)

export const AssetsSchema = t.Array(AssetSchema)

export const TrainingDataSchema = t.Object(
  { Assets: t.Optional(t.Intersect([AssetsSchema, t.Unknown()])) },
  { description: 'The dataset used for training.' },
)

export const TestingDataSchema = t.Object(
  {
    Assets: t.Optional(t.Intersect([AssetsSchema, t.Unknown()])),
    AutoCreate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The dataset used for testing. Optionally, if <code>AutoCreate</code> is set, Amazon Rekognition Custom Labels uses the training dataset to create a test dataset with a temporary split of the training dataset. ',
  },
)

export const CreateProjectVersionRequestSchema = t.Object(
  {
    ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
    VersionName: t.Intersect([VersionNameSchema, t.Unknown()]),
    OutputConfig: t.Intersect([OutputConfigSchema, t.Unknown()]),
    TrainingData: t.Optional(t.Intersect([TrainingDataSchema, t.Unknown()])),
    TestingData: t.Optional(t.Intersect([TestingDataSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { title: 'CreateProjectVersionRequest' },
)

export const StreamProcessorArnSchema = t.String({
  pattern: '(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:streamprocessor\\/.+$)',
})

export const CreateStreamProcessorResponseSchema = t.Object({
  StreamProcessorArn: t.Optional(t.Intersect([StreamProcessorArnSchema, t.Unknown()])),
})

export const KinesisVideoArnSchema = t.String({
  pattern: '(^arn:([a-z\\d-]+):kinesisvideo:([a-z\\d-]+):\\d{12}:.+$)',
})

export const KinesisVideoStreamSchema = t.Object(
  { Arn: t.Optional(t.Intersect([KinesisVideoArnSchema, t.Unknown()])) },
  {
    description:
      'Kinesis video stream stream that provides the source streaming video for a Amazon Rekognition Video stream processor. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
  },
)

export const StreamProcessorInputSchema = t.Object(
  { KinesisVideoStream: t.Optional(t.Intersect([KinesisVideoStreamSchema, t.Unknown()])) },
  { description: 'Information about the source streaming video. ' },
)

export const KinesisDataArnSchema = t.String({
  pattern: '(^arn:([a-z\\d-]+):kinesis:([a-z\\d-]+):\\d{12}:.+$)',
})

export const KinesisDataStreamSchema = t.Object(
  { Arn: t.Optional(t.Intersect([KinesisDataArnSchema, t.Unknown()])) },
  {
    description:
      'The Kinesis data stream Amazon Rekognition to which the analysis results of a Amazon Rekognition stream processor are streamed. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
  },
)

export const S3DestinationSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    KeyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
  },
  {
    description:
      ' The Amazon S3 bucket location to which Amazon Rekognition publishes the detailed inference results of a video analysis operation. These results include the name of the stream processor resource, the session ID of the stream processing session, and labeled timestamps and bounding boxes for detected labels. ',
  },
)

export const StreamProcessorOutputSchema = t.Object(
  {
    KinesisDataStream: t.Optional(t.Intersect([KinesisDataStreamSchema, t.Unknown()])),
    S3Destination: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the Amazon Kinesis Data Streams stream to which a Amazon Rekognition Video stream processor streams the results of a video analysis. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
  },
)

export const StreamProcessorNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-]+',
  minLength: 1,
  maxLength: 128,
})

export const FaceSearchSettingsSchema = t.Object(
  {
    CollectionId: t.Optional(t.Intersect([CollectionIdSchema, t.Unknown()])),
    FaceMatchThreshold: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Input face recognition parameters for an Amazon Rekognition stream processor. Includes the collection to use for face recognition and the face attributes to detect. Defining the settings is required in the request parameter for <a>CreateStreamProcessor</a>.',
  },
)

export const ConnectedHomeLabelSchema = t.String()

export const ConnectedHomeLabelsSchema = t.Array(ConnectedHomeLabelSchema, {
  minItems: 1,
  maxItems: 128,
})

export const ConnectedHomeSettingsSchema = t.Object(
  {
    Labels: t.Intersect([ConnectedHomeLabelsSchema, t.Unknown()]),
    MinConfidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      ' Label detection settings to use on a streaming video. Defining the settings is required in the request parameter for <a>CreateStreamProcessor</a>. Including this setting in the <code>CreateStreamProcessor</code> request enables you to use the stream processor for label detection. You can then select what you want the stream processor to detect, such as people or pets. When the stream processor has started, one notification is sent for each object class specified. For example, if packages and pets are selected, one SNS notification is published the first time a package is detected and one SNS notification is published the first time a pet is detected, as well as an end-of-session summary. ',
  },
)

export const StreamProcessorSettingsSchema = t.Object(
  {
    FaceSearch: t.Optional(t.Intersect([FaceSearchSettingsSchema, t.Unknown()])),
    ConnectedHome: t.Optional(ConnectedHomeSettingsSchema),
  },
  {
    description:
      'Input parameters used in a streaming video analyzed by a Amazon Rekognition stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels. ',
  },
)

export const RoleArnSchema = t.String({
  pattern: 'arn:aws:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
})

export const SNSTopicArnSchema = t.String({ pattern: '(^arn:aws:sns:.*:\\w{12}:.+$)' })

export const StreamProcessorNotificationChannelSchema = t.Object(
  { SNSTopicArn: t.Intersect([SNSTopicArnSchema, t.Unknown()]) },
  {
    description:
      '<p>The Amazon Simple Notification Service topic to which Amazon Rekognition publishes the object detection results and completion status of a video analysis operation.</p> <p>Amazon Rekognition publishes a notification the first time an object of interest or a person is detected in the video stream. For example, if Amazon Rekognition detects a person at second 2, a pet at second 4, and a person again at second 5, Amazon Rekognition sends 2 object class detected notifications, one for a person at second 2 and one for a pet at second 4.</p> <p>Amazon Rekognition also publishes an an end-of-session notification with a summary when the stream processing session is complete.</p>',
  },
)

export const PointSchema = t.Object(
  {
    X: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Y: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The X and Y coordinates of a point on an image or video frame. The X and Y values are ratios of the overall image size or video resolution. For example, if an input image is 700x200 and the values are X=0.5 and Y=0.25, then the point is at the (350,50) pixel coordinate on the image.</p> <p>An array of <code>Point</code> objects makes up a <code>Polygon</code>. A <code>Polygon</code> is returned by <a>DetectText</a> and by <a>DetectCustomLabels</a> <code>Polygon</code> represents a fine-grained polygon around a detected item. For more information, see Geometry in the Amazon Rekognition Developer Guide. </p>',
  },
)

export const PolygonSchema = t.Array(PointSchema)

export const RegionOfInterestSchema = t.Object(
  {
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Polygon: t.Optional(t.Intersect([PolygonSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies a location within the frame that Rekognition checks for objects of interest such as text, labels, or faces. It uses a <code>BoundingBox</code> or <code>Polygon</code> to set a region of the screen.</p> <p>A word, face, or label is included in the region if it is more than half in that region. If there is more than one region, the word, face, or label is compared with all regions of the screen. Any object of interest that is more than half in a region is kept in the results.</p>',
  },
)

export const RegionsOfInterestSchema = t.Array(RegionOfInterestSchema, {
  minItems: 0,
  maxItems: 10,
})

export const StreamProcessorDataSharingPreferenceSchema = t.Object(
  { OptIn: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      ' Allows you to opt in or opt out to share data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
  },
)

export const CreateStreamProcessorRequestSchema = t.Object(
  {
    Input: t.Intersect([StreamProcessorInputSchema, t.Unknown()]),
    Output: t.Intersect([StreamProcessorOutputSchema, t.Unknown()]),
    Name: t.Intersect([StreamProcessorNameSchema, t.Unknown()]),
    Settings: t.Intersect([StreamProcessorSettingsSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    NotificationChannel: t.Optional(StreamProcessorNotificationChannelSchema),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    RegionsOfInterest: t.Optional(t.Intersect([RegionsOfInterestSchema, t.Unknown()])),
    DataSharingPreference: t.Optional(
      t.Intersect([StreamProcessorDataSharingPreferenceSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateStreamProcessorRequest' },
)

export const CreateUserResponseSchema = t.Object({})

export const CreateUserRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    UserId: t.Intersect([UserIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'CreateUserRequest' },
)

export const DeleteCollectionResponseSchema = t.Object(
  { StatusCode: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])) },
  { example: { StatusCode: 200 } },
)

export const DeleteCollectionRequestSchema = t.Object(
  { CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]) },
  { title: 'DeleteCollectionRequest' },
)

export const DeleteDatasetResponseSchema = t.Object({}, { example: {} })

export const DeleteDatasetRequestSchema = t.Object(
  { DatasetArn: t.Intersect([DatasetArnSchema, t.Unknown()]) },
  { title: 'DeleteDatasetRequest' },
)

export const FaceIdListSchema = t.Array(FaceIdSchema, { minItems: 1, maxItems: 4096 })

export const UnsuccessfulFaceDeletionReasonSchema = t.UnionEnum(
  ['ASSOCIATED_TO_AN_EXISTING_USER', 'FACE_NOT_FOUND'],
  { default: undefined },
)

export const UnsuccessfulFaceDeletionReasonsSchema = t.Array(UnsuccessfulFaceDeletionReasonSchema)

export const UnsuccessfulFaceDeletionSchema = t.Object(
  {
    FaceId: t.Optional(t.Intersect([FaceIdSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    Reasons: t.Optional(t.Intersect([UnsuccessfulFaceDeletionReasonsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully deleted.',
  },
)

export const UnsuccessfulFaceDeletionsListSchema = t.Array(UnsuccessfulFaceDeletionSchema, {
  minItems: 0,
  maxItems: 4096,
})

export const DeleteFacesResponseSchema = t.Object(
  {
    DeletedFaces: t.Optional(t.Intersect([FaceIdListSchema, t.Unknown()])),
    UnsuccessfulFaceDeletions: t.Optional(
      t.Intersect([UnsuccessfulFaceDeletionsListSchema, t.Unknown()]),
    ),
  },
  { example: { DeletedFaces: ['ff43d742-0c13-5d16-a3e8-03d3f58e980b'] } },
)

export const DeleteFacesRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    FaceIds: t.Intersect([FaceIdListSchema, t.Unknown()]),
  },
  { title: 'DeleteFacesRequest' },
)

export const ProjectStatusSchema = t.UnionEnum(['CREATING', 'CREATED', 'DELETING'], {
  default: undefined,
})

export const DeleteProjectResponseSchema = t.Object(
  { Status: t.Optional(t.Intersect([ProjectStatusSchema, t.Unknown()])) },
  { example: { Status: 'DELETING' } },
)

export const DeleteProjectRequestSchema = t.Object(
  { ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]) },
  { title: 'DeleteProjectRequest' },
)

export const DeleteProjectPolicyResponseSchema = t.Object({}, { example: {} })

export const ProjectPolicyNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-]+',
  minLength: 1,
  maxLength: 128,
})

export const ProjectPolicyRevisionIdSchema = t.String({ pattern: '[0-9A-Fa-f]+', maxLength: 64 })

export const DeleteProjectPolicyRequestSchema = t.Object(
  {
    ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
    PolicyName: t.Intersect([ProjectPolicyNameSchema, t.Unknown()]),
    PolicyRevisionId: t.Optional(t.Intersect([ProjectPolicyRevisionIdSchema, t.Unknown()])),
  },
  { title: 'DeleteProjectPolicyRequest' },
)

export const InvalidPolicyRevisionIdExceptionSchema = t.Unknown()

export const ProjectVersionStatusSchema = t.UnionEnum(
  [
    'TRAINING_IN_PROGRESS',
    'TRAINING_COMPLETED',
    'TRAINING_FAILED',
    'STARTING',
    'RUNNING',
    'FAILED',
    'STOPPING',
    'STOPPED',
    'DELETING',
    'COPYING_IN_PROGRESS',
    'COPYING_COMPLETED',
    'COPYING_FAILED',
  ],
  { default: undefined },
)

export const DeleteProjectVersionResponseSchema = t.Object(
  { Status: t.Optional(t.Intersect([ProjectVersionStatusSchema, t.Unknown()])) },
  { example: { Status: 'DELETING' } },
)

export const DeleteProjectVersionRequestSchema = t.Object(
  { ProjectVersionArn: t.Intersect([ProjectVersionArnSchema, t.Unknown()]) },
  { title: 'DeleteProjectVersionRequest' },
)

export const DeleteStreamProcessorResponseSchema = t.Object({})

export const DeleteStreamProcessorRequestSchema = t.Object(
  { Name: t.Intersect([StreamProcessorNameSchema, t.Unknown()]) },
  { title: 'DeleteStreamProcessorRequest' },
)

export const DeleteUserResponseSchema = t.Object({})

export const DeleteUserRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    UserId: t.Intersect([UserIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'DeleteUserRequest' },
)

export const ULongSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const DateTimeSchema = t.Date()

export const DescribeCollectionResponseSchema = t.Object({
  FaceCount: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
  FaceModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CollectionARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  UserCount: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
})

export const DescribeCollectionRequestSchema = t.Object(
  { CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]) },
  { title: 'DescribeCollectionRequest' },
)

export const DatasetStatusSchema = t.UnionEnum(
  [
    'CREATE_IN_PROGRESS',
    'CREATE_COMPLETE',
    'CREATE_FAILED',
    'UPDATE_IN_PROGRESS',
    'UPDATE_COMPLETE',
    'UPDATE_FAILED',
    'DELETE_IN_PROGRESS',
  ],
  { default: undefined },
)

export const StatusMessageSchema = t.String()

export const DatasetStatusMessageCodeSchema = t.UnionEnum(
  ['SUCCESS', 'SERVICE_ERROR', 'CLIENT_ERROR'],
  { default: undefined },
)

export const DatasetStatsSchema = t.Object(
  {
    LabeledEntries: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    TotalEntries: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    TotalLabels: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    ErrorEntries: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' Provides statistics about a dataset. For more information, see <a>DescribeDataset</a>. ',
  },
)

export const DatasetDescriptionSchema = t.Object(
  {
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    StatusMessageCode: t.Optional(t.Intersect([DatasetStatusMessageCodeSchema, t.Unknown()])),
    DatasetStats: t.Optional(t.Intersect([DatasetStatsSchema, t.Unknown()])),
  },
  {
    description:
      '<p> A description for a dataset. For more information, see <a>DescribeDataset</a>.</p> <p>The status fields <code>Status</code>, <code>StatusMessage</code>, and <code>StatusMessageCode</code> reflect the last operation on the dataset. </p>',
  },
)

export const DescribeDatasetResponseSchema = t.Object(
  { DatasetDescription: t.Optional(t.Intersect([DatasetDescriptionSchema, t.Unknown()])) },
  {
    example: {
      DatasetDescription: {
        CreationTimestamp: '2023-07-27T09:41:24.738000-07:00',
        DatasetStats: { ErrorEntries: 0, LabeledEntries: 15, TotalEntries: 15, TotalLabels: 9 },
        LastUpdatedTimestamp: '2023-07-28T09:46:45.406000-07:00',
        Status: 'UPDATE_FAILED',
        StatusMessage: 'The manifest file contains images from multiple S3 buckets.',
        StatusMessageCode: 'CLIENT_ERROR',
      },
    },
  },
)

export const DescribeDatasetRequestSchema = t.Object(
  { DatasetArn: t.Intersect([DatasetArnSchema, t.Unknown()]) },
  { title: 'DescribeDatasetRequest' },
)

export const InferenceUnitsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ValidationDataSchema = t.Object(
  { Assets: t.Optional(t.Intersect([AssetsSchema, t.Unknown()])) },
  {
    description:
      '<p>Contains the Amazon S3 bucket location of the validation data for a model training job. </p> <p>The validation data includes error information for individual JSON Lines in the dataset. For more information, see <i>Debugging a Failed Model Training</i> in the Amazon Rekognition Custom Labels Developer Guide. </p> <p>You get the <code>ValidationData</code> object for the training dataset (<a>TrainingDataResult</a>) and the test dataset (<a>TestingDataResult</a>) by calling <a>DescribeProjectVersions</a>. </p> <p>The assets array contains a single <a>Asset</a> object. The <a>GroundTruthManifest</a> field of the Asset object contains the S3 bucket location of the validation data. </p>',
  },
)

export const TrainingDataResultSchema = t.Object(
  {
    Input: t.Optional(t.Intersect([TrainingDataSchema, t.Unknown()])),
    Output: t.Optional(t.Intersect([TrainingDataSchema, t.Unknown()])),
    Validation: t.Optional(t.Intersect([ValidationDataSchema, t.Unknown()])),
  },
  {
    description:
      'Sagemaker Groundtruth format manifest files for the input, output and validation datasets that are used and created during testing.',
  },
)

export const TestingDataResultSchema = t.Object(
  {
    Input: t.Optional(t.Intersect([TestingDataSchema, t.Unknown()])),
    Output: t.Optional(t.Intersect([TestingDataSchema, t.Unknown()])),
    Validation: t.Optional(t.Intersect([ValidationDataSchema, t.Unknown()])),
  },
  {
    description:
      'Sagemaker Groundtruth format manifest files for the input, output and validation datasets that are used and created during testing.',
  },
)

export const SummarySchema = t.Object(
  { S3Object: t.Optional(S3ObjectSchema) },
  {
    description:
      '<p>The S3 bucket that contains the training summary. The training summary includes aggregated evaluation metrics for the entire testing dataset and metrics for each individual label. </p> <p>You get the training summary S3 bucket location by calling <a>DescribeProjectVersions</a>. </p>',
  },
)

export const EvaluationResultSchema = t.Object(
  {
    F1Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Summary: t.Optional(t.Intersect([SummarySchema, t.Unknown()])),
  },
  { description: 'The evaluation results for the training of a model.' },
)

export const ProjectVersionDescriptionSchema = t.Object(
  {
    ProjectVersionArn: t.Optional(t.Intersect([ProjectVersionArnSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    MinInferenceUnits: t.Optional(t.Intersect([InferenceUnitsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ProjectVersionStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    BillableTrainingTimeInSeconds: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    TrainingEndTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    OutputConfig: t.Optional(t.Intersect([OutputConfigSchema, t.Unknown()])),
    TrainingDataResult: t.Optional(t.Intersect([TrainingDataResultSchema, t.Unknown()])),
    TestingDataResult: t.Optional(t.Intersect([TestingDataResultSchema, t.Unknown()])),
    EvaluationResult: t.Optional(t.Intersect([EvaluationResultSchema, t.Unknown()])),
    ManifestSummary: t.Optional(t.Intersect([GroundTruthManifestSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    MaxInferenceUnits: t.Optional(t.Intersect([InferenceUnitsSchema, t.Unknown()])),
    SourceProjectVersionArn: t.Optional(t.Intersect([ProjectVersionArnSchema, t.Unknown()])),
  },
  { description: 'A description of a version of an Amazon Rekognition Custom Labels model.' },
)

export const ProjectVersionDescriptionsSchema = t.Array(ProjectVersionDescriptionSchema)

export const ExtendedPaginationTokenSchema = t.String({ maxLength: 1024 })

export const DescribeProjectVersionsResponseSchema = t.Object(
  {
    ProjectVersionDescriptions: t.Optional(
      t.Intersect([ProjectVersionDescriptionsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([ExtendedPaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      NextToken: '',
      ProjectVersionDescriptions: [
        {
          BillableTrainingTimeInSeconds: 1899,
          CreationTimestamp: '2023-07-28T08:05:51.958000-07:00',
          EvaluationResult: {
            F1Score: 1,
            Summary: {
              S3Object: {
                Bucket: 'custom-labels-console-us-east-1-111111111',
                Name: 'my-model-output/EvaluationResultSummary-my-project-1.json',
              },
            },
          },
          ManifestSummary: {
            S3Object: {
              Bucket: 'custom-labels-console-us-east-1-111111111',
              Name: 'my-model-output/ManifestSummary-my-project-1.json',
            },
          },
          OutputConfig: {
            S3Bucket: 'custom-labels-console-us-east-1-111111111',
            S3KeyPrefix: 'my-model-output',
          },
          ProjectVersionArn:
            'arn:aws:rekognition:us-east-1:111122223333:project/my-project/version/1/1690556751958',
          Status: 'TRAINING_COMPLETED',
          StatusMessage: 'The model is ready to run.',
          TestingDataResult: {
            Input: { AutoCreate: false },
            Output: {
              Assets: [
                {
                  GroundTruthManifest: {
                    S3Object: {
                      Bucket: 'custom-labels-console-us-east-1-111111111',
                      Name: 'my-model-output/TestingGroundTruth-my-project-1.json',
                    },
                  },
                },
              ],
              AutoCreate: false,
            },
            Validation: {
              Assets: [
                {
                  GroundTruthManifest: {
                    S3Object: {
                      Bucket: 'custom-labels-console-us-east-1-111111111',
                      Name: 'my-model-output/TestingManifestWithValidation-my-project-1.json',
                    },
                  },
                },
              ],
            },
          },
          TrainingDataResult: {
            Input: {},
            Output: {
              Assets: [
                {
                  GroundTruthManifest: {
                    S3Object: {
                      Bucket: 'custom-labels-console-us-east-1-111111111',
                      Name: 'my-model-output/TrainingGroundTruth-my-project-1.json',
                    },
                  },
                },
              ],
            },
            Validation: {
              Assets: [
                {
                  GroundTruthManifest: {
                    S3Object: {
                      Bucket: 'custom-labels-console-us-east-1-111111111',
                      Name: 'my-model-output/TrainingManifestWithValidation-my-project-1.json',
                    },
                  },
                },
              ],
            },
          },
          TrainingEndTimestamp: '2023-07-28T08:33:10.827000-07:00',
        },
      ],
    },
  },
)

export const VersionNamesSchema = t.Array(VersionNameSchema, { minItems: 1, maxItems: 10 })

export const ProjectVersionsPageSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeProjectVersionsRequestSchema = t.Object(
  {
    ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
    VersionNames: t.Optional(t.Intersect([VersionNamesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([ExtendedPaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ProjectVersionsPageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeProjectVersionsRequest' },
)

export const InvalidPaginationTokenExceptionSchema = t.Unknown()

export const DatasetMetadataSchema = t.Object(
  {
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    DatasetType: t.Optional(t.Intersect([DatasetTypeSchema, t.Unknown()])),
    DatasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    StatusMessageCode: t.Optional(t.Intersect([DatasetStatusMessageCodeSchema, t.Unknown()])),
  },
  {
    description:
      ' Summary information for an Amazon Rekognition Custom Labels dataset. For more information, see <a>ProjectDescription</a>. ',
  },
)

export const DatasetMetadataListSchema = t.Array(DatasetMetadataSchema)

export const ProjectDescriptionSchema = t.Object(
  {
    ProjectArn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ProjectStatusSchema, t.Unknown()])),
    Datasets: t.Optional(t.Intersect([DatasetMetadataListSchema, t.Unknown()])),
  },
  {
    description:
      'A description of an Amazon Rekognition Custom Labels project. For more information, see <a>DescribeProjects</a>.',
  },
)

export const ProjectDescriptionsSchema = t.Array(ProjectDescriptionSchema)

export const DescribeProjectsResponseSchema = t.Object(
  {
    ProjectDescriptions: t.Optional(t.Intersect([ProjectDescriptionsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([ExtendedPaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      ProjectDescriptions: [
        {
          CreationTimestamp: '2022-06-13T15:16:00.634000-07:00',
          Datasets: [
            {
              CreationTimestamp: '2022-06-13T15:17:34.620000-07:00',
              DatasetArn:
                'arn:aws:rekognition:us-east-1:111122223333:project/my-project/dataset/test/1655158654491',
              DatasetType: 'TEST',
              Status: 'CREATE_COMPLETE',
              StatusMessage: 'The dataset was successfully created from the manifest file.',
              StatusMessageCode: 'SUCCESS',
            },
            {
              CreationTimestamp: '2022-06-13T15:17:50.118000-07:00',
              DatasetArn:
                'arn:aws:rekognition:us-east-1:111122223333:project/my-project/dataset/train/1655158669954',
              DatasetType: 'TRAIN',
              Status: 'CREATE_COMPLETE',
              StatusMessage: 'The dataset was successfully created from the manifest file.',
              StatusMessageCode: 'SUCCESS',
            },
          ],
          ProjectArn: 'arn:aws:rekognition:us-east-1:111122223333:project/my-project/1655158560634',
          Status: 'CREATED',
        },
      ],
    },
  },
)

export const ProjectsPageSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ProjectNamesSchema = t.Array(ProjectNameSchema, { minItems: 1, maxItems: 10 })

export const DescribeProjectsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([ExtendedPaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ProjectsPageSizeSchema, t.Unknown()])),
    ProjectNames: t.Optional(t.Intersect([ProjectNamesSchema, t.Unknown()])),
  },
  { title: 'DescribeProjectsRequest' },
)

export const StreamProcessorStatusSchema = t.UnionEnum(
  ['STOPPED', 'STARTING', 'RUNNING', 'FAILED', 'STOPPING', 'UPDATING'],
  { default: undefined },
)

export const DescribeStreamProcessorResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([StreamProcessorNameSchema, t.Unknown()])),
  StreamProcessorArn: t.Optional(t.Intersect([StreamProcessorArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StreamProcessorStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  LastUpdateTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  Input: t.Optional(t.Intersect([StreamProcessorInputSchema, t.Unknown()])),
  Output: t.Optional(t.Intersect([StreamProcessorOutputSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  Settings: t.Optional(t.Intersect([StreamProcessorSettingsSchema, t.Unknown()])),
  NotificationChannel: t.Optional(StreamProcessorNotificationChannelSchema),
  KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  RegionsOfInterest: t.Optional(t.Intersect([RegionsOfInterestSchema, t.Unknown()])),
  DataSharingPreference: t.Optional(
    t.Intersect([StreamProcessorDataSharingPreferenceSchema, t.Unknown()]),
  ),
})

export const DescribeStreamProcessorRequestSchema = t.Object(
  { Name: t.Intersect([StreamProcessorNameSchema, t.Unknown()]) },
  { title: 'DescribeStreamProcessorRequest' },
)

export const GeometrySchema = t.Object(
  {
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Polygon: t.Optional(t.Intersect([PolygonSchema, t.Unknown()])),
  },
  {
    description:
      'Information about where an object (<a>DetectCustomLabels</a>) or text (<a>DetectText</a>) is located on an image.',
  },
)

export const CustomLabelSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Geometry: t.Optional(t.Intersect([GeometrySchema, t.Unknown()])),
  },
  { description: 'A custom label detected in an image by a call to <a>DetectCustomLabels</a>.' },
)

export const CustomLabelsSchema = t.Array(CustomLabelSchema)

export const DetectCustomLabelsResponseSchema = t.Object(
  { CustomLabels: t.Optional(t.Intersect([CustomLabelsSchema, t.Unknown()])) },
  {
    example: {
      CustomLabels: [
        { Confidence: 67.56399536132812, Name: 'with_leaves' },
        { Confidence: 50.65699768066406, Name: 'without_leaves' },
      ],
    },
  },
)

export const DetectCustomLabelsRequestSchema = t.Object(
  {
    ProjectVersionArn: t.Intersect([ProjectVersionArnSchema, t.Unknown()]),
    Image: ImageSchema,
    MaxResults: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    MinConfidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  { title: 'DetectCustomLabelsRequest' },
)

export const ResourceNotReadyExceptionSchema = t.Unknown()

export const AgeRangeSchema = t.Object(
  {
    Low: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    High: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Structure containing the estimated age range, in years, for a face.</p> <p>Amazon Rekognition estimates an age range for faces detected in the input image. Estimated age ranges can overlap. A face of a 5-year-old might have an estimated range of 4-6, while the face of a 6-year-old might have an estimated range of 4-8.</p>',
  },
)

export const EyeglassesSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether or not the face is wearing eye glasses, and the confidence level in the determination.',
  },
)

export const SunglassesSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether or not the face is wearing sunglasses, and the confidence level in the determination.',
  },
)

export const GenderTypeSchema = t.UnionEnum(['Male', 'Female'], { default: undefined })

export const GenderSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([GenderTypeSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The predicted gender of a detected face. </p> <p>Amazon Rekognition makes gender binary (male/female) predictions based on the physical appearance of a face in a particular image. This kind of prediction is not designed to categorize a person’s gender identity, and you shouldn't use Amazon Rekognition to make such a determination. For example, a male actor wearing a long-haired wig and earrings for a role might be predicted as female.</p> <p>Using Amazon Rekognition to make gender binary predictions is best suited for use cases where aggregate gender distribution statistics need to be analyzed without identifying specific users. For example, the percentage of female users compared to male users on a social media platform. </p> <p>We don't recommend using gender binary predictions to make decisions that impact an individual's rights, privacy, or access to services.</p>",
  },
)

export const BeardSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether or not the face has a beard, and the confidence level in the determination.',
  },
)

export const MustacheSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether or not the face has a mustache, and the confidence level in the determination.',
  },
)

export const EyeOpenSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether or not the eyes on the face are open, and the confidence level in the determination.',
  },
)

export const MouthOpenSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates whether or not the mouth on the face is open, and the confidence level in the determination.',
  },
)

export const FaceOccludedSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <code>FaceOccluded</code> should return "true" with a high confidence score if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. <code>FaceOccluded</code> should return "false" with a high confidence score if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others. </p> <p>You can use <code>FaceOccluded</code> to determine if an obstruction on a face negatively impacts using the image for face matching.</p>',
  },
)

export const EyeDirectionSchema = t.Object(
  {
    Yaw: t.Optional(t.Intersect([DegreeSchema, t.Unknown()])),
    Pitch: t.Optional(t.Intersect([DegreeSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      'Indicates the direction the eyes are gazing in (independent of the head pose) as determined by its pitch and yaw. ',
  },
)

export const FaceDetailSchema = t.Object(
  {
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    AgeRange: t.Optional(t.Intersect([AgeRangeSchema, t.Unknown()])),
    Smile: t.Optional(t.Intersect([SmileSchema, t.Unknown()])),
    Eyeglasses: t.Optional(t.Intersect([EyeglassesSchema, t.Unknown()])),
    Sunglasses: t.Optional(t.Intersect([SunglassesSchema, t.Unknown()])),
    Gender: t.Optional(t.Intersect([GenderSchema, t.Unknown()])),
    Beard: t.Optional(t.Intersect([BeardSchema, t.Unknown()])),
    Mustache: t.Optional(t.Intersect([MustacheSchema, t.Unknown()])),
    EyesOpen: t.Optional(t.Intersect([EyeOpenSchema, t.Unknown()])),
    MouthOpen: t.Optional(t.Intersect([MouthOpenSchema, t.Unknown()])),
    Emotions: t.Optional(t.Intersect([EmotionsSchema, t.Unknown()])),
    Landmarks: t.Optional(t.Intersect([LandmarksSchema, t.Unknown()])),
    Pose: t.Optional(t.Intersect([PoseSchema, t.Unknown()])),
    Quality: t.Optional(t.Intersect([ImageQualitySchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    FaceOccluded: t.Optional(t.Intersect([FaceOccludedSchema, t.Unknown()])),
    EyeDirection: t.Optional(t.Intersect([EyeDirectionSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Structure containing attributes of the face that the algorithm detected.</p> <p>A <code>FaceDetail</code> object contains either the default facial attributes or all facial attributes. The default attributes are <code>BoundingBox</code>, <code>Confidence</code>, <code>Landmarks</code>, <code>Pose</code>, and <code>Quality</code>.</p> <p> <a>GetFaceDetection</a> is the only Amazon Rekognition Video stored video operation that can return a <code>FaceDetail</code> object with all attributes. To specify which attributes to return, use the <code>FaceAttributes</code> input parameter for <a>StartFaceDetection</a>. The following Amazon Rekognition Video operations return only the default attributes. The corresponding Start operations don't have a <code>FaceAttributes</code> input parameter:</p> <ul> <li> <p>GetCelebrityRecognition</p> </li> <li> <p>GetPersonTracking</p> </li> <li> <p>GetFaceSearch</p> </li> </ul> <p>The Amazon Rekognition Image <a>DetectFaces</a> and <a>IndexFaces</a> operations can return all facial attributes. To specify which attributes to return, use the <code>Attributes</code> input parameter for <code>DetectFaces</code>. For <code>IndexFaces</code>, use the <code>DetectAttributes</code> input parameter.</p>",
  },
)

export const FaceDetailListSchema = t.Array(FaceDetailSchema)

export const DetectFacesResponseSchema = t.Object(
  {
    FaceDetails: t.Optional(t.Intersect([FaceDetailListSchema, t.Unknown()])),
    OrientationCorrection: t.Optional(t.Intersect([OrientationCorrectionSchema, t.Unknown()])),
  },
  {
    example: {
      FaceDetails: [
        {
          BoundingBox: {
            Height: 0.18000000715255737,
            Left: 0.5555555820465088,
            Top: 0.33666667342185974,
            Width: 0.23999999463558197,
          },
          Confidence: 100,
          Landmarks: [
            { Type: 'eyeLeft', X: 0.6394737362861633, Y: 0.40819624066352844 },
            { Type: 'eyeRight', X: 0.7266660928726196, Y: 0.41039225459098816 },
            { Type: 'eyeRight', X: 0.6912462115287781, Y: 0.44240960478782654 },
            { Type: 'mouthDown', X: 0.6306198239326477, Y: 0.46700039505958557 },
            { Type: 'mouthUp', X: 0.7215608954429626, Y: 0.47114261984825134 },
          ],
          Pose: { Pitch: 4.050806522369385, Roll: 0.9950747489929199, Yaw: 13.693790435791016 },
          Quality: { Brightness: 37.60169982910156, Sharpness: 80 },
        },
      ],
      OrientationCorrection: 'ROTATE_0',
    },
  },
)

export const AttributeSchema = t.UnionEnum(
  [
    'DEFAULT',
    'ALL',
    'AGE_RANGE',
    'BEARD',
    'EMOTIONS',
    'EYE_DIRECTION',
    'EYEGLASSES',
    'EYES_OPEN',
    'GENDER',
    'MOUTH_OPEN',
    'MUSTACHE',
    'FACE_OCCLUDED',
    'SMILE',
    'SUNGLASSES',
  ],
  { default: undefined },
)

export const AttributesSchema = t.Array(AttributeSchema)

export const DetectFacesRequestSchema = t.Object(
  {
    Image: t.Intersect([ImageSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  },
  { title: 'DetectFacesRequest' },
)

export const DominantColorSchema = t.Object(
  {
    Red: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    Blue: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    Green: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    HexCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CSSColor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SimplifiedColor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PixelPercent: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  { description: 'A description of the dominant colors in an image.' },
)

export const DominantColorsSchema = t.Array(DominantColorSchema)

export const InstanceSchema = t.Object(
  {
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    DominantColors: t.Optional(t.Intersect([DominantColorsSchema, t.Unknown()])),
  },
  {
    description:
      'An instance of a label returned by Amazon Rekognition Image (<a>DetectLabels</a>) or by Amazon Rekognition Video (<a>GetLabelDetection</a>).',
  },
)

export const InstancesSchema = t.Array(InstanceSchema)

export const ParentSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'A parent label for a label. A label can have 0, 1, or more parents. ' },
)

export const ParentsSchema = t.Array(ParentSchema)

export const LabelAliasSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'A potential alias of for a given label.' },
)

export const LabelAliasesSchema = t.Array(LabelAliasSchema)

export const LabelCategorySchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The category that applies to a given label.' },
)

export const LabelCategoriesSchema = t.Array(LabelCategorySchema)

export const LabelSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Instances: t.Optional(t.Intersect([InstancesSchema, t.Unknown()])),
    Parents: t.Optional(t.Intersect([ParentsSchema, t.Unknown()])),
    Aliases: t.Optional(t.Intersect([LabelAliasesSchema, t.Unknown()])),
    Categories: t.Optional(t.Intersect([LabelCategoriesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Structure containing details about the detected label, including the name, detected instances, parent labels, and level of confidence.</p> <p> </p>',
  },
)

export const LabelsSchema = t.Array(LabelSchema)

export const DetectLabelsImageQualitySchema = t.Object(
  {
    Brightness: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Sharpness: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Contrast: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      'The quality of an image provided for label detection, with regard to brightness, sharpness, and contrast.',
  },
)

export const DetectLabelsImageForegroundSchema = t.Object(
  {
    Quality: t.Optional(t.Intersect([DetectLabelsImageQualitySchema, t.Unknown()])),
    DominantColors: t.Optional(t.Intersect([DominantColorsSchema, t.Unknown()])),
  },
  { description: 'The foreground of the image with regard to image quality and dominant colors.' },
)

export const DetectLabelsImageBackgroundSchema = t.Object(
  {
    Quality: t.Optional(t.Intersect([DetectLabelsImageQualitySchema, t.Unknown()])),
    DominantColors: t.Optional(t.Intersect([DominantColorsSchema, t.Unknown()])),
  },
  { description: 'The background of the image with regard to image quality and dominant colors.' },
)

export const DetectLabelsImagePropertiesSchema = t.Object(
  {
    Quality: t.Optional(t.Intersect([DetectLabelsImageQualitySchema, t.Unknown()])),
    DominantColors: t.Optional(t.Intersect([DominantColorsSchema, t.Unknown()])),
    Foreground: t.Optional(t.Intersect([DetectLabelsImageForegroundSchema, t.Unknown()])),
    Background: t.Optional(t.Intersect([DetectLabelsImageBackgroundSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the quality and dominant colors of an input image. Quality and color information is returned for the entire image, foreground, and background.',
  },
)

export const DetectLabelsResponseSchema = t.Object(
  {
    Labels: t.Optional(t.Intersect([LabelsSchema, t.Unknown()])),
    OrientationCorrection: t.Optional(t.Intersect([OrientationCorrectionSchema, t.Unknown()])),
    LabelModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageProperties: t.Optional(t.Intersect([DetectLabelsImagePropertiesSchema, t.Unknown()])),
  },
  {
    example: {
      Labels: [
        { Confidence: 99.25072479248047, Name: 'People' },
        { Confidence: 99.25074005126953, Name: 'Person' },
      ],
    },
  },
)

export const DetectLabelsFeatureNameSchema = t.UnionEnum(['GENERAL_LABELS', 'IMAGE_PROPERTIES'], {
  default: undefined,
})

export const DetectLabelsFeatureListSchema = t.Array(DetectLabelsFeatureNameSchema, {
  minItems: 0,
  maxItems: 2,
})

export const GeneralLabelsFilterValueSchema = t.String({
  pattern: "[A-Za-z0-9àâèçñó'-_(). ]*",
  minLength: 0,
  maxLength: 50,
})

export const GeneralLabelsFilterListSchema = t.Array(GeneralLabelsFilterValueSchema, {
  minItems: 0,
  maxItems: 100,
})

export const GeneralLabelsSettingsSchema = t.Object(
  {
    LabelInclusionFilters: t.Optional(t.Intersect([GeneralLabelsFilterListSchema, t.Unknown()])),
    LabelExclusionFilters: t.Optional(t.Intersect([GeneralLabelsFilterListSchema, t.Unknown()])),
    LabelCategoryInclusionFilters: t.Optional(
      t.Intersect([GeneralLabelsFilterListSchema, t.Unknown()]),
    ),
    LabelCategoryExclusionFilters: t.Optional(
      t.Intersect([GeneralLabelsFilterListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains filters for the object labels returned by DetectLabels. Filters can be inclusive, exclusive, or a combination of both and can be applied to individual labels or entire label categories. To see a list of label categories, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/labels.html">Detecting Labels</a>.',
  },
)

export const DetectLabelsMaxDominantColorsSchema = t.Integer({ minimum: 0, maximum: 20 })

export const DetectLabelsImagePropertiesSettingsSchema = t.Object(
  {
    MaxDominantColors: t.Optional(t.Intersect([DetectLabelsMaxDominantColorsSchema, t.Unknown()])),
  },
  { description: 'Settings for the IMAGE_PROPERTIES feature type.' },
)

export const DetectLabelsSettingsSchema = t.Object(
  {
    GeneralLabels: t.Optional(t.Intersect([GeneralLabelsSettingsSchema, t.Unknown()])),
    ImageProperties: t.Optional(
      t.Intersect([DetectLabelsImagePropertiesSettingsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Settings for the DetectLabels request. Settings can include filters for both GENERAL_LABELS and IMAGE_PROPERTIES. GENERAL_LABELS filters can be inclusive or exclusive and applied to individual labels or label categories. IMAGE_PROPERTIES filters allow specification of a maximum number of dominant colors.',
  },
)

export const DetectLabelsRequestSchema = t.Object(
  {
    Image: t.Intersect([ImageSchema, t.Unknown()]),
    MaxLabels: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    MinConfidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Features: t.Optional(t.Intersect([DetectLabelsFeatureListSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([DetectLabelsSettingsSchema, t.Unknown()])),
  },
  { title: 'DetectLabelsRequest' },
)

export const ModerationLabelSchema = t.Object(
  {
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a single type of inappropriate, unwanted, or offensive content found in an image or video. Each type of moderated content has a label within a hierarchical taxonomy. For more information, see Content moderation in the Amazon Rekognition Developer Guide.',
  },
)

export const ModerationLabelsSchema = t.Array(ModerationLabelSchema)

export const HumanLoopArnSchema = t.String({ maxLength: 256 })

export const HumanLoopActivationReasonSchema = t.String()

export const HumanLoopActivationReasonsSchema = t.Array(HumanLoopActivationReasonSchema, {
  minItems: 1,
})

export const HumanLoopActivationConditionsEvaluationResultsSchema = t.String({ maxLength: 10240 })

export const HumanLoopActivationOutputSchema = t.Object(
  {
    HumanLoopArn: t.Optional(t.Intersect([HumanLoopArnSchema, t.Unknown()])),
    HumanLoopActivationReasons: t.Optional(
      t.Intersect([HumanLoopActivationReasonsSchema, t.Unknown()]),
    ),
    HumanLoopActivationConditionsEvaluationResults: t.Optional(
      t.Intersect([HumanLoopActivationConditionsEvaluationResultsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Shows the results of the human in the loop evaluation. If there is no HumanLoopArn, the input did not trigger human review.',
  },
)

export const DetectModerationLabelsResponseSchema = t.Object({
  ModerationLabels: t.Optional(t.Intersect([ModerationLabelsSchema, t.Unknown()])),
  ModerationModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HumanLoopActivationOutput: t.Optional(
    t.Intersect([HumanLoopActivationOutputSchema, t.Unknown()]),
  ),
})

export const HumanLoopNameSchema = t.String({
  pattern: '^[a-z0-9](-*[a-z0-9])*',
  minLength: 1,
  maxLength: 63,
})

export const FlowDefinitionArnSchema = t.String({ maxLength: 256 })

export const ContentClassifierSchema = t.UnionEnum(
  ['FreeOfPersonallyIdentifiableInformation', 'FreeOfAdultContent'],
  { default: undefined },
)

export const ContentClassifiersSchema = t.Array(ContentClassifierSchema, { maxItems: 256 })

export const HumanLoopDataAttributesSchema = t.Object(
  { ContentClassifiers: t.Optional(t.Intersect([ContentClassifiersSchema, t.Unknown()])) },
  {
    description:
      'Allows you to set attributes of the image. Currently, you can declare an image as free of personally identifiable information.',
  },
)

export const HumanLoopConfigSchema = t.Object(
  {
    HumanLoopName: t.Intersect([HumanLoopNameSchema, t.Unknown()]),
    FlowDefinitionArn: t.Intersect([FlowDefinitionArnSchema, t.Unknown()]),
    DataAttributes: t.Optional(t.Intersect([HumanLoopDataAttributesSchema, t.Unknown()])),
  },
  {
    description:
      'Sets up the flow definition the image will be sent to if one of the conditions is met. You can also set certain attributes of the image before review.',
  },
)

export const DetectModerationLabelsRequestSchema = t.Object(
  {
    Image: t.Intersect([ImageSchema, t.Unknown()]),
    MinConfidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    HumanLoopConfig: t.Optional(t.Intersect([HumanLoopConfigSchema, t.Unknown()])),
  },
  { title: 'DetectModerationLabelsRequest' },
)

export const HumanLoopQuotaExceededExceptionSchema = t.Unknown()

export const BodyPartSchema = t.UnionEnum(['FACE', 'HEAD', 'LEFT_HAND', 'RIGHT_HAND'], {
  default: undefined,
})

export const ProtectiveEquipmentTypeSchema = t.UnionEnum(
  ['FACE_COVER', 'HAND_COVER', 'HEAD_COVER'],
  { default: undefined },
)

export const CoversBodyPartSchema = t.Object(
  {
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an item of Personal Protective Equipment covering a corresponding body part. For more information, see <a>DetectProtectiveEquipment</a>.',
  },
)

export const EquipmentDetectionSchema = t.Object(
  {
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ProtectiveEquipmentTypeSchema, t.Unknown()])),
    CoversBodyPart: t.Optional(t.Intersect([CoversBodyPartSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an item of Personal Protective Equipment (PPE) detected by <a>DetectProtectiveEquipment</a>. For more information, see <a>DetectProtectiveEquipment</a>.',
  },
)

export const EquipmentDetectionsSchema = t.Array(EquipmentDetectionSchema)

export const ProtectiveEquipmentBodyPartSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([BodyPartSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    EquipmentDetections: t.Optional(t.Intersect([EquipmentDetectionsSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a body part detected by <a>DetectProtectiveEquipment</a> that contains PPE. An array of <code>ProtectiveEquipmentBodyPart</code> objects is returned for each person detected by <code>DetectProtectiveEquipment</code>. ',
  },
)

export const BodyPartsSchema = t.Array(ProtectiveEquipmentBodyPartSchema)

export const ProtectiveEquipmentPersonSchema = t.Object(
  {
    BodyParts: t.Optional(t.Intersect([BodyPartsSchema, t.Unknown()])),
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'A person detected by a call to <a>DetectProtectiveEquipment</a>. The API returns all persons detected in the input image in an array of <code>ProtectiveEquipmentPerson</code> objects.',
  },
)

export const ProtectiveEquipmentPersonsSchema = t.Array(ProtectiveEquipmentPersonSchema)

export const ProtectiveEquipmentPersonIdsSchema = t.Array(UIntegerSchema)

export const ProtectiveEquipmentSummarySchema = t.Object(
  {
    PersonsWithRequiredEquipment: t.Optional(
      t.Intersect([ProtectiveEquipmentPersonIdsSchema, t.Unknown()]),
    ),
    PersonsWithoutRequiredEquipment: t.Optional(
      t.Intersect([ProtectiveEquipmentPersonIdsSchema, t.Unknown()]),
    ),
    PersonsIndeterminate: t.Optional(
      t.Intersect([ProtectiveEquipmentPersonIdsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Summary information for required items of personal protective equipment (PPE) detected on persons by a call to <a>DetectProtectiveEquipment</a>. You specify the required type of PPE in the <code>SummarizationAttributes</code> (<a>ProtectiveEquipmentSummarizationAttributes</a>) input parameter. The summary includes which persons were detected wearing the required personal protective equipment (<code>PersonsWithRequiredEquipment</code>), which persons were detected as not wearing the required PPE (<code>PersonsWithoutRequiredEquipment</code>), and the persons in which a determination could not be made (<code>PersonsIndeterminate</code>).</p> <p>To get a total for each category, use the size of the field array. For example, to find out how many people were detected as wearing the specified PPE, use the size of the <code>PersonsWithRequiredEquipment</code> array. If you want to find out more about a person, such as the location (<a>BoundingBox</a>) of the person on the image, use the person ID in each array element. Each person ID matches the ID field of a <a>ProtectiveEquipmentPerson</a> object returned in the <code>Persons</code> array by <code>DetectProtectiveEquipment</code>.</p>',
  },
)

export const DetectProtectiveEquipmentResponseSchema = t.Object({
  ProtectiveEquipmentModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Persons: t.Optional(t.Intersect([ProtectiveEquipmentPersonsSchema, t.Unknown()])),
  Summary: t.Optional(t.Intersect([ProtectiveEquipmentSummarySchema, t.Unknown()])),
})

export const ProtectiveEquipmentTypesSchema = t.Array(ProtectiveEquipmentTypeSchema)

export const ProtectiveEquipmentSummarizationAttributesSchema = t.Object(
  {
    MinConfidence: t.Intersect([PercentSchema, t.Unknown()]),
    RequiredEquipmentTypes: t.Intersect([ProtectiveEquipmentTypesSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies summary attributes to return from a call to <a>DetectProtectiveEquipment</a>. You can specify which types of PPE to summarize. You can also specify a minimum confidence value for detections. Summary information is returned in the <code>Summary</code> (<a>ProtectiveEquipmentSummary</a>) field of the response from <code>DetectProtectiveEquipment</code>. The summary includes which persons in an image were detected wearing the requested types of person protective equipment (PPE), which persons were detected as not wearing PPE, and the persons in which a determination could not be made. For more information, see <a>ProtectiveEquipmentSummary</a>.',
  },
)

export const DetectProtectiveEquipmentRequestSchema = t.Object(
  {
    Image: t.Intersect([ImageSchema, t.Unknown()]),
    SummarizationAttributes: t.Optional(
      t.Intersect([ProtectiveEquipmentSummarizationAttributesSchema, t.Unknown()]),
    ),
  },
  { title: 'DetectProtectiveEquipmentRequest' },
)

export const TextTypesSchema = t.UnionEnum(['LINE', 'WORD'], { default: undefined })

export const TextDetectionSchema = t.Object(
  {
    DetectedText: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TextTypesSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    ParentId: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Geometry: t.Optional(t.Intersect([GeometrySchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about a word or line of text detected by <a>DetectText</a>.</p> <p>The <code>DetectedText</code> field contains the text that Amazon Rekognition detected in the image. </p> <p>Every word and line has an identifier (<code>Id</code>). Each word belongs to a line and has a parent identifier (<code>ParentId</code>) that identifies the line of text in which the word appears. The word <code>Id</code> is also an index for the word within a line of words. </p> <p>For more information, see Detecting text in the Amazon Rekognition Developer Guide.</p>',
  },
)

export const TextDetectionListSchema = t.Array(TextDetectionSchema)

export const DetectTextResponseSchema = t.Object({
  TextDetections: t.Optional(t.Intersect([TextDetectionListSchema, t.Unknown()])),
  TextModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BoundingBoxHeightSchema = t.Number({ format: 'float', minimum: 0, maximum: 1 })

export const BoundingBoxWidthSchema = t.Number({ format: 'float', minimum: 0, maximum: 1 })

export const DetectionFilterSchema = t.Object(
  {
    MinConfidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    MinBoundingBoxHeight: t.Optional(t.Intersect([BoundingBoxHeightSchema, t.Unknown()])),
    MinBoundingBoxWidth: t.Optional(t.Intersect([BoundingBoxWidthSchema, t.Unknown()])),
  },
  {
    description:
      'A set of parameters that allow you to filter out certain results from your returned results.',
  },
)

export const DetectTextFiltersSchema = t.Object(
  {
    WordFilter: t.Optional(DetectionFilterSchema),
    RegionsOfInterest: t.Optional(t.Intersect([RegionsOfInterestSchema, t.Unknown()])),
  },
  {
    description:
      'A set of optional parameters that you can use to set the criteria that the text must meet to be included in your response. <code>WordFilter</code> looks at a word’s height, width, and minimum confidence. <code>RegionOfInterest</code> lets you set a specific region of the image to look for text in. ',
  },
)

export const DetectTextRequestSchema = t.Object(
  {
    Image: t.Intersect([ImageSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([DetectTextFiltersSchema, t.Unknown()])),
  },
  { title: 'DetectTextRequest' },
)

export const DisassociatedFaceSchema = t.Object(
  { FaceId: t.Optional(t.Intersect([FaceIdSchema, t.Unknown()])) },
  {
    description:
      'Provides face metadata for the faces that are disassociated from a specific UserID.',
  },
)

export const DisassociatedFacesListSchema = t.Array(DisassociatedFaceSchema, {
  minItems: 0,
  maxItems: 100,
})

export const UnsuccessfulFaceDisassociationReasonSchema = t.UnionEnum(
  ['FACE_NOT_FOUND', 'ASSOCIATED_TO_A_DIFFERENT_USER'],
  { default: undefined },
)

export const UnsuccessfulFaceDisassociationReasonsSchema = t.Array(
  UnsuccessfulFaceDisassociationReasonSchema,
)

export const UnsuccessfulFaceDisassociationSchema = t.Object(
  {
    FaceId: t.Optional(t.Intersect([FaceIdSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    Reasons: t.Optional(t.Intersect([UnsuccessfulFaceDisassociationReasonsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully disassociated.',
  },
)

export const UnsuccessfulFaceDisassociationListSchema = t.Array(
  UnsuccessfulFaceDisassociationSchema,
  { minItems: 0, maxItems: 500 },
)

export const DisassociateFacesResponseSchema = t.Object(
  {
    DisassociatedFaces: t.Optional(t.Intersect([DisassociatedFacesListSchema, t.Unknown()])),
    UnsuccessfulFaceDisassociations: t.Optional(
      t.Intersect([UnsuccessfulFaceDisassociationListSchema, t.Unknown()]),
    ),
    UserStatus: t.Optional(t.Intersect([UserStatusSchema, t.Unknown()])),
  },
  {
    example: {
      DisassociatedFaces: [{ FaceId: 'c92265d4-5f9c-43af-a58e-12be0ce02bc3' }],
      UnsuccessfulFaceDisassociations: [
        {
          FaceId: 'f5817d37-94f6-4335-bfee-6cf79a3d806e',
          Reasons: ['ASSOCIATED_TO_A_DIFFERENT_USER'],
          UserId: 'demoUser1',
        },
      ],
      UserStatus: 'UPDATING',
    },
  },
)

export const DisassociateFacesRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    UserId: t.Intersect([UserIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    FaceIds: t.Intersect([UserFaceIdListSchema, t.Unknown()]),
  },
  { title: 'DisassociateFacesRequest' },
)

export const DistributeDatasetEntriesResponseSchema = t.Object({}, { example: {} })

export const DistributeDatasetSchema = t.Object(
  { Arn: t.Intersect([DatasetArnSchema, t.Unknown()]) },
  {
    description:
      ' A training dataset or a test dataset used in a dataset distribution operation. For more information, see <a>DistributeDatasetEntries</a>. ',
  },
)

export const DistributeDatasetMetadataListSchema = t.Array(DistributeDatasetSchema, {
  minItems: 2,
  maxItems: 2,
})

export const DistributeDatasetEntriesRequestSchema = t.Object(
  { Datasets: t.Intersect([DistributeDatasetMetadataListSchema, t.Unknown()]) },
  { title: 'DistributeDatasetEntriesRequest' },
)

export const UrlSchema = t.String()

export const UrlsSchema = t.Array(UrlSchema, { minItems: 0, maxItems: 255 })

export const KnownGenderTypeSchema = t.UnionEnum(['Male', 'Female', 'Nonbinary', 'Unlisted'], {
  description: 'A list of enum string of possible gender values that Celebrity returns.',
  default: undefined,
})

export const KnownGenderSchema = t.Object(
  { Type: t.Optional(t.Intersect([KnownGenderTypeSchema, t.Unknown()])) },
  {
    description:
      'The known gender identity for the celebrity that matches the provided ID. The known gender identity can be Male, Female, Nonbinary, or Unlisted.',
  },
)

export const GetCelebrityInfoResponseSchema = t.Object({
  Urls: t.Optional(t.Intersect([UrlsSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  KnownGender: t.Optional(t.Intersect([KnownGenderSchema, t.Unknown()])),
})

export const RekognitionUniqueIdSchema = t.String({ pattern: '[0-9A-Za-z]*' })

export const GetCelebrityInfoRequestSchema = t.Object(
  { Id: t.Intersect([RekognitionUniqueIdSchema, t.Unknown()]) },
  { title: 'GetCelebrityInfoRequest' },
)

export const VideoJobStatusSchema = t.UnionEnum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'], {
  default: undefined,
})

export const VideoColorRangeSchema = t.UnionEnum(['FULL', 'LIMITED'], { default: undefined })

export const VideoMetadataSchema = t.Object(
  {
    Codec: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DurationMillis: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FrameRate: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    FrameHeight: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    FrameWidth: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    ColorRange: t.Optional(t.Intersect([VideoColorRangeSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
  },
)

export const PaginationTokenSchema = t.String({ maxLength: 255 })

export const TimestampSchema = t.Integer({ maximum: 9007199254740991 })

export const CelebrityDetailSchema = t.Object(
  {
    Urls: t.Optional(t.Intersect([UrlsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([RekognitionUniqueIdSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Face: t.Optional(t.Intersect([FaceDetailSchema, t.Unknown()])),
    KnownGender: t.Optional(t.Intersect([KnownGenderSchema, t.Unknown()])),
  },
  { description: 'Information about a recognized celebrity.' },
)

export const CelebrityRecognitionSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Celebrity: t.Optional(t.Intersect([CelebrityDetailSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a detected celebrity and the time the celebrity was detected in a stored video. For more information, see GetCelebrityRecognition in the Amazon Rekognition Developer Guide.',
  },
)

export const CelebrityRecognitionsSchema = t.Array(CelebrityRecognitionSchema)

export const JobIdSchema = t.String({ pattern: '^[a-zA-Z0-9-_]+$', minLength: 1, maxLength: 64 })

export const VideoSchema = t.Object(
  { S3Object: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])) },
  {
    description:
      'Video file stored in an Amazon S3 bucket. Amazon Rekognition video start operations such as <a>StartLabelDetection</a> use <code>Video</code> to specify a video for analysis. The supported file formats are .mp4, .mov and .avi.',
  },
)

export const JobTagSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-:+=\\/]+',
  minLength: 1,
  maxLength: 1024,
})

export const GetCelebrityRecognitionResponseSchema = t.Object({
  JobStatus: t.Optional(t.Intersect([VideoJobStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  VideoMetadata: t.Optional(t.Intersect([VideoMetadataSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Celebrities: t.Optional(t.Intersect([CelebrityRecognitionsSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  Video: t.Optional(VideoSchema),
  JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CelebrityRecognitionSortBySchema = t.UnionEnum(['ID', 'TIMESTAMP'], {
  default: undefined,
})

export const GetCelebrityRecognitionRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([CelebrityRecognitionSortBySchema, t.Unknown()])),
  },
  { title: 'GetCelebrityRecognitionRequest' },
)

export const ContentModerationDetectionSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModerationLabel: t.Optional(t.Intersect([ModerationLabelSchema, t.Unknown()])),
    StartTimestampMillis: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    EndTimestampMillis: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    DurationMillis: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an inappropriate, unwanted, or offensive content label detection in a stored video.',
  },
)

export const ContentModerationDetectionsSchema = t.Array(ContentModerationDetectionSchema)

export const ContentModerationSortBySchema = t.UnionEnum(['NAME', 'TIMESTAMP'], {
  default: undefined,
})

export const ContentModerationAggregateBySchema = t.UnionEnum(['TIMESTAMPS', 'SEGMENTS'], {
  default: undefined,
})

export const GetContentModerationRequestMetadataSchema = t.Object(
  {
    SortBy: t.Optional(t.Intersect([ContentModerationSortBySchema, t.Unknown()])),
    AggregateBy: t.Optional(t.Intersect([ContentModerationAggregateBySchema, t.Unknown()])),
  },
  {
    description:
      'Contains metadata about a content moderation request, including the SortBy and AggregateBy options.',
  },
)

export const GetContentModerationResponseSchema = t.Object({
  JobStatus: t.Optional(t.Intersect([VideoJobStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  VideoMetadata: t.Optional(t.Intersect([VideoMetadataSchema, t.Unknown()])),
  ModerationLabels: t.Optional(t.Intersect([ContentModerationDetectionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  ModerationModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  Video: t.Optional(VideoSchema),
  JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
  GetRequestMetadata: t.Optional(
    t.Intersect([GetContentModerationRequestMetadataSchema, t.Unknown()]),
  ),
})

export const GetContentModerationRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ContentModerationSortBySchema, t.Unknown()])),
    AggregateBy: t.Optional(t.Intersect([ContentModerationAggregateBySchema, t.Unknown()])),
  },
  { title: 'GetContentModerationRequest' },
)

export const FaceDetectionSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Face: t.Optional(t.Intersect([FaceDetailSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a face detected in a video analysis request and the time the face was detected in the video. ',
  },
)

export const FaceDetectionsSchema = t.Array(FaceDetectionSchema)

export const GetFaceDetectionResponseSchema = t.Object({
  JobStatus: t.Optional(t.Intersect([VideoJobStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  VideoMetadata: t.Optional(t.Intersect([VideoMetadataSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Faces: t.Optional(t.Intersect([FaceDetectionsSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  Video: t.Optional(VideoSchema),
  JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
})

export const GetFaceDetectionRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'GetFaceDetectionRequest' },
)

export const LivenessSessionStatusSchema = t.UnionEnum(
  ['CREATED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'EXPIRED'],
  { default: undefined },
)

export const LivenessImageBlobSchema = t.String({ minLength: 1, maxLength: 204800 })

export const AuditImageSchema = t.Object(
  {
    Bytes: t.Optional(t.Intersect([LivenessImageBlobSchema, t.Unknown()])),
    S3Object: t.Optional(S3ObjectSchema),
    BoundingBox: t.Optional(BoundingBoxSchema),
  },
  {
    description:
      'An image that is picked from the Face Liveness video and returned for audit trail purposes, returned as Base64-encoded bytes.',
  },
)

export const AuditImagesSchema = t.Array(AuditImageSchema)

export const GetFaceLivenessSessionResultsResponseSchema = t.Object({
  SessionId: t.Intersect([LivenessSessionIdSchema, t.Unknown()]),
  Status: t.Intersect([LivenessSessionStatusSchema, t.Unknown()]),
  Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  ReferenceImage: t.Optional(t.Intersect([AuditImageSchema, t.Unknown()])),
  AuditImages: t.Optional(t.Intersect([AuditImagesSchema, t.Unknown()])),
})

export const GetFaceLivenessSessionResultsRequestSchema = t.Object(
  { SessionId: t.Intersect([LivenessSessionIdSchema, t.Unknown()]) },
  { title: 'GetFaceLivenessSessionResultsRequest' },
)

export const SessionNotFoundExceptionSchema = t.Unknown()

export const PersonIndexSchema = t.Integer({ maximum: 9007199254740991 })

export const PersonDetailSchema = t.Object(
  {
    Index: t.Optional(t.Intersect([PersonIndexSchema, t.Unknown()])),
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    Face: t.Optional(t.Intersect([FaceDetailSchema, t.Unknown()])),
  },
  { description: 'Details about a person detected in a video analysis request.' },
)

export const ImageIdSchema = t.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export const ExternalImageIdSchema = t.String({
  pattern: '[a-zA-Z0-9_.\\-:]+',
  minLength: 1,
  maxLength: 255,
})

export const IndexFacesModelVersionSchema = t.String({ pattern: '[0-9\\.]+' })

export const FaceSchema = t.Object(
  {
    FaceId: t.Optional(t.Intersect([FaceIdSchema, t.Unknown()])),
    BoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    ImageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
    ExternalImageId: t.Optional(t.Intersect([ExternalImageIdSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    IndexFacesModelVersion: t.Optional(t.Intersect([IndexFacesModelVersionSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the face properties such as the bounding box, face ID, image ID of the input image, and external image ID that you assigned. ',
  },
)

export const FaceMatchSchema = t.Object(
  {
    Similarity: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    Face: t.Optional(t.Intersect([FaceSchema, t.Unknown()])),
  },
  {
    description:
      'Provides face metadata. In addition, it also provides the confidence in the match of this face with the input face.',
  },
)

export const FaceMatchListSchema = t.Array(FaceMatchSchema)

export const PersonMatchSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Person: t.Optional(t.Intersect([PersonDetailSchema, t.Unknown()])),
    FaceMatches: t.Optional(t.Intersect([FaceMatchListSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a person whose face matches a face(s) in an Amazon Rekognition collection. Includes information about the faces in the Amazon Rekognition collection (<a>FaceMatch</a>), information about the person (<a>PersonDetail</a>), and the time stamp for when the person was detected in a video. An array of <code>PersonMatch</code> objects is returned by <a>GetFaceSearch</a>. ',
  },
)

export const PersonMatchesSchema = t.Array(PersonMatchSchema)

export const GetFaceSearchResponseSchema = t.Object({
  JobStatus: t.Optional(t.Intersect([VideoJobStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  VideoMetadata: t.Optional(t.Intersect([VideoMetadataSchema, t.Unknown()])),
  Persons: t.Optional(t.Intersect([PersonMatchesSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  Video: t.Optional(VideoSchema),
  JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
})

export const FaceSearchSortBySchema = t.UnionEnum(['INDEX', 'TIMESTAMP'], { default: undefined })

export const GetFaceSearchRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([FaceSearchSortBySchema, t.Unknown()])),
  },
  { title: 'GetFaceSearchRequest' },
)

export const LabelDetectionSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([LabelSchema, t.Unknown()])),
    StartTimestampMillis: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    EndTimestampMillis: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    DurationMillis: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a label detected in a video analysis request and the time the label was detected in the video. ',
  },
)

export const LabelDetectionsSchema = t.Array(LabelDetectionSchema)

export const LabelDetectionSortBySchema = t.UnionEnum(['NAME', 'TIMESTAMP'], { default: undefined })

export const LabelDetectionAggregateBySchema = t.UnionEnum(['TIMESTAMPS', 'SEGMENTS'], {
  default: undefined,
})

export const GetLabelDetectionRequestMetadataSchema = t.Object(
  {
    SortBy: t.Optional(t.Intersect([LabelDetectionSortBySchema, t.Unknown()])),
    AggregateBy: t.Optional(t.Intersect([LabelDetectionAggregateBySchema, t.Unknown()])),
  },
  {
    description:
      'Contains metadata about a label detection request, including the SortBy and AggregateBy options.',
  },
)

export const GetLabelDetectionResponseSchema = t.Object({
  JobStatus: t.Optional(t.Intersect([VideoJobStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  VideoMetadata: t.Optional(t.Intersect([VideoMetadataSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Labels: t.Optional(t.Intersect([LabelDetectionsSchema, t.Unknown()])),
  LabelModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  Video: t.Optional(VideoSchema),
  JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
  GetRequestMetadata: t.Optional(
    t.Intersect([GetLabelDetectionRequestMetadataSchema, t.Unknown()]),
  ),
})

export const GetLabelDetectionRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([LabelDetectionSortBySchema, t.Unknown()])),
    AggregateBy: t.Optional(t.Intersect([LabelDetectionAggregateBySchema, t.Unknown()])),
  },
  { title: 'GetLabelDetectionRequest' },
)

export const PersonDetectionSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Person: t.Optional(t.Intersect([PersonDetailSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Details and path tracking information for a single time a person's path is tracked in a video. Amazon Rekognition operations that track people's paths return an array of <code>PersonDetection</code> objects with elements for each time a person's path is tracked in a video. </p> <p>For more information, see GetPersonTracking in the Amazon Rekognition Developer Guide. </p>",
  },
)

export const PersonDetectionsSchema = t.Array(PersonDetectionSchema)

export const GetPersonTrackingResponseSchema = t.Object({
  JobStatus: t.Optional(t.Intersect([VideoJobStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  VideoMetadata: t.Optional(t.Intersect([VideoMetadataSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Persons: t.Optional(t.Intersect([PersonDetectionsSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  Video: t.Optional(VideoSchema),
  JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
})

export const PersonTrackingSortBySchema = t.UnionEnum(['INDEX', 'TIMESTAMP'], {
  default: undefined,
})

export const GetPersonTrackingRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([PersonTrackingSortBySchema, t.Unknown()])),
  },
  { title: 'GetPersonTrackingRequest' },
)

export const VideoMetadataListSchema = t.Array(VideoMetadataSchema)

export const AudioMetadataSchema = t.Object(
  {
    Codec: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DurationMillis: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    NumberOfChannels: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
  },
  {
    description:
      'Metadata information about an audio stream. An array of <code>AudioMetadata</code> objects for the audio streams found in a stored video is returned by <a>GetSegmentDetection</a>. ',
  },
)

export const AudioMetadataListSchema = t.Array(AudioMetadataSchema)

export const SegmentTypeSchema = t.UnionEnum(['TECHNICAL_CUE', 'SHOT'], { default: undefined })

export const TimecodeSchema = t.String()

export const TechnicalCueTypeSchema = t.UnionEnum(
  ['ColorBars', 'EndCredits', 'BlackFrames', 'OpeningCredits', 'StudioLogo', 'Slate', 'Content'],
  { default: undefined },
)

export const SegmentConfidenceSchema = t.Number({ format: 'float', minimum: 50, maximum: 100 })

export const TechnicalCueSegmentSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([TechnicalCueTypeSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([SegmentConfidenceSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a technical cue segment. For more information, see <a>SegmentDetection</a>.',
  },
)

export const ShotSegmentSchema = t.Object(
  {
    Index: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([SegmentConfidenceSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a shot detection segment detected in a video. For more information, see <a>SegmentDetection</a>.',
  },
)

export const SegmentDetectionSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([SegmentTypeSchema, t.Unknown()])),
    StartTimestampMillis: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTimestampMillis: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DurationMillis: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    StartTimecodeSMPTE: t.Optional(t.Intersect([TimecodeSchema, t.Unknown()])),
    EndTimecodeSMPTE: t.Optional(t.Intersect([TimecodeSchema, t.Unknown()])),
    DurationSMPTE: t.Optional(t.Intersect([TimecodeSchema, t.Unknown()])),
    TechnicalCueSegment: t.Optional(t.Intersect([TechnicalCueSegmentSchema, t.Unknown()])),
    ShotSegment: t.Optional(t.Intersect([ShotSegmentSchema, t.Unknown()])),
    StartFrameNumber: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    EndFrameNumber: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    DurationFrames: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
  },
  {
    description:
      'A technical cue or shot detection segment detected in a video. An array of <code>SegmentDetection</code> objects containing all segments detected in a stored video is returned by <a>GetSegmentDetection</a>. ',
  },
)

export const SegmentDetectionsSchema = t.Array(SegmentDetectionSchema)

export const SegmentTypeInfoSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([SegmentTypeSchema, t.Unknown()])),
    ModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the type of a segment requested in a call to <a>StartSegmentDetection</a>. An array of <code>SegmentTypeInfo</code> objects is returned by the response from <a>GetSegmentDetection</a>.',
  },
)

export const SegmentTypesInfoSchema = t.Array(SegmentTypeInfoSchema)

export const GetSegmentDetectionResponseSchema = t.Object({
  JobStatus: t.Optional(t.Intersect([VideoJobStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  VideoMetadata: t.Optional(t.Intersect([VideoMetadataListSchema, t.Unknown()])),
  AudioMetadata: t.Optional(t.Intersect([AudioMetadataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  Segments: t.Optional(t.Intersect([SegmentDetectionsSchema, t.Unknown()])),
  SelectedSegmentTypes: t.Optional(t.Intersect([SegmentTypesInfoSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  Video: t.Optional(VideoSchema),
  JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
})

export const GetSegmentDetectionRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'GetSegmentDetectionRequest' },
)

export const TextDetectionResultSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TextDetection: t.Optional(t.Intersect([TextDetectionSchema, t.Unknown()])),
  },
  {
    description:
      'Information about text detected in a video. Incudes the detected text, the time in milliseconds from the start of the video that the text was detected, and where it was detected on the screen.',
  },
)

export const TextDetectionResultsSchema = t.Array(TextDetectionResultSchema)

export const GetTextDetectionResponseSchema = t.Object({
  JobStatus: t.Optional(t.Intersect([VideoJobStatusSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  VideoMetadata: t.Optional(VideoMetadataSchema),
  TextDetections: t.Optional(t.Intersect([TextDetectionResultsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  TextModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  Video: t.Optional(VideoSchema),
  JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
})

export const GetTextDetectionRequestSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'GetTextDetectionRequest' },
)

export const FaceRecordSchema = t.Object(
  {
    Face: t.Optional(t.Intersect([FaceSchema, t.Unknown()])),
    FaceDetail: t.Optional(t.Intersect([FaceDetailSchema, t.Unknown()])),
  },
  {
    description:
      "Object containing both the face metadata (stored in the backend database), and facial attributes that are detected but aren't stored in the database.",
  },
)

export const FaceRecordListSchema = t.Array(FaceRecordSchema)

export const ReasonSchema = t.UnionEnum(
  [
    'EXCEEDS_MAX_FACES',
    'EXTREME_POSE',
    'LOW_BRIGHTNESS',
    'LOW_SHARPNESS',
    'LOW_CONFIDENCE',
    'SMALL_BOUNDING_BOX',
    'LOW_FACE_QUALITY',
  ],
  { default: undefined },
)

export const ReasonsSchema = t.Array(ReasonSchema)

export const UnindexedFaceSchema = t.Object(
  {
    Reasons: t.Optional(t.Intersect([ReasonsSchema, t.Unknown()])),
    FaceDetail: t.Optional(t.Intersect([FaceDetailSchema, t.Unknown()])),
  },
  {
    description:
      "A face that <a>IndexFaces</a> detected, but didn't index. Use the <code>Reasons</code> response attribute to determine why a face wasn't indexed.",
  },
)

export const UnindexedFacesSchema = t.Array(UnindexedFaceSchema)

export const IndexFacesResponseSchema = t.Object(
  {
    FaceRecords: t.Optional(t.Intersect([FaceRecordListSchema, t.Unknown()])),
    OrientationCorrection: t.Optional(t.Intersect([OrientationCorrectionSchema, t.Unknown()])),
    FaceModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UnindexedFaces: t.Optional(t.Intersect([UnindexedFacesSchema, t.Unknown()])),
  },
  {
    example: {
      FaceRecords: [
        {
          Face: {
            BoundingBox: {
              Height: 0.33481481671333313,
              Left: 0.31888890266418457,
              Top: 0.4933333396911621,
              Width: 0.25,
            },
            Confidence: 99.9991226196289,
            FaceId: 'ff43d742-0c13-5d16-a3e8-03d3f58e980b',
            ImageId: '465f4e93-763e-51d0-b030-b9667a2d94b1',
          },
          FaceDetail: {
            BoundingBox: {
              Height: 0.33481481671333313,
              Left: 0.31888890266418457,
              Top: 0.4933333396911621,
              Width: 0.25,
            },
            Confidence: 99.9991226196289,
            Landmarks: [
              { Type: 'eyeLeft', X: 0.3976764678955078, Y: 0.6248345971107483 },
              { Type: 'eyeRight', X: 0.4810936450958252, Y: 0.6317117214202881 },
              { Type: 'noseLeft', X: 0.41986238956451416, Y: 0.7111940383911133 },
              { Type: 'mouthDown', X: 0.40525302290916443, Y: 0.7497701048851013 },
              { Type: 'mouthUp', X: 0.4753248989582062, Y: 0.7558549642562866 },
            ],
            Pose: { Pitch: -9.713645935058594, Roll: 4.707281112670898, Yaw: -24.438663482666016 },
            Quality: { Brightness: 29.23358917236328, Sharpness: 80 },
          },
        },
        {
          Face: {
            BoundingBox: {
              Height: 0.32592591643333435,
              Left: 0.5144444704055786,
              Top: 0.15111111104488373,
              Width: 0.24444444477558136,
            },
            Confidence: 99.99950408935547,
            FaceId: '8be04dba-4e58-520d-850e-9eae4af70eb2',
            ImageId: '465f4e93-763e-51d0-b030-b9667a2d94b1',
          },
          FaceDetail: {
            BoundingBox: {
              Height: 0.32592591643333435,
              Left: 0.5144444704055786,
              Top: 0.15111111104488373,
              Width: 0.24444444477558136,
            },
            Confidence: 99.99950408935547,
            Landmarks: [
              { Type: 'eyeLeft', X: 0.6006892323493958, Y: 0.290842205286026 },
              { Type: 'eyeRight', X: 0.6808141469955444, Y: 0.29609042406082153 },
              { Type: 'noseLeft', X: 0.6395332217216492, Y: 0.3522595763206482 },
              { Type: 'mouthDown', X: 0.5892083048820496, Y: 0.38689887523651123 },
              { Type: 'mouthUp', X: 0.674560010433197, Y: 0.394125759601593 },
            ],
            Pose: { Pitch: -4.683138370513916, Roll: 2.1029529571533203, Yaw: 6.716655254364014 },
            Quality: { Brightness: 34.951698303222656, Sharpness: 160 },
          },
        },
      ],
      OrientationCorrection: 'ROTATE_0',
    },
  },
)

export const MaxFacesToIndexSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const IndexFacesRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    Image: t.Intersect([ImageSchema, t.Unknown()]),
    ExternalImageId: t.Optional(t.Intersect([ExternalImageIdSchema, t.Unknown()])),
    DetectionAttributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    MaxFaces: t.Optional(t.Intersect([MaxFacesToIndexSchema, t.Unknown()])),
    QualityFilter: t.Optional(t.Intersect([QualityFilterSchema, t.Unknown()])),
  },
  { title: 'IndexFacesRequest' },
)

export const CollectionIdListSchema = t.Array(CollectionIdSchema)

export const FaceModelVersionListSchema = t.Array(StringSchema)

export const ListCollectionsResponseSchema = t.Object(
  {
    CollectionIds: t.Optional(t.Intersect([CollectionIdListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    FaceModelVersions: t.Optional(t.Intersect([FaceModelVersionListSchema, t.Unknown()])),
  },
  { example: { CollectionIds: ['myphotos'] } },
)

export const PageSizeSchema = t.Integer({ minimum: 0, maximum: 4096 })

export const ListCollectionsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListCollectionsRequest' },
)

export const DatasetEntrySchema = t.String({
  pattern: '^\\{.*\\}$',
  minLength: 1,
  maxLength: 100000,
})

export const DatasetEntriesSchema = t.Array(DatasetEntrySchema)

export const ListDatasetEntriesResponseSchema = t.Object(
  {
    DatasetEntries: t.Optional(t.Intersect([DatasetEntriesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([ExtendedPaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      DatasetEntries: [
        '{"source-ref":"s3://custom-labels-console-us-east-1-1111111111/assets/flowers_1_train_dataset/camellia4.jpg","camellia":1,"camellia-metadata":{"confidence":1,"job-name":"labeling-job/camellia","class-name":"camellia","human-annotated":"yes","creation-date":"2021-07-11T03:32:13.456Z","type":"groundtruth/image-classification"},"with_leaves":1,"with_leaves-metadata":{"confidence":1,"job-name":"labeling-job/with_leaves","class-name":"with_leaves","human-annotated":"yes","creation-date":"2021-07-11T03:32:13.456Z","type":"groundtruth/image-classification"},"cl-metadata":{"is_labeled":true}}',
      ],
      NextToken: '',
    },
  },
)

export const DatasetLabelSchema = t.String({ pattern: '.{1,}', minLength: 1, maxLength: 255 })

export const DatasetLabelsSchema = t.Array(DatasetLabelSchema, { minItems: 1, maxItems: 10 })

export const IsLabeledSchema = t.Boolean()

export const QueryStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 2048 })

export const HasErrorsSchema = t.Boolean()

export const ListDatasetEntriesPageSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListDatasetEntriesRequestSchema = t.Object(
  {
    DatasetArn: t.Intersect([DatasetArnSchema, t.Unknown()]),
    ContainsLabels: t.Optional(t.Intersect([DatasetLabelsSchema, t.Unknown()])),
    Labeled: t.Optional(t.Intersect([IsLabeledSchema, t.Unknown()])),
    SourceRefContains: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
    HasErrors: t.Optional(t.Intersect([HasErrorsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([ExtendedPaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListDatasetEntriesPageSizeSchema, t.Unknown()])),
  },
  { title: 'ListDatasetEntriesRequest' },
)

export const DatasetLabelStatsSchema = t.Object(
  {
    EntryCount: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
    BoundingBoxCount: t.Optional(t.Intersect([UIntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' Statistics about a label used in a dataset. For more information, see <a>DatasetLabelDescription</a>. ',
  },
)

export const DatasetLabelDescriptionSchema = t.Object(
  {
    LabelName: t.Optional(t.Intersect([DatasetLabelSchema, t.Unknown()])),
    LabelStats: t.Optional(t.Intersect([DatasetLabelStatsSchema, t.Unknown()])),
  },
  {
    description: ' Describes a dataset label. For more information, see <a>ListDatasetLabels</a>. ',
  },
)

export const DatasetLabelDescriptionsSchema = t.Array(DatasetLabelDescriptionSchema)

export const ListDatasetLabelsResponseSchema = t.Object(
  {
    DatasetLabelDescriptions: t.Optional(
      t.Intersect([DatasetLabelDescriptionsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([ExtendedPaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      DatasetLabelDescriptions: [
        { LabelName: 'camellia', LabelStats: { EntryCount: 1 } },
        { LabelName: 'with_leaves', LabelStats: { EntryCount: 2 } },
        { LabelName: 'mediterranean_spurge', LabelStats: { EntryCount: 1 } },
      ],
    },
  },
)

export const ListDatasetLabelsPageSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListDatasetLabelsRequestSchema = t.Object(
  {
    DatasetArn: t.Intersect([DatasetArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([ExtendedPaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListDatasetLabelsPageSizeSchema, t.Unknown()])),
  },
  { title: 'ListDatasetLabelsRequest' },
)

export const FaceListSchema = t.Array(FaceSchema)

export const ListFacesResponseSchema = t.Object(
  {
    Faces: t.Optional(t.Intersect([FaceListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FaceModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      FaceModelVersion: '6.0',
      Faces: [
        {
          BoundingBox: {
            Height: 0.056759100407361984,
            Left: 0.3453829884529114,
            Top: 0.36568498611450195,
            Width: 0.03177810087800026,
          },
          Confidence: 99.76940155029297,
          FaceId: 'c92265d4-5f9c-43af-a58e-12be0ce02bc3',
          ImageId: '56a0ca74-1c83-39dd-b363-051a64168a65',
          IndexFacesModelVersion: '6.0',
          UserId: 'demoUser2',
        },
        {
          BoundingBox: {
            Height: 0.06347999721765518,
            Left: 0.5160620212554932,
            Top: 0.6080359816551208,
            Width: 0.03254450112581253,
          },
          Confidence: 99.94369506835938,
          FaceId: '851cb847-dccc-4fea-9309-9f4805967855',
          ImageId: 'a8aed589-ceec-35f7-9c04-82e0b546b024',
          IndexFacesModelVersion: '6.0',
        },
        {
          BoundingBox: {
            Height: 0.05266290158033371,
            Left: 0.6513839960098267,
            Top: 0.4218429923057556,
            Width: 0.03094629943370819,
          },
          Confidence: 99.82969665527344,
          FaceId: 'c0eb3b65-24a0-41e1-b23a-1908b1aaeac1',
          ImageId: '56a0ca74-1c83-39dd-b363-051a64168a65',
          IndexFacesModelVersion: '6.0',
        },
      ],
    },
  },
)

export const ListFacesRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    FaceIds: t.Optional(t.Intersect([FaceIdListSchema, t.Unknown()])),
  },
  { title: 'ListFacesRequest' },
)

export const ProjectPolicyDocumentSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 2000,
})

export const ProjectPolicySchema = t.Object(
  {
    ProjectArn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
    PolicyName: t.Optional(t.Intersect([ProjectPolicyNameSchema, t.Unknown()])),
    PolicyRevisionId: t.Optional(t.Intersect([ProjectPolicyRevisionIdSchema, t.Unknown()])),
    PolicyDocument: t.Optional(t.Intersect([ProjectPolicyDocumentSchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a project policy in the response from <a>ListProjectPolicies</a>. </p> <p> </p>',
  },
)

export const ProjectPoliciesSchema = t.Array(ProjectPolicySchema)

export const ListProjectPoliciesResponseSchema = t.Object(
  {
    ProjectPolicies: t.Optional(t.Intersect([ProjectPoliciesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([ExtendedPaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      NextToken: '',
      ProjectPolicies: [
        {
          CreationTimestamp: '2022-07-01T11:51:27.086000-07:00',
          LastUpdatedTimestamp: '2022-07-01T11:51:27.086000-07:00',
          PolicyDocument:
            '{"Version":"2012-10-17","Statement":[{"Sid":"Statemented1","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::111122223333:root"},"Action":"rekognition:CopyProjectVersion","Resource":"*"}]}',
          PolicyName: 'testPolicy',
          PolicyRevisionId: '3b274c25e9203a56a99e00e3ff205fbc',
          ProjectArn:
            'arn:aws:rekognition:us-east-1:111122223333:project/my-sdk-project/1656557051929',
        },
      ],
    },
  },
)

export const ListProjectPoliciesPageSizeSchema = t.Integer({ minimum: 1, maximum: 5 })

export const ListProjectPoliciesRequestSchema = t.Object(
  {
    ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([ExtendedPaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ListProjectPoliciesPageSizeSchema, t.Unknown()])),
  },
  { title: 'ListProjectPoliciesRequest' },
)

export const StreamProcessorSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StreamProcessorNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StreamProcessorStatusSchema, t.Unknown()])),
  },
  {
    description:
      'An object that recognizes faces or labels in a streaming video. An Amazon Rekognition stream processor is created by a call to <a>CreateStreamProcessor</a>. The request parameters for <code>CreateStreamProcessor</code> describe the Kinesis video stream source for the streaming video, face recognition parameters, and where to stream the analysis resullts. ',
  },
)

export const StreamProcessorListSchema = t.Array(StreamProcessorSchema)

export const ListStreamProcessorsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  StreamProcessors: t.Optional(t.Intersect([StreamProcessorListSchema, t.Unknown()])),
})

export const ListStreamProcessorsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListStreamProcessorsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const ResourceArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const UserSchema = t.Object(
  {
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    UserStatus: t.Optional(t.Intersect([UserStatusSchema, t.Unknown()])),
  },
  { description: 'Metadata of the user stored in a collection.' },
)

export const UserListSchema = t.Array(UserSchema, { maxItems: 500 })

export const ListUsersResponseSchema = t.Object(
  {
    Users: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      NextToken: 'MGYZLAHX1T5a....',
      Users: [
        { UserId: 'demoUser4', UserStatus: 'CREATED' },
        { UserId: 'demoUser2', UserStatus: 'CREATED' },
      ],
    },
  },
)

export const MaxUserResultsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const ListUsersRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxUserResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListUsersRequest' },
)

export const PutProjectPolicyResponseSchema = t.Object(
  { PolicyRevisionId: t.Optional(t.Intersect([ProjectPolicyRevisionIdSchema, t.Unknown()])) },
  { example: { PolicyRevisionId: '0123456789abcdef' } },
)

export const PutProjectPolicyRequestSchema = t.Object(
  {
    ProjectArn: t.Intersect([ProjectArnSchema, t.Unknown()]),
    PolicyName: t.Intersect([ProjectPolicyNameSchema, t.Unknown()]),
    PolicyRevisionId: t.Optional(t.Intersect([ProjectPolicyRevisionIdSchema, t.Unknown()])),
    PolicyDocument: t.Intersect([ProjectPolicyDocumentSchema, t.Unknown()]),
  },
  { title: 'PutProjectPolicyRequest' },
)

export const MalformedPolicyDocumentExceptionSchema = t.Unknown()

export const CelebritySchema = t.Object(
  {
    Urls: t.Optional(t.Intersect([UrlsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([RekognitionUniqueIdSchema, t.Unknown()])),
    Face: t.Optional(t.Intersect([ComparedFaceSchema, t.Unknown()])),
    MatchConfidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    KnownGender: t.Optional(KnownGenderSchema),
  },
  {
    description:
      'Provides information about a celebrity recognized by the <a>RecognizeCelebrities</a> operation.',
  },
)

export const CelebrityListSchema = t.Array(CelebritySchema)

export const ComparedFaceListSchema = t.Array(ComparedFaceSchema)

export const RecognizeCelebritiesResponseSchema = t.Object({
  CelebrityFaces: t.Optional(t.Intersect([CelebrityListSchema, t.Unknown()])),
  UnrecognizedFaces: t.Optional(t.Intersect([ComparedFaceListSchema, t.Unknown()])),
  OrientationCorrection: t.Optional(t.Intersect([OrientationCorrectionSchema, t.Unknown()])),
})

export const RecognizeCelebritiesRequestSchema = t.Object(
  { Image: t.Intersect([ImageSchema, t.Unknown()]) },
  { title: 'RecognizeCelebritiesRequest' },
)

export const SearchFacesResponseSchema = t.Object(
  {
    SearchedFaceId: t.Optional(t.Intersect([FaceIdSchema, t.Unknown()])),
    FaceMatches: t.Optional(t.Intersect([FaceMatchListSchema, t.Unknown()])),
    FaceModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      FaceMatches: [
        {
          Face: {
            BoundingBox: {
              Height: 0.3259260058403015,
              Left: 0.5144439935684204,
              Top: 0.15111100673675537,
              Width: 0.24444399774074554,
            },
            Confidence: 99.99949645996094,
            FaceId: '8be04dba-4e58-520d-850e-9eae4af70eb2',
            ImageId: '465f4e93-763e-51d0-b030-b9667a2d94b1',
          },
          Similarity: 99.97222137451172,
        },
        {
          Face: {
            BoundingBox: {
              Height: 0.16555599868297577,
              Left: 0.30963000655174255,
              Top: 0.7066670060157776,
              Width: 0.22074100375175476,
            },
            Confidence: 100,
            FaceId: '29a75abe-397b-5101-ba4f-706783b2246c',
            ImageId: '147fdf82-7a71-52cf-819b-e786c7b9746e',
          },
          Similarity: 97.04154968261719,
        },
        {
          Face: {
            BoundingBox: {
              Height: 0.18888899683952332,
              Left: 0.3783380091190338,
              Top: 0.2355560064315796,
              Width: 0.25222599506378174,
            },
            Confidence: 99.9999008178711,
            FaceId: '908544ad-edc3-59df-8faf-6a87cc256cf5',
            ImageId: '3c731605-d772-541a-a5e7-0375dbc68a07',
          },
          Similarity: 95.94520568847656,
        },
      ],
      SearchedFaceId: '70008e50-75e4-55d0-8e80-363fb73b3a14',
    },
  },
)

export const MaxFacesSchema = t.Integer({ minimum: 1, maximum: 4096 })

export const SearchFacesRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    FaceId: t.Intersect([FaceIdSchema, t.Unknown()]),
    MaxFaces: t.Optional(t.Intersect([MaxFacesSchema, t.Unknown()])),
    FaceMatchThreshold: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  { title: 'SearchFacesRequest' },
)

export const SearchFacesByImageResponseSchema = t.Object(
  {
    SearchedFaceBoundingBox: t.Optional(t.Intersect([BoundingBoxSchema, t.Unknown()])),
    SearchedFaceConfidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    FaceMatches: t.Optional(t.Intersect([FaceMatchListSchema, t.Unknown()])),
    FaceModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      FaceMatches: [
        {
          Face: {
            BoundingBox: {
              Height: 0.3234420120716095,
              Left: 0.3233329951763153,
              Top: 0.5,
              Width: 0.24222199618816376,
            },
            Confidence: 99.99829864501953,
            FaceId: '38271d79-7bc2-5efb-b752-398a8d575b85',
            ImageId: 'd5631190-d039-54e4-b267-abd22c8647c5',
          },
          Similarity: 99.97036743164062,
        },
      ],
      SearchedFaceBoundingBox: {
        Height: 0.33481481671333313,
        Left: 0.31888890266418457,
        Top: 0.4933333396911621,
        Width: 0.25,
      },
      SearchedFaceConfidence: 99.9991226196289,
    },
  },
)

export const SearchFacesByImageRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    Image: t.Intersect([ImageSchema, t.Unknown()]),
    MaxFaces: t.Optional(t.Intersect([MaxFacesSchema, t.Unknown()])),
    FaceMatchThreshold: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    QualityFilter: t.Optional(t.Intersect([QualityFilterSchema, t.Unknown()])),
  },
  { title: 'SearchFacesByImageRequest' },
)

export const MatchedUserSchema = t.Object(
  {
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    UserStatus: t.Optional(t.Intersect([UserStatusSchema, t.Unknown()])),
  },
  { description: 'Contains metadata for a UserID matched with a given face.' },
)

export const UserMatchSchema = t.Object(
  {
    Similarity: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    User: t.Optional(t.Intersect([MatchedUserSchema, t.Unknown()])),
  },
  {
    description:
      'Provides UserID metadata along with the confidence in the match of this UserID with the input face.',
  },
)

export const UserMatchListSchema = t.Array(UserMatchSchema, { maxItems: 500 })

export const SearchedFaceSchema = t.Object(
  { FaceId: t.Optional(t.Intersect([FaceIdSchema, t.Unknown()])) },
  {
    description:
      'Provides face metadata such as FaceId, BoundingBox, Confidence of the input face used for search.',
  },
)

export const SearchedUserSchema = t.Object(
  { UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])) },
  { description: 'Contains metadata about a User searched for within a collection.' },
)

export const SearchUsersResponseSchema = t.Object(
  {
    UserMatches: t.Optional(t.Intersect([UserMatchListSchema, t.Unknown()])),
    FaceModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SearchedFace: t.Optional(t.Intersect([SearchedFaceSchema, t.Unknown()])),
    SearchedUser: t.Optional(t.Intersect([SearchedUserSchema, t.Unknown()])),
  },
  {
    example: {
      FaceModelVersion: '6',
      SearchedUser: { UserId: 'DemoUser' },
      UserMatches: [
        { Similarity: 99.88186645507812, User: { UserId: 'demoUser1', UserStatus: 'ACTIVE' } },
      ],
    },
  },
)

export const SearchUsersRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    FaceId: t.Optional(t.Intersect([FaceIdSchema, t.Unknown()])),
    UserMatchThreshold: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    MaxUsers: t.Optional(t.Intersect([MaxUserResultsSchema, t.Unknown()])),
  },
  { title: 'SearchUsersRequest' },
)

export const SearchedFaceDetailsSchema = t.Object(
  { FaceDetail: t.Optional(FaceDetailSchema) },
  { description: 'Contains data regarding the input face used for a search.' },
)

export const UnsearchedFaceReasonSchema = t.UnionEnum(
  [
    'FACE_NOT_LARGEST',
    'EXCEEDS_MAX_FACES',
    'EXTREME_POSE',
    'LOW_BRIGHTNESS',
    'LOW_SHARPNESS',
    'LOW_CONFIDENCE',
    'SMALL_BOUNDING_BOX',
    'LOW_FACE_QUALITY',
  ],
  { default: undefined },
)

export const UnsearchedFaceReasonsSchema = t.Array(UnsearchedFaceReasonSchema)

export const UnsearchedFaceSchema = t.Object(
  {
    FaceDetails: t.Optional(FaceDetailSchema),
    Reasons: t.Optional(t.Intersect([UnsearchedFaceReasonsSchema, t.Unknown()])),
  },
  {
    description:
      "Face details inferred from the image but not used for search. The response attribute contains reasons for why a face wasn't used for Search. ",
  },
)

export const UnsearchedFacesListSchema = t.Array(UnsearchedFaceSchema)

export const SearchUsersByImageResponseSchema = t.Object(
  {
    UserMatches: t.Optional(t.Intersect([UserMatchListSchema, t.Unknown()])),
    FaceModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SearchedFace: t.Optional(t.Intersect([SearchedFaceDetailsSchema, t.Unknown()])),
    UnsearchedFaces: t.Optional(t.Intersect([UnsearchedFacesListSchema, t.Unknown()])),
  },
  {
    example: {
      FaceModelVersion: '6',
      SearchedFace: {
        FaceDetail: {
          BoundingBox: {
            Height: 0.07510016113519669,
            Left: 0.3598678708076477,
            Top: 0.5391526818275452,
            Width: 0.03692837432026863,
          },
        },
      },
      UnsearchedFaces: [
        {
          FaceDetails: {
            BoundingBox: {
              Height: 0.0682177022099495,
              Left: 0.6102562546730042,
              Top: 0.5593535900115967,
              Width: 0.031677018851041794,
            },
          },
          Reasons: ['FACE_NOT_LARGEST'],
        },
        {
          FaceDetails: {
            BoundingBox: {
              Height: 0.06347997486591339,
              Left: 0.516062319278717,
              Top: 0.6080358028411865,
              Width: 0.03254449740052223,
            },
          },
          Reasons: ['FACE_NOT_LARGEST'],
        },
      ],
      UserMatches: [
        { Similarity: 99.88186645507812, User: { UserId: 'demoUser1', UserStatus: 'ACTIVE' } },
      ],
    },
  },
)

export const SearchUsersByImageRequestSchema = t.Object(
  {
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    Image: ImageSchema,
    UserMatchThreshold: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    MaxUsers: t.Optional(t.Intersect([MaxUserResultsSchema, t.Unknown()])),
    QualityFilter: t.Optional(t.Intersect([QualityFilterSchema, t.Unknown()])),
  },
  { title: 'SearchUsersByImageRequest' },
)

export const StartCelebrityRecognitionResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const NotificationChannelSchema = t.Object(
  {
    SNSTopicArn: t.Intersect([SNSTopicArnSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  {
    description:
      'The Amazon Simple Notification Service topic to which Amazon Rekognition publishes the completion status of a video analysis operation. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html">Calling Amazon Rekognition Video operations</a>. Note that the Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/api-video-roles.html#api-video-roles-all-topics">Giving access to multiple Amazon SNS topics</a>.',
  },
)

export const StartCelebrityRecognitionRequestSchema = t.Object(
  {
    Video: t.Intersect([VideoSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    NotificationChannel: t.Optional(t.Intersect([NotificationChannelSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
  },
  { title: 'StartCelebrityRecognitionRequest' },
)

export const VideoTooLargeExceptionSchema = t.Unknown()

export const StartContentModerationResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartContentModerationRequestSchema = t.Object(
  {
    Video: t.Intersect([VideoSchema, t.Unknown()]),
    MinConfidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    NotificationChannel: t.Optional(t.Intersect([NotificationChannelSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
  },
  { title: 'StartContentModerationRequest' },
)

export const StartFaceDetectionResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const FaceAttributesSchema = t.UnionEnum(['DEFAULT', 'ALL'], { default: undefined })

export const StartFaceDetectionRequestSchema = t.Object(
  {
    Video: t.Intersect([VideoSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    NotificationChannel: t.Optional(t.Intersect([NotificationChannelSchema, t.Unknown()])),
    FaceAttributes: t.Optional(t.Intersect([FaceAttributesSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
  },
  { title: 'StartFaceDetectionRequest' },
)

export const StartFaceSearchResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartFaceSearchRequestSchema = t.Object(
  {
    Video: t.Intersect([VideoSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    FaceMatchThreshold: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    CollectionId: t.Intersect([CollectionIdSchema, t.Unknown()]),
    NotificationChannel: t.Optional(t.Intersect([NotificationChannelSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
  },
  { title: 'StartFaceSearchRequest' },
)

export const StartLabelDetectionResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const LabelDetectionFeatureNameSchema = t.Literal('GENERAL_LABELS')

export const LabelDetectionFeatureListSchema = t.Array(LabelDetectionFeatureNameSchema, {
  minItems: 0,
  maxItems: 1,
})

export const LabelDetectionSettingsSchema = t.Object(
  { GeneralLabels: t.Optional(GeneralLabelsSettingsSchema) },
  {
    description:
      'Contains the specified filters that should be applied to a list of returned GENERAL_LABELS.',
  },
)

export const StartLabelDetectionRequestSchema = t.Object(
  {
    Video: t.Intersect([VideoSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    MinConfidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    NotificationChannel: t.Optional(t.Intersect([NotificationChannelSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
    Features: t.Optional(t.Intersect([LabelDetectionFeatureListSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([LabelDetectionSettingsSchema, t.Unknown()])),
  },
  { title: 'StartLabelDetectionRequest' },
)

export const StartPersonTrackingResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartPersonTrackingRequestSchema = t.Object(
  {
    Video: t.Intersect([VideoSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    NotificationChannel: t.Optional(t.Intersect([NotificationChannelSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
  },
  { title: 'StartPersonTrackingRequest' },
)

export const StartProjectVersionResponseSchema = t.Object(
  { Status: t.Optional(t.Intersect([ProjectVersionStatusSchema, t.Unknown()])) },
  { example: { Status: 'STARTING' } },
)

export const StartProjectVersionRequestSchema = t.Object(
  {
    ProjectVersionArn: t.Intersect([ProjectVersionArnSchema, t.Unknown()]),
    MinInferenceUnits: t.Intersect([InferenceUnitsSchema, t.Unknown()]),
    MaxInferenceUnits: t.Optional(t.Intersect([InferenceUnitsSchema, t.Unknown()])),
  },
  { title: 'StartProjectVersionRequest' },
)

export const StartSegmentDetectionResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const MaxPixelThresholdSchema = t.Number({ format: 'float', minimum: 0, maximum: 1 })

export const MinCoveragePercentageSchema = t.Number({ format: 'float', minimum: 0, maximum: 100 })

export const BlackFrameSchema = t.Object(
  {
    MaxPixelThreshold: t.Optional(t.Intersect([MaxPixelThresholdSchema, t.Unknown()])),
    MinCoveragePercentage: t.Optional(t.Intersect([MinCoveragePercentageSchema, t.Unknown()])),
  },
  {
    description:
      ' A filter that allows you to control the black frame detection by specifying the black levels and pixel coverage of black pixels in a frame. As videos can come from multiple sources, formats, and time periods, they may contain different standards and varying noise levels for black frames that need to be accounted for. For more information, see <a>StartSegmentDetection</a>. ',
  },
)

export const StartTechnicalCueDetectionFilterSchema = t.Object(
  {
    MinSegmentConfidence: t.Optional(t.Intersect([SegmentConfidenceSchema, t.Unknown()])),
    BlackFrame: t.Optional(t.Intersect([BlackFrameSchema, t.Unknown()])),
  },
  {
    description:
      'Filters for the technical segments returned by <a>GetSegmentDetection</a>. For more information, see <a>StartSegmentDetectionFilters</a>.',
  },
)

export const StartShotDetectionFilterSchema = t.Object(
  { MinSegmentConfidence: t.Optional(t.Intersect([SegmentConfidenceSchema, t.Unknown()])) },
  {
    description:
      'Filters for the shot detection segments returned by <code>GetSegmentDetection</code>. For more information, see <a>StartSegmentDetectionFilters</a>.',
  },
)

export const StartSegmentDetectionFiltersSchema = t.Object(
  {
    TechnicalCueFilter: t.Optional(
      t.Intersect([StartTechnicalCueDetectionFilterSchema, t.Unknown()]),
    ),
    ShotFilter: t.Optional(t.Intersect([StartShotDetectionFilterSchema, t.Unknown()])),
  },
  {
    description:
      'Filters applied to the technical cue or shot detection segments. For more information, see <a>StartSegmentDetection</a>. ',
  },
)

export const SegmentTypesSchema = t.Array(SegmentTypeSchema, { minItems: 1 })

export const StartSegmentDetectionRequestSchema = t.Object(
  {
    Video: VideoSchema,
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    NotificationChannel: t.Optional(t.Intersect([NotificationChannelSchema, t.Unknown()])),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([StartSegmentDetectionFiltersSchema, t.Unknown()])),
    SegmentTypes: t.Intersect([SegmentTypesSchema, t.Unknown()]),
  },
  { title: 'StartSegmentDetectionRequest' },
)

export const StartStreamProcessorSessionIdSchema = t.String()

export const StartStreamProcessorResponseSchema = t.Object({
  SessionId: t.Optional(t.Intersect([StartStreamProcessorSessionIdSchema, t.Unknown()])),
})

export const KinesisVideoStreamFragmentNumberSchema = t.String({
  pattern: '^[0-9]+$',
  minLength: 1,
  maxLength: 128,
})

export const KinesisVideoStreamStartSelectorSchema = t.Object(
  {
    ProducerTimestamp: t.Optional(t.Intersect([ULongSchema, t.Unknown()])),
    FragmentNumber: t.Optional(t.Intersect([KinesisVideoStreamFragmentNumberSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the starting point in a Kinesis stream to start processing. You can use the producer timestamp or the fragment number. One of either producer timestamp or fragment number is required. If you use the producer timestamp, you must put the time in milliseconds. For more information about fragment numbers, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_reader_Fragment.html">Fragment</a>. ',
  },
)

export const StreamProcessingStartSelectorSchema = t.Object(
  {
    KVSStreamStartSelector: t.Optional(
      t.Intersect([KinesisVideoStreamStartSelectorSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.',
  },
)

export const MaxDurationInSecondsULongSchema = t.Integer({ minimum: 1, maximum: 120 })

export const StreamProcessingStopSelectorSchema = t.Object(
  { MaxDurationInSeconds: t.Optional(t.Intersect([MaxDurationInSecondsULongSchema, t.Unknown()])) },
  {
    description:
      ' Specifies when to stop processing the stream. You can specify a maximum amount of time to process the video. ',
  },
)

export const StartStreamProcessorRequestSchema = t.Object(
  {
    Name: t.Intersect([StreamProcessorNameSchema, t.Unknown()]),
    StartSelector: t.Optional(t.Intersect([StreamProcessingStartSelectorSchema, t.Unknown()])),
    StopSelector: t.Optional(t.Intersect([StreamProcessingStopSelectorSchema, t.Unknown()])),
  },
  { title: 'StartStreamProcessorRequest' },
)

export const StartTextDetectionResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartTextDetectionFiltersSchema = t.Object(
  {
    WordFilter: t.Optional(t.Intersect([DetectionFilterSchema, t.Unknown()])),
    RegionsOfInterest: t.Optional(t.Intersect([RegionsOfInterestSchema, t.Unknown()])),
  },
  {
    description:
      "Set of optional parameters that let you set the criteria text must meet to be included in your response. <code>WordFilter</code> looks at a word's height, width and minimum confidence. <code>RegionOfInterest</code> lets you set a specific region of the screen to look for text in.",
  },
)

export const StartTextDetectionRequestSchema = t.Object(
  {
    Video: VideoSchema,
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    NotificationChannel: t.Optional(NotificationChannelSchema),
    JobTag: t.Optional(t.Intersect([JobTagSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([StartTextDetectionFiltersSchema, t.Unknown()])),
  },
  { title: 'StartTextDetectionRequest' },
)

export const StopProjectVersionResponseSchema = t.Object(
  { Status: t.Optional(t.Intersect([ProjectVersionStatusSchema, t.Unknown()])) },
  { example: { Status: 'STOPPING' } },
)

export const StopProjectVersionRequestSchema = t.Object(
  { ProjectVersionArn: t.Intersect([ProjectVersionArnSchema, t.Unknown()]) },
  { title: 'StopProjectVersionRequest' },
)

export const StopStreamProcessorResponseSchema = t.Object({})

export const StopStreamProcessorRequestSchema = t.Object(
  { Name: t.Intersect([StreamProcessorNameSchema, t.Unknown()]) },
  { title: 'StopStreamProcessorRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagMapSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$',
  minLength: 1,
  maxLength: 128,
})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateDatasetEntriesResponseSchema = t.Object({}, { example: {} })

export const GroundTruthBlobSchema = t.String({ minLength: 1, maxLength: 5242880 })

export const DatasetChangesSchema = t.Object(
  { GroundTruth: t.Intersect([GroundTruthBlobSchema, t.Unknown()]) },
  {
    description:
      " Describes updates or additions to a dataset. A Single update or addition is an entry (JSON Line) that provides information about a single image. To update an existing entry, you match the <code>source-ref</code> field of the update entry with the <code>source-ref</code> filed of the entry that you want to update. If the <code>source-ref</code> field doesn't match an existing entry, the entry is added to dataset as a new entry. ",
  },
)

export const UpdateDatasetEntriesRequestSchema = t.Object(
  {
    DatasetArn: t.Intersect([DatasetArnSchema, t.Unknown()]),
    Changes: t.Intersect([DatasetChangesSchema, t.Unknown()]),
  },
  { title: 'UpdateDatasetEntriesRequest' },
)

export const UpdateStreamProcessorResponseSchema = t.Object({})

export const ConnectedHomeSettingsForUpdateSchema = t.Object(
  {
    Labels: t.Optional(t.Intersect([ConnectedHomeLabelsSchema, t.Unknown()])),
    MinConfidence: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
  },
  {
    description:
      ' The label detection settings you want to use in your stream processor. This includes the labels you want the stream processor to detect and the minimum confidence level allowed to label objects. ',
  },
)

export const StreamProcessorSettingsForUpdateSchema = t.Object(
  {
    ConnectedHomeForUpdate: t.Optional(
      t.Intersect([ConnectedHomeSettingsForUpdateSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' The stream processor settings that you want to update. <code>ConnectedHome</code> settings can be updated to detect different labels with a different minimum confidence. ',
  },
)

export const StreamProcessorParameterToDeleteSchema = t.UnionEnum(
  ['ConnectedHomeMinConfidence', 'RegionsOfInterest'],
  { default: undefined },
)

export const StreamProcessorParametersToDeleteSchema = t.Array(
  StreamProcessorParameterToDeleteSchema,
)

export const UpdateStreamProcessorRequestSchema = t.Object(
  {
    Name: t.Intersect([StreamProcessorNameSchema, t.Unknown()]),
    SettingsForUpdate: t.Optional(
      t.Intersect([StreamProcessorSettingsForUpdateSchema, t.Unknown()]),
    ),
    RegionsOfInterestForUpdate: t.Optional(t.Intersect([RegionsOfInterestSchema, t.Unknown()])),
    DataSharingPreferenceForUpdate: t.Optional(
      t.Intersect([StreamProcessorDataSharingPreferenceSchema, t.Unknown()]),
    ),
    ParametersToDelete: t.Optional(
      t.Intersect([StreamProcessorParametersToDeleteSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateStreamProcessorRequest' },
)
