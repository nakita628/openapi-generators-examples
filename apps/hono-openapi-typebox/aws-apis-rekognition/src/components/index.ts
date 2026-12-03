import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const FaceIdSchema = Type.String({
  ref: 'FaceId',
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export type FaceId = Static<typeof FaceIdSchema>

export const AssociatedFaceSchema = Type.Object(
  {
    FaceId: Type.Optional(
      Type.Intersect([
        FaceIdSchema,
        Type.Any({ description: 'Unique identifier assigned to the face.' }),
      ]),
    ),
  },
  {
    ref: 'AssociatedFace',
    description: 'Provides face metadata for the faces that are associated to a specific UserID.',
  },
)

export type AssociatedFace = Static<typeof AssociatedFaceSchema>

export const AssociatedFacesListSchema = Type.Array(AssociatedFaceSchema, {
  ref: 'AssociatedFacesList',
  minItems: 0,
  maxItems: 100,
})

export type AssociatedFacesList = Static<typeof AssociatedFacesListSchema>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  pattern: '[a-zA-Z0-9_.\\-:]+',
  minLength: 1,
  maxLength: 128,
})

export type UserId = Static<typeof UserIdSchema>

export const PercentSchema = Type.Number({ ref: 'Percent', minimum: 0, maximum: 100 })

export type Percent = Static<typeof PercentSchema>

export const UnsuccessfulFaceAssociationReasonSchema = Type.Union(
  [
    Type.Literal('FACE_NOT_FOUND'),
    Type.Literal('ASSOCIATED_TO_A_DIFFERENT_USER'),
    Type.Literal('LOW_MATCH_CONFIDENCE'),
  ],
  { ref: 'UnsuccessfulFaceAssociationReason' },
)

export type UnsuccessfulFaceAssociationReason = Static<
  typeof UnsuccessfulFaceAssociationReasonSchema
>

export const UnsuccessfulFaceAssociationReasonsSchema = Type.Array(
  UnsuccessfulFaceAssociationReasonSchema,
  { ref: 'UnsuccessfulFaceAssociationReasons' },
)

export type UnsuccessfulFaceAssociationReasons = Static<
  typeof UnsuccessfulFaceAssociationReasonsSchema
>

export const UnsuccessfulFaceAssociationSchema = Type.Object(
  {
    FaceId: Type.Optional(
      Type.Intersect([
        FaceIdSchema,
        Type.Any({ description: 'A unique identifier assigned to the face. ' }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'A provided ID for the UserID. Unique within the collection. ' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            "Match confidence with the UserID, provides information regarding if a face association was unsuccessful because it didn't meet UserMatchThreshold.",
        }),
      ]),
    ),
    Reasons: Type.Optional(
      Type.Intersect([
        UnsuccessfulFaceAssociationReasonsSchema,
        Type.Any({ description: ' The reason why the association was unsuccessful. ' }),
      ]),
    ),
  },
  {
    ref: 'UnsuccessfulFaceAssociation',
    description:
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully associated.',
  },
)

export type UnsuccessfulFaceAssociation = Static<typeof UnsuccessfulFaceAssociationSchema>

export const UnsuccessfulFaceAssociationListSchema = Type.Array(UnsuccessfulFaceAssociationSchema, {
  ref: 'UnsuccessfulFaceAssociationList',
  minItems: 0,
  maxItems: 500,
})

export type UnsuccessfulFaceAssociationList = Static<typeof UnsuccessfulFaceAssociationListSchema>

export const UserStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('CREATING'),
    Type.Literal('CREATED'),
  ],
  { ref: 'UserStatus' },
)

export type UserStatus = Static<typeof UserStatusSchema>

export const AssociateFacesResponseSchema = Type.Object(
  {
    AssociatedFaces: Type.Optional(
      Type.Intersect([
        AssociatedFacesListSchema,
        Type.Any({
          description:
            'An array of AssociatedFace objects containing FaceIDs that are successfully associated with the UserID is returned. Returned if the AssociateFaces action is successful.',
        }),
      ]),
    ),
    UnsuccessfulFaceAssociations: Type.Optional(
      Type.Intersect([
        UnsuccessfulFaceAssociationListSchema,
        Type.Any({
          description:
            'An array of UnsuccessfulAssociation objects containing FaceIDs that are not successfully associated along with the reasons. Returned if the AssociateFaces action is successful.',
        }),
      ]),
    ),
    UserStatus: Type.Optional(
      Type.Intersect([
        UserStatusSchema,
        Type.Any({
          description:
            'The status of an update made to a UserID. Reflects if the UserID has been updated for every requested change.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssociateFacesResponse',
    examples: [
      {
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
    ],
  },
)

export type AssociateFacesResponse = Static<typeof AssociateFacesResponseSchema>

export const CollectionIdSchema = Type.String({
  ref: 'CollectionId',
  pattern: '[a-zA-Z0-9_.\\-]+',
  minLength: 1,
  maxLength: 255,
})

export type CollectionId = Static<typeof CollectionIdSchema>

export const UserFaceIdListSchema = Type.Array(FaceIdSchema, {
  ref: 'UserFaceIdList',
  minItems: 1,
  maxItems: 100,
})

export type UserFaceIdList = Static<typeof UserFaceIdListSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const AssociateFacesRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'The ID of an existing collection containing the UserID.' }),
    ]),
    UserId: Type.Intersect([
      UserIdSchema,
      Type.Any({ description: 'The ID for the existing UserID.' }),
    ]),
    FaceIds: Type.Intersect([
      UserFaceIdListSchema,
      Type.Any({ description: 'An array of FaceIDs to associate with the UserID.' }),
    ]),
    UserMatchThreshold: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'An optional value specifying the minimum confidence in the UserID match to return. The default value is 75.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the request to <code>AssociateFaces</code>. If you use the same token with multiple <code>AssociateFaces</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateFacesRequest' },
)

export type AssociateFacesRequest = Static<typeof AssociateFacesRequestSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ProvisionedThroughputExceededExceptionSchema = Type.Any({
  ref: 'ProvisionedThroughputExceededException',
})

export type ProvisionedThroughputExceededException = Static<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const IdempotentParameterMismatchExceptionSchema = Type.Any({
  ref: 'IdempotentParameterMismatchException',
})

export type IdempotentParameterMismatchException = Static<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const FloatSchema = Type.Number({ ref: 'Float' })

export type Float = Static<typeof FloatSchema>

export const BoundingBoxSchema = Type.Object(
  {
    Width: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description: 'Width of the bounding box as a ratio of the overall image width.',
        }),
      ]),
    ),
    Height: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description: 'Height of the bounding box as a ratio of the overall image height.',
        }),
      ]),
    ),
    Left: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description: 'Left coordinate of the bounding box as a ratio of overall image width.',
        }),
      ]),
    ),
    Top: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description: 'Top coordinate of the bounding box as a ratio of overall image height.',
        }),
      ]),
    ),
  },
  {
    ref: 'BoundingBox',
    description:
      '<p>Identifies the bounding box around the label, face, text, object of interest, or personal protective equipment. The <code>left</code> (x-coordinate) and <code>top</code> (y-coordinate) are coordinates representing the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>The <code>top</code> and <code>left</code> values returned are ratios of the overall image size. For example, if the input image is 700x200 pixels, and the top-left coordinate of the bounding box is 350x50 pixels, the API returns a <code>left</code> value of 0.5 (350/700) and a <code>top</code> value of 0.25 (50/200).</p> <p>The <code>width</code> and <code>height</code> values represent the dimensions of the bounding box as a ratio of the overall image dimension. For example, if the input image is 700x200 pixels, and the bounding box width is 70 pixels, the width returned is 0.1. </p> <note> <p> The bounding box coordinates can have negative values. For example, if Amazon Rekognition is able to detect a face that is at the image edge and is only partially visible, the service can return coordinates that are outside the image bounds and, depending on the image edge, you might get negative values or values greater than 1 for the <code>left</code> or <code>top</code> values. </p> </note>',
  },
)

export type BoundingBox = Static<typeof BoundingBoxSchema>

export const ComparedSourceImageFaceSchema = Type.Object(
  {
    BoundingBox: Type.Optional(
      Type.Intersect([BoundingBoxSchema, Type.Any({ description: 'Bounding box of the face.' })]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description: 'Confidence level that the selected bounding box contains a face.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComparedSourceImageFace',
    description:
      'Type that describes the face Amazon Rekognition chose to compare with the faces in the target. This contains a bounding box for the selected face and confidence level that the bounding box contains a face. Note that Amazon Rekognition selects the largest face in the source image for this comparison. ',
  },
)

export type ComparedSourceImageFace = Static<typeof ComparedSourceImageFaceSchema>

export const LandmarkTypeSchema = Type.Union(
  [
    Type.Literal('eyeLeft'),
    Type.Literal('eyeRight'),
    Type.Literal('nose'),
    Type.Literal('mouthLeft'),
    Type.Literal('mouthRight'),
    Type.Literal('leftEyeBrowLeft'),
    Type.Literal('leftEyeBrowRight'),
    Type.Literal('leftEyeBrowUp'),
    Type.Literal('rightEyeBrowLeft'),
    Type.Literal('rightEyeBrowRight'),
    Type.Literal('rightEyeBrowUp'),
    Type.Literal('leftEyeLeft'),
    Type.Literal('leftEyeRight'),
    Type.Literal('leftEyeUp'),
    Type.Literal('leftEyeDown'),
    Type.Literal('rightEyeLeft'),
    Type.Literal('rightEyeRight'),
    Type.Literal('rightEyeUp'),
    Type.Literal('rightEyeDown'),
    Type.Literal('noseLeft'),
    Type.Literal('noseRight'),
    Type.Literal('mouthUp'),
    Type.Literal('mouthDown'),
    Type.Literal('leftPupil'),
    Type.Literal('rightPupil'),
    Type.Literal('upperJawlineLeft'),
    Type.Literal('midJawlineLeft'),
    Type.Literal('chinBottom'),
    Type.Literal('midJawlineRight'),
    Type.Literal('upperJawlineRight'),
  ],
  { ref: 'LandmarkType' },
)

export type LandmarkType = Static<typeof LandmarkTypeSchema>

export const LandmarkSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([LandmarkTypeSchema, Type.Any({ description: 'Type of landmark.' })]),
    ),
    X: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The x-coordinate of the landmark expressed as a ratio of the width of the image. The x-coordinate is measured from the left-side of the image. For example, if the image is 700 pixels wide and the x-coordinate of the landmark is at 350 pixels, this value is 0.5. ',
        }),
      ]),
    ),
    Y: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The y-coordinate of the landmark expressed as a ratio of the height of the image. The y-coordinate is measured from the top of the image. For example, if the image height is 200 pixels and the y-coordinate of the landmark is at 50 pixels, this value is 0.25.',
        }),
      ]),
    ),
  },
  { ref: 'Landmark', description: 'Indicates the location of the landmark on the face.' },
)

export type Landmark = Static<typeof LandmarkSchema>

export const LandmarksSchema = Type.Array(LandmarkSchema, { ref: 'Landmarks' })

export type Landmarks = Static<typeof LandmarksSchema>

export const DegreeSchema = Type.Number({ ref: 'Degree', minimum: -180, maximum: 180 })

export type Degree = Static<typeof DegreeSchema>

export const PoseSchema = Type.Object(
  {
    Roll: Type.Optional(
      Type.Intersect([
        DegreeSchema,
        Type.Any({ description: 'Value representing the face rotation on the roll axis.' }),
      ]),
    ),
    Yaw: Type.Optional(
      Type.Intersect([
        DegreeSchema,
        Type.Any({ description: 'Value representing the face rotation on the yaw axis.' }),
      ]),
    ),
    Pitch: Type.Optional(
      Type.Intersect([
        DegreeSchema,
        Type.Any({ description: 'Value representing the face rotation on the pitch axis.' }),
      ]),
    ),
  },
  {
    ref: 'Pose',
    description: 'Indicates the pose of the face as determined by its pitch, roll, and yaw.',
  },
)

export type Pose = Static<typeof PoseSchema>

export const ImageQualitySchema = Type.Object(
  {
    Brightness: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'Value representing brightness of the face. The service returns a value between 0 and 100 (inclusive). A higher value indicates a brighter face image.',
        }),
      ]),
    ),
    Sharpness: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'Value representing sharpness of the face. The service returns a value between 0 and 100 (inclusive). A higher value indicates a sharper face image.',
        }),
      ]),
    ),
  },
  { ref: 'ImageQuality', description: 'Identifies face image brightness and sharpness. ' },
)

export type ImageQuality = Static<typeof ImageQualitySchema>

export const EmotionNameSchema = Type.Union(
  [
    Type.Literal('HAPPY'),
    Type.Literal('SAD'),
    Type.Literal('ANGRY'),
    Type.Literal('CONFUSED'),
    Type.Literal('DISGUSTED'),
    Type.Literal('SURPRISED'),
    Type.Literal('CALM'),
    Type.Literal('UNKNOWN'),
    Type.Literal('FEAR'),
  ],
  { ref: 'EmotionName' },
)

export type EmotionName = Static<typeof EmotionNameSchema>

export const EmotionSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([EmotionNameSchema, Type.Any({ description: 'Type of emotion detected.' })]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Level of confidence in the determination.' }),
      ]),
    ),
  },
  {
    ref: 'Emotion',
    description:
      "The emotions that appear to be expressed on the face, and the confidence level in the determination. The API is only making a determination of the physical appearance of a person's face. It is not a determination of the person’s internal emotional state and should not be used in such a way. For example, a person pretending to have a sad face might not be sad emotionally.",
  },
)

export type Emotion = Static<typeof EmotionSchema>

export const EmotionsSchema = Type.Array(EmotionSchema, { ref: 'Emotions' })

export type Emotions = Static<typeof EmotionsSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const SmileSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Boolean value that indicates whether the face is smiling or not.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Level of confidence in the determination.' }),
      ]),
    ),
  },
  {
    ref: 'Smile',
    description:
      'Indicates whether or not the face is smiling, and the confidence level in the determination.',
  },
)

export type Smile = Static<typeof SmileSchema>

export const ComparedFaceSchema = Type.Object(
  {
    BoundingBox: Type.Optional(
      Type.Intersect([BoundingBoxSchema, Type.Any({ description: 'Bounding box of the face.' })]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description: 'Level of confidence that what the bounding box contains is a face.',
        }),
      ]),
    ),
    Landmarks: Type.Optional(
      Type.Intersect([LandmarksSchema, Type.Any({ description: 'An array of facial landmarks.' })]),
    ),
    Pose: Type.Optional(
      Type.Intersect([
        PoseSchema,
        Type.Any({
          description: 'Indicates the pose of the face as determined by its pitch, roll, and yaw.',
        }),
      ]),
    ),
    Quality: Type.Optional(
      Type.Intersect([
        ImageQualitySchema,
        Type.Any({ description: 'Identifies face image brightness and sharpness. ' }),
      ]),
    ),
    Emotions: Type.Optional(
      Type.Intersect([
        EmotionsSchema,
        Type.Any({
          description:
            ' The emotions that appear to be expressed on the face, and the confidence level in the determination. Valid values include "Happy", "Sad", "Angry", "Confused", "Disgusted", "Surprised", "Calm", "Unknown", and "Fear". ',
        }),
      ]),
    ),
    Smile: Type.Optional(
      Type.Intersect([
        SmileSchema,
        Type.Any({
          description:
            ' Indicates whether or not the face is smiling, and the confidence level in the determination. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ComparedFace',
    description:
      'Provides face metadata for target image faces that are analyzed by <code>CompareFaces</code> and <code>RecognizeCelebrities</code>.',
  },
)

export type ComparedFace = Static<typeof ComparedFaceSchema>

export const CompareFacesMatchSchema = Type.Object(
  {
    Similarity: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Level of confidence that the faces match.' }),
      ]),
    ),
    Face: Type.Optional(
      Type.Intersect([
        ComparedFaceSchema,
        Type.Any({
          description:
            'Provides face metadata (bounding box and confidence that the bounding box actually contains a face).',
        }),
      ]),
    ),
  },
  {
    ref: 'CompareFacesMatch',
    description:
      'Provides information about a face in a target image that matches the source image face analyzed by <code>CompareFaces</code>. The <code>Face</code> property contains the bounding box of the face in the target image. The <code>Similarity</code> property is the confidence that the source image face matches the face in the bounding box.',
  },
)

export type CompareFacesMatch = Static<typeof CompareFacesMatchSchema>

export const CompareFacesMatchListSchema = Type.Array(CompareFacesMatchSchema, {
  ref: 'CompareFacesMatchList',
})

export type CompareFacesMatchList = Static<typeof CompareFacesMatchListSchema>

export const CompareFacesUnmatchListSchema = Type.Array(ComparedFaceSchema, {
  ref: 'CompareFacesUnmatchList',
})

export type CompareFacesUnmatchList = Static<typeof CompareFacesUnmatchListSchema>

export const OrientationCorrectionSchema = Type.Union(
  [
    Type.Literal('ROTATE_0'),
    Type.Literal('ROTATE_90'),
    Type.Literal('ROTATE_180'),
    Type.Literal('ROTATE_270'),
  ],
  { ref: 'OrientationCorrection' },
)

export type OrientationCorrection = Static<typeof OrientationCorrectionSchema>

export const CompareFacesResponseSchema = Type.Object(
  {
    SourceImageFace: Type.Optional(
      Type.Intersect([
        ComparedSourceImageFaceSchema,
        Type.Any({ description: 'The face in the source image that was used for comparison.' }),
      ]),
    ),
    FaceMatches: Type.Optional(
      Type.Intersect([
        CompareFacesMatchListSchema,
        Type.Any({
          description:
            'An array of faces in the target image that match the source image face. Each <code>CompareFacesMatch</code> object provides the bounding box, the confidence level that the bounding box contains a face, and the similarity score for the face in the bounding box and the face in the source image.',
        }),
      ]),
    ),
    UnmatchedFaces: Type.Optional(
      Type.Intersect([
        CompareFacesUnmatchListSchema,
        Type.Any({
          description:
            'An array of faces in the target image that did not match the source image face.',
        }),
      ]),
    ),
    SourceImageOrientationCorrection: Type.Optional(
      Type.Intersect([
        OrientationCorrectionSchema,
        Type.Any({
          description:
            "<p>The value of <code>SourceImageOrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
        }),
      ]),
    ),
    TargetImageOrientationCorrection: Type.Optional(
      Type.Intersect([
        OrientationCorrectionSchema,
        Type.Any({
          description:
            "<p>The value of <code>TargetImageOrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'CompareFacesResponse',
    examples: [
      {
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
    ],
  },
)

export type CompareFacesResponse = Static<typeof CompareFacesResponseSchema>

export const ImageBlobSchema = Type.String({ ref: 'ImageBlob', minLength: 1, maxLength: 5242880 })

export type ImageBlob = Static<typeof ImageBlobSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '[0-9A-Za-z\\.\\-_]*',
  minLength: 3,
  maxLength: 255,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3ObjectNameSchema = Type.String({
  ref: 'S3ObjectName',
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectName = Static<typeof S3ObjectNameSchema>

export const S3ObjectVersionSchema = Type.String({
  ref: 'S3ObjectVersion',
  minLength: 1,
  maxLength: 1024,
})

export type S3ObjectVersion = Static<typeof S3ObjectVersionSchema>

export const S3ObjectSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([S3BucketSchema, Type.Any({ description: 'Name of the S3 bucket.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([S3ObjectNameSchema, Type.Any({ description: 'S3 object key name.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        S3ObjectVersionSchema,
        Type.Any({
          description: 'If the bucket is versioning enabled, you can specify the object version. ',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Object',
    description:
      '<p>Provides the S3 bucket name and object name.</p> <p>The region for the S3 bucket containing the S3 object must match the region you use for Amazon Rekognition operations.</p> <p>For Amazon Rekognition to process an S3 object, the user must have permission to access the S3 object. For more information, see How Amazon Rekognition works with IAM in the Amazon Rekognition Developer Guide. </p>',
  },
)

export type S3Object = Static<typeof S3ObjectSchema>

export const ImageSchema = Type.Object(
  {
    Bytes: Type.Optional(
      Type.Intersect([
        ImageBlobSchema,
        Type.Any({
          description:
            'Blob of image bytes up to 5 MBs. Note that the maximum image size you can pass to <code>DetectCustomLabels</code> is 4MB. ',
        }),
      ]),
    ),
    S3Object: Type.Optional(
      Type.Intersect([
        S3ObjectSchema,
        Type.Any({ description: 'Identifies an S3 object as the image source.' }),
      ]),
    ),
  },
  {
    ref: 'Image',
    description:
      '<p>Provides the input image either as bytes or an S3 object.</p> <p>You pass image bytes to an Amazon Rekognition API operation by using the <code>Bytes</code> property. For example, you would use the <code>Bytes</code> property to pass an image loaded from a local file system. Image bytes passed by using the <code>Bytes</code> property must be base64-encoded. Your code may not need to encode image bytes if you are using an AWS SDK to call Amazon Rekognition API operations. </p> <p>For more information, see Analyzing an Image Loaded from a Local File System in the Amazon Rekognition Developer Guide.</p> <p> You pass images stored in an S3 bucket to an Amazon Rekognition API operation by using the <code>S3Object</code> property. Images stored in an S3 bucket do not need to be base64-encoded.</p> <p>The region for the S3 bucket containing the S3 object must match the region you use for Amazon Rekognition operations.</p> <p>If you use the AWS CLI to call Amazon Rekognition operations, passing image bytes using the Bytes property is not supported. You must first upload the image to an Amazon S3 bucket and then call the operation using the S3Object property.</p> <p>For Amazon Rekognition to process an S3 object, the user must have permission to access the S3 object. For more information, see How Amazon Rekognition works with IAM in the Amazon Rekognition Developer Guide. </p>',
  },
)

export type Image = Static<typeof ImageSchema>

export const QualityFilterSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('AUTO'),
    Type.Literal('LOW'),
    Type.Literal('MEDIUM'),
    Type.Literal('HIGH'),
  ],
  { ref: 'QualityFilter' },
)

export type QualityFilter = Static<typeof QualityFilterSchema>

export const CompareFacesRequestSchema = Type.Object(
  {
    SourceImage: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
    ]),
    TargetImage: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          '<p>The target image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
    ]),
    SimilarityThreshold: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The minimum level of confidence in the face matches that a match must meet to be included in the <code>FaceMatches</code> array.',
        }),
      ]),
    ),
    QualityFilter: Type.Optional(
      Type.Intersect([
        QualityFilterSchema,
        Type.Any({
          description:
            "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't compared. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. The default value is <code>NONE</code>. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CompareFacesRequest' },
)

export type CompareFacesRequest = Static<typeof CompareFacesRequestSchema>

export const InvalidS3ObjectExceptionSchema = Type.Any({ ref: 'InvalidS3ObjectException' })

export type InvalidS3ObjectException = Static<typeof InvalidS3ObjectExceptionSchema>

export const ImageTooLargeExceptionSchema = Type.Any({ ref: 'ImageTooLargeException' })

export type ImageTooLargeException = Static<typeof ImageTooLargeExceptionSchema>

export const InvalidImageFormatExceptionSchema = Type.Any({ ref: 'InvalidImageFormatException' })

export type InvalidImageFormatException = Static<typeof InvalidImageFormatExceptionSchema>

export const ProjectVersionArnSchema = Type.String({
  ref: 'ProjectVersionArn',
  pattern:
    '(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/version\\/[a-zA-Z0-9_.\\-]{1,255}\\/[0-9]+$)',
  minLength: 20,
  maxLength: 2048,
})

export type ProjectVersionArn = Static<typeof ProjectVersionArnSchema>

export const CopyProjectVersionResponseSchema = Type.Object(
  {
    ProjectVersionArn: Type.Optional(
      Type.Intersect([
        ProjectVersionArnSchema,
        Type.Any({
          description: 'The ARN of the copied model version in the destination project. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CopyProjectVersionResponse',
    examples: [
      {
        ProjectVersionArn:
          'arn:aws:rekognition:us-east-1:555555555555:project/DestinationProject/version/DestinationVersionName_cross_account/16567050987651',
      },
    ],
  },
)

export type CopyProjectVersionResponse = Static<typeof CopyProjectVersionResponseSchema>

export const ProjectArnSchema = Type.String({
  ref: 'ProjectArn',
  pattern:
    '(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/[0-9]+$)',
  minLength: 20,
  maxLength: 2048,
})

export type ProjectArn = Static<typeof ProjectArnSchema>

export const VersionNameSchema = Type.String({
  ref: 'VersionName',
  pattern: '[a-zA-Z0-9_.\\-]+',
  minLength: 1,
  maxLength: 255,
})

export type VersionName = Static<typeof VersionNameSchema>

export const S3KeyPrefixSchema = Type.String({ ref: 'S3KeyPrefix', maxLength: 1024 })

export type S3KeyPrefix = Static<typeof S3KeyPrefixSchema>

export const OutputConfigSchema = Type.Object(
  {
    S3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: 'The S3 bucket where training output is placed.' }),
      ]),
    ),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({ description: 'The prefix applied to the training output files. ' }),
      ]),
    ),
  },
  {
    ref: 'OutputConfig',
    description: 'The S3 bucket and folder location where training output is placed.',
  },
)

export type OutputConfig = Static<typeof OutputConfigSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 0,
  maxProperties: 200,
})

export type TagMap = Static<typeof TagMapSchema>

export const KmsKeyIdSchema = Type.String({
  ref: 'KmsKeyId',
  pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
  minLength: 1,
  maxLength: 2048,
})

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const CopyProjectVersionRequestSchema = Type.Object(
  {
    SourceProjectArn: Type.Intersect([
      ProjectArnSchema,
      Type.Any({ description: 'The ARN of the source project in the trusting AWS account.' }),
    ]),
    SourceProjectVersionArn: Type.Intersect([
      ProjectVersionArnSchema,
      Type.Any({
        description:
          'The ARN of the model version in the source project that you want to copy to a destination project.',
      }),
    ]),
    DestinationProjectArn: Type.Intersect([
      ProjectArnSchema,
      Type.Any({
        description:
          'The ARN of the project in the trusted AWS account that you want to copy the model version to. ',
      }),
    ]),
    VersionName: Type.Intersect([
      VersionNameSchema,
      Type.Any({
        description:
          "A name for the version of the model that's copied to the destination project.",
      }),
    ]),
    OutputConfig: Type.Intersect([
      OutputConfigSchema,
      Type.Any({
        description:
          'The S3 bucket and folder location where the training output for the source model version is placed.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The key-value tags to assign to the model version. ' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            "<p>The identifier for your AWS Key Management Service key (AWS KMS key). You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt training results and manifest files written to the output Amazon S3 bucket (<code>OutputConfig</code>).</p> <p>If you choose to use your own KMS key, you need the following permissions on the KMS key.</p> <ul> <li> <p>kms:CreateGrant</p> </li> <li> <p>kms:DescribeKey</p> </li> <li> <p>kms:GenerateDataKey</p> </li> <li> <p>kms:Decrypt</p> </li> </ul> <p>If you don't specify a value for <code>KmsKeyId</code>, images copied into the service are encrypted using a key that AWS owns and manages.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CopyProjectVersionRequest' },
)

export type CopyProjectVersionRequest = Static<typeof CopyProjectVersionRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const UIntegerSchema = Type.Integer({ ref: 'UInteger', minimum: 0 })

export type UInteger = Static<typeof UIntegerSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const CreateCollectionResponseSchema = Type.Object(
  {
    StatusCode: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: 'HTTP status code indicating the result of the operation.' }),
      ]),
    ),
    CollectionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the collection. You can use this to manage permissions on your resources. ',
        }),
      ]),
    ),
    FaceModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version number of the face detection model associated with the collection you are creating.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateCollectionResponse',
    examples: [
      {
        CollectionArn: 'aws:rekognition:us-west-2:123456789012:collection/myphotos',
        StatusCode: 200,
      },
    ],
  },
)

export type CreateCollectionResponse = Static<typeof CreateCollectionResponseSchema>

export const CreateCollectionRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'ID for the collection that you are creating.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            ' A set of tags (key-value pairs) that you want to attach to the collection. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateCollectionRequest' },
)

export type CreateCollectionRequest = Static<typeof CreateCollectionRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const DatasetArnSchema = Type.String({
  ref: 'DatasetArn',
  pattern:
    '(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:project\\/[a-zA-Z0-9_.\\-]{1,255}\\/dataset\\/(train|test)\\/[0-9]+$)',
  minLength: 20,
  maxLength: 2048,
})

export type DatasetArn = Static<typeof DatasetArnSchema>

export const CreateDatasetResponseSchema = Type.Object(
  {
    DatasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({
          description: ' The ARN of the created Amazon Rekognition Custom Labels dataset. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDatasetResponse',
    examples: [
      {
        DatasetArn:
          'arn:aws:rekognition:us-east-1:111122223333:project/my-project/dataset/train/1690476084535',
      },
    ],
  },
)

export type CreateDatasetResponse = Static<typeof CreateDatasetResponseSchema>

export const GroundTruthManifestSchema = Type.Object(
  { S3Object: Type.Optional(S3ObjectSchema) },
  {
    ref: 'GroundTruthManifest',
    description:
      'The S3 bucket that contains an Amazon Sagemaker Ground Truth format manifest file. ',
  },
)

export type GroundTruthManifest = Static<typeof GroundTruthManifestSchema>

export const DatasetSourceSchema = Type.Object(
  {
    GroundTruthManifest: Type.Optional(GroundTruthManifestSchema),
    DatasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({
          description:
            ' The ARN of an Amazon Rekognition Custom Labels dataset that you want to copy. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetSource',
    description:
      "<p> The source that Amazon Rekognition Custom Labels uses to create a dataset. To use an Amazon Sagemaker format manifest file, specify the S3 bucket location in the <code>GroundTruthManifest</code> field. The S3 bucket must be in your AWS account. To create a copy of an existing dataset, specify the Amazon Resource Name (ARN) of an existing dataset in <code>DatasetArn</code>.</p> <p>You need to specify a value for <code>DatasetArn</code> or <code>GroundTruthManifest</code>, but not both. if you supply both values, or if you don't specify any values, an InvalidParameterException exception occurs. </p> <p>For more information, see <a>CreateDataset</a>.</p>",
  },
)

export type DatasetSource = Static<typeof DatasetSourceSchema>

export const DatasetTypeSchema = Type.Union([Type.Literal('TRAIN'), Type.Literal('TEST')], {
  ref: 'DatasetType',
})

export type DatasetType = Static<typeof DatasetTypeSchema>

export const CreateDatasetRequestSchema = Type.Object(
  {
    DatasetSource: Type.Optional(
      Type.Intersect([
        DatasetSourceSchema,
        Type.Any({
          description:
            " The source files for the dataset. You can specify the ARN of an existing dataset or specify the Amazon S3 bucket location of an Amazon Sagemaker format manifest file. If you don't specify <code>datasetSource</code>, an empty dataset is created. To add labeled images to the dataset, You can use the console or call <a>UpdateDatasetEntries</a>. ",
        }),
      ]),
    ),
    DatasetType: Type.Intersect([
      DatasetTypeSchema,
      Type.Any({
        description:
          ' The type of the dataset. Specify <code>TRAIN</code> to create a training dataset. Specify <code>TEST</code> to create a test dataset. ',
      }),
    ]),
    ProjectArn: Type.Intersect([
      ProjectArnSchema,
      Type.Any({
        description:
          ' The ARN of the Amazon Rekognition Custom Labels project to which you want to asssign the dataset. ',
      }),
    ]),
  },
  { ref: 'CreateDatasetRequest' },
)

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const LivenessSessionIdSchema = Type.String({
  ref: 'LivenessSessionId',
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
  minLength: 36,
  maxLength: 36,
})

export type LivenessSessionId = Static<typeof LivenessSessionIdSchema>

export const CreateFaceLivenessSessionResponseSchema = Type.Object(
  {
    SessionId: Type.Intersect([
      LivenessSessionIdSchema,
      Type.Any({ description: 'A unique 128-bit UUID identifying a Face Liveness session.' }),
    ]),
  },
  { ref: 'CreateFaceLivenessSessionResponse' },
)

export type CreateFaceLivenessSessionResponse = Static<
  typeof CreateFaceLivenessSessionResponseSchema
>

export const LivenessS3KeyPrefixSchema = Type.String({
  ref: 'LivenessS3KeyPrefix',
  pattern: '\\S*',
  maxLength: 950,
})

export type LivenessS3KeyPrefix = Static<typeof LivenessS3KeyPrefixSchema>

export const LivenessOutputConfigSchema = Type.Object(
  {
    S3Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({
        description:
          'The path to an AWS Amazon S3 bucket used to store Face Liveness session results.',
      }),
    ]),
    S3KeyPrefix: Type.Optional(
      Type.Intersect([
        LivenessS3KeyPrefixSchema,
        Type.Any({
          description:
            'The prefix prepended to the output files for the Face Liveness session results.',
        }),
      ]),
    ),
  },
  {
    ref: 'LivenessOutputConfig',
    description:
      "Contains settings that specify the location of an Amazon S3 bucket used to store the output of a Face Liveness session. Note that the S3 bucket must be located in the caller's AWS account and in the same region as the Face Liveness end-point. Additionally, the Amazon S3 object keys are auto-generated by the Face Liveness system. ",
  },
)

export type LivenessOutputConfig = Static<typeof LivenessOutputConfigSchema>

export const AuditImagesLimitSchema = Type.Integer({
  ref: 'AuditImagesLimit',
  minimum: 0,
  maximum: 4,
})

export type AuditImagesLimit = Static<typeof AuditImagesLimitSchema>

export const CreateFaceLivenessSessionRequestSettingsSchema = Type.Object(
  {
    OutputConfig: Type.Optional(
      Type.Intersect([
        LivenessOutputConfigSchema,
        Type.Any({
          description:
            "Can specify the location of an Amazon S3 bucket, where reference and audit images will be stored. Note that the Amazon S3 bucket must be located in the caller's AWS account and in the same region as the Face Liveness end-point. Additionally, the Amazon S3 object keys are auto-generated by the Face Liveness system. Requires that the caller has the <code>s3:PutObject</code> permission on the Amazon S3 bucket.",
        }),
      ]),
    ),
    AuditImagesLimit: Type.Optional(
      Type.Intersect([
        AuditImagesLimitSchema,
        Type.Any({
          description:
            'Number of audit images to be returned back. Takes an integer between 0-4. Any integer less than 0 will return 0, any integer above 4 will return 4 images in the response. By default, it is set to 0. The limit is best effort and is based on the actual duration of the selfie-video.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateFaceLivenessSessionRequestSettings',
    description:
      'A session settings object. It contains settings for the operation to be performed. It accepts arguments for OutputConfig and AuditImagesLimit.',
  },
)

export type CreateFaceLivenessSessionRequestSettings = Static<
  typeof CreateFaceLivenessSessionRequestSettingsSchema
>

export const CreateFaceLivenessSessionRequestSchema = Type.Object(
  {
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            ' The identifier for your AWS Key Management Service key (AWS KMS key). Used to encrypt audit images and reference images.',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        CreateFaceLivenessSessionRequestSettingsSchema,
        Type.Any({
          description:
            'A session settings object. It contains settings for the operation to be performed. For Face Liveness, it accepts <code>OutputConfig</code> and <code>AuditImagesLimit</code>.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token is used to recognize the Face Liveness request. If the same token is used with multiple <code>CreateFaceLivenessSession</code> requests, the same session is returned. This token is employed to avoid unintentionally creating the same session multiple times.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFaceLivenessSessionRequest' },
)

export type CreateFaceLivenessSessionRequest = Static<typeof CreateFaceLivenessSessionRequestSchema>

export const CreateProjectResponseSchema = Type.Object(
  {
    ProjectArn: Type.Optional(
      Type.Intersect([
        ProjectArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the new project. You can use the ARN to configure IAM access to the project. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateProjectResponse',
    examples: [
      { ProjectArn: 'arn:aws:rekognition:us-east-1:111122223333:project/my-project/1690405809285' },
    ],
  },
)

export type CreateProjectResponse = Static<typeof CreateProjectResponseSchema>

export const ProjectNameSchema = Type.String({
  ref: 'ProjectName',
  pattern: '[a-zA-Z0-9_.\\-]+',
  minLength: 1,
  maxLength: 255,
})

export type ProjectName = Static<typeof ProjectNameSchema>

export const CreateProjectRequestSchema = Type.Object(
  {
    ProjectName: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project to create.' }),
    ]),
  },
  { ref: 'CreateProjectRequest' },
)

export type CreateProjectRequest = Static<typeof CreateProjectRequestSchema>

export const CreateProjectVersionResponseSchema = Type.Object(
  {
    ProjectVersionArn: Type.Optional(
      Type.Intersect([
        ProjectVersionArnSchema,
        Type.Any({
          description:
            'The ARN of the model version that was created. Use <code>DescribeProjectVersion</code> to get the current status of the training operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateProjectVersionResponse',
    examples: [
      {
        ProjectVersionArn:
          'arn:aws:rekognition:us-east-1:111122223333:project/my-project/version/1/1690556751958',
      },
    ],
  },
)

export type CreateProjectVersionResponse = Static<typeof CreateProjectVersionResponseSchema>

export const AssetSchema = Type.Object(
  { GroundTruthManifest: Type.Optional(GroundTruthManifestSchema) },
  {
    ref: 'Asset',
    description:
      'Assets are the images that you use to train and evaluate a model version. Assets can also contain validation information that you use to debug a failed model training. ',
  },
)

export type Asset = Static<typeof AssetSchema>

export const AssetsSchema = Type.Array(AssetSchema, { ref: 'Assets' })

export type Assets = Static<typeof AssetsSchema>

export const TrainingDataSchema = Type.Object(
  {
    Assets: Type.Optional(
      Type.Intersect([
        AssetsSchema,
        Type.Any({
          description:
            'A Sagemaker GroundTruth manifest file that contains the training images (assets).',
        }),
      ]),
    ),
  },
  { ref: 'TrainingData', description: 'The dataset used for training.' },
)

export type TrainingData = Static<typeof TrainingDataSchema>

export const TestingDataSchema = Type.Object(
  {
    Assets: Type.Optional(
      Type.Intersect([AssetsSchema, Type.Any({ description: 'The assets used for testing.' })]),
    ),
    AutoCreate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If specified, Amazon Rekognition Custom Labels temporarily splits the training dataset (80%) to create a test dataset (20%) for the training job. After training completes, the test dataset is not stored and the training dataset reverts to its previous size.',
        }),
      ]),
    ),
  },
  {
    ref: 'TestingData',
    description:
      'The dataset used for testing. Optionally, if <code>AutoCreate</code> is set, Amazon Rekognition Custom Labels uses the training dataset to create a test dataset with a temporary split of the training dataset. ',
  },
)

export type TestingData = Static<typeof TestingDataSchema>

export const CreateProjectVersionRequestSchema = Type.Object(
  {
    ProjectArn: Type.Intersect([
      ProjectArnSchema,
      Type.Any({
        description:
          'The ARN of the Amazon Rekognition Custom Labels project that manages the model that you want to train.',
      }),
    ]),
    VersionName: Type.Intersect([
      VersionNameSchema,
      Type.Any({ description: 'A name for the version of the model. This value must be unique.' }),
    ]),
    OutputConfig: Type.Intersect([
      OutputConfigSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket location to store the results of training. The S3 bucket can be in any AWS account as long as the caller has <code>s3:PutObject</code> permissions on the S3 bucket.',
      }),
    ]),
    TrainingData: Type.Optional(
      Type.Intersect([
        TrainingDataSchema,
        Type.Any({
          description:
            'Specifies an external manifest that the services uses to train the model. If you specify <code>TrainingData</code> you must also specify <code>TestingData</code>. The project must not have any associated datasets. ',
        }),
      ]),
    ),
    TestingData: Type.Optional(
      Type.Intersect([
        TestingDataSchema,
        Type.Any({
          description:
            'Specifies an external manifest that the service uses to test the model. If you specify <code>TestingData</code> you must also specify <code>TrainingData</code>. The project must not have any associated datasets.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: ' A set of tags (key-value pairs) that you want to attach to the model. ',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            "<p>The identifier for your AWS Key Management Service key (AWS KMS key). You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. The key is also used to encrypt training results and manifest files written to the output Amazon S3 bucket (<code>OutputConfig</code>).</p> <p>If you choose to use your own KMS key, you need the following permissions on the KMS key.</p> <ul> <li> <p>kms:CreateGrant</p> </li> <li> <p>kms:DescribeKey</p> </li> <li> <p>kms:GenerateDataKey</p> </li> <li> <p>kms:Decrypt</p> </li> </ul> <p>If you don't specify a value for <code>KmsKeyId</code>, images copied into the service are encrypted using a key that AWS owns and manages.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateProjectVersionRequest' },
)

export type CreateProjectVersionRequest = Static<typeof CreateProjectVersionRequestSchema>

export const StreamProcessorArnSchema = Type.String({
  ref: 'StreamProcessorArn',
  pattern: '(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:streamprocessor\\/.+$)',
})

export type StreamProcessorArn = Static<typeof StreamProcessorArnSchema>

export const CreateStreamProcessorResponseSchema = Type.Object(
  {
    StreamProcessorArn: Type.Optional(
      Type.Intersect([
        StreamProcessorArnSchema,
        Type.Any({ description: 'Amazon Resource Number for the newly created stream processor.' }),
      ]),
    ),
  },
  { ref: 'CreateStreamProcessorResponse' },
)

export type CreateStreamProcessorResponse = Static<typeof CreateStreamProcessorResponseSchema>

export const KinesisVideoArnSchema = Type.String({
  ref: 'KinesisVideoArn',
  pattern: '(^arn:([a-z\\d-]+):kinesisvideo:([a-z\\d-]+):\\d{12}:.+$)',
})

export type KinesisVideoArn = Static<typeof KinesisVideoArnSchema>

export const KinesisVideoStreamSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        KinesisVideoArnSchema,
        Type.Any({
          description: 'ARN of the Kinesis video stream stream that streams the source video.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisVideoStream',
    description:
      'Kinesis video stream stream that provides the source streaming video for a Amazon Rekognition Video stream processor. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
  },
)

export type KinesisVideoStream = Static<typeof KinesisVideoStreamSchema>

export const StreamProcessorInputSchema = Type.Object(
  {
    KinesisVideoStream: Type.Optional(
      Type.Intersect([
        KinesisVideoStreamSchema,
        Type.Any({
          description: 'The Kinesis video stream input stream for the source streaming video.',
        }),
      ]),
    ),
  },
  { ref: 'StreamProcessorInput', description: 'Information about the source streaming video. ' },
)

export type StreamProcessorInput = Static<typeof StreamProcessorInputSchema>

export const KinesisDataArnSchema = Type.String({
  ref: 'KinesisDataArn',
  pattern: '(^arn:([a-z\\d-]+):kinesis:([a-z\\d-]+):\\d{12}:.+$)',
})

export type KinesisDataArn = Static<typeof KinesisDataArnSchema>

export const KinesisDataStreamSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        KinesisDataArnSchema,
        Type.Any({ description: 'ARN of the output Amazon Kinesis Data Streams stream.' }),
      ]),
    ),
  },
  {
    ref: 'KinesisDataStream',
    description:
      'The Kinesis data stream Amazon Rekognition to which the analysis results of a Amazon Rekognition stream processor are streamed. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
  },
)

export type KinesisDataStream = Static<typeof KinesisDataStreamSchema>

export const S3DestinationSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({
          description:
            ' The name of the Amazon S3 bucket you want to associate with the streaming video project. You must be the owner of the Amazon S3 bucket. ',
        }),
      ]),
    ),
    KeyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            ' The prefix value of the location within the bucket that you want the information to be published to. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Using prefixes</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Destination',
    description:
      ' The Amazon S3 bucket location to which Amazon Rekognition publishes the detailed inference results of a video analysis operation. These results include the name of the stream processor resource, the session ID of the stream processing session, and labeled timestamps and bounding boxes for detected labels. ',
  },
)

export type S3Destination = Static<typeof S3DestinationSchema>

export const StreamProcessorOutputSchema = Type.Object(
  {
    KinesisDataStream: Type.Optional(
      Type.Intersect([
        KinesisDataStreamSchema,
        Type.Any({
          description:
            'The Amazon Kinesis Data Streams stream to which the Amazon Rekognition stream processor streams the analysis results.',
        }),
      ]),
    ),
    S3Destination: Type.Optional(
      Type.Intersect([
        S3DestinationSchema,
        Type.Any({
          description:
            ' The Amazon S3 bucket location to which Amazon Rekognition publishes the detailed inference results of a video analysis operation. ',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamProcessorOutput',
    description:
      'Information about the Amazon Kinesis Data Streams stream to which a Amazon Rekognition Video stream processor streams the results of a video analysis. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
  },
)

export type StreamProcessorOutput = Static<typeof StreamProcessorOutputSchema>

export const StreamProcessorNameSchema = Type.String({
  ref: 'StreamProcessorName',
  pattern: '[a-zA-Z0-9_.\\-]+',
  minLength: 1,
  maxLength: 128,
})

export type StreamProcessorName = Static<typeof StreamProcessorNameSchema>

export const FaceSearchSettingsSchema = Type.Object(
  {
    CollectionId: Type.Optional(
      Type.Intersect([
        CollectionIdSchema,
        Type.Any({
          description: 'The ID of a collection that contains faces that you want to search for.',
        }),
      ]),
    ),
    FaceMatchThreshold: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'Minimum face match confidence score that must be met to return a result for a recognized face. The default is 80. 0 is the lowest confidence. 100 is the highest confidence. Values between 0 and 100 are accepted, and values lower than 80 are set to 80.',
        }),
      ]),
    ),
  },
  {
    ref: 'FaceSearchSettings',
    description:
      'Input face recognition parameters for an Amazon Rekognition stream processor. Includes the collection to use for face recognition and the face attributes to detect. Defining the settings is required in the request parameter for <a>CreateStreamProcessor</a>.',
  },
)

export type FaceSearchSettings = Static<typeof FaceSearchSettingsSchema>

export const ConnectedHomeLabelSchema = Type.String({ ref: 'ConnectedHomeLabel' })

export type ConnectedHomeLabel = Static<typeof ConnectedHomeLabelSchema>

export const ConnectedHomeLabelsSchema = Type.Array(ConnectedHomeLabelSchema, {
  ref: 'ConnectedHomeLabels',
  minItems: 1,
  maxItems: 128,
})

export type ConnectedHomeLabels = Static<typeof ConnectedHomeLabelsSchema>

export const ConnectedHomeSettingsSchema = Type.Object(
  {
    Labels: Type.Intersect([
      ConnectedHomeLabelsSchema,
      Type.Any({
        description:
          ' Specifies what you want to detect in the video, such as people, packages, or pets. The current valid labels you can include in this list are: "PERSON", "PET", "PACKAGE", and "ALL". ',
      }),
    ]),
    MinConfidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description: ' The minimum confidence required to label an object in the video. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectedHomeSettings',
    description:
      ' Label detection settings to use on a streaming video. Defining the settings is required in the request parameter for <a>CreateStreamProcessor</a>. Including this setting in the <code>CreateStreamProcessor</code> request enables you to use the stream processor for label detection. You can then select what you want the stream processor to detect, such as people or pets. When the stream processor has started, one notification is sent for each object class specified. For example, if packages and pets are selected, one SNS notification is published the first time a package is detected and one SNS notification is published the first time a pet is detected, as well as an end-of-session summary. ',
  },
)

export type ConnectedHomeSettings = Static<typeof ConnectedHomeSettingsSchema>

export const StreamProcessorSettingsSchema = Type.Object(
  {
    FaceSearch: Type.Optional(
      Type.Intersect([
        FaceSearchSettingsSchema,
        Type.Any({ description: 'Face search settings to use on a streaming video. ' }),
      ]),
    ),
    ConnectedHome: Type.Optional(ConnectedHomeSettingsSchema),
  },
  {
    ref: 'StreamProcessorSettings',
    description:
      'Input parameters used in a streaming video analyzed by a Amazon Rekognition stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels. ',
  },
)

export type StreamProcessorSettings = Static<typeof StreamProcessorSettingsSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:aws:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
})

export type RoleArn = Static<typeof RoleArnSchema>

export const SNSTopicArnSchema = Type.String({
  ref: 'SNSTopicArn',
  pattern: '(^arn:aws:sns:.*:\\w{12}:.+$)',
})

export type SNSTopicArn = Static<typeof SNSTopicArnSchema>

export const StreamProcessorNotificationChannelSchema = Type.Object(
  {
    SNSTopicArn: Type.Intersect([
      SNSTopicArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Number (ARN) of the Amazon Amazon Simple Notification Service topic to which Amazon Rekognition posts the completion status. ',
      }),
    ]),
  },
  {
    ref: 'StreamProcessorNotificationChannel',
    description:
      '<p>The Amazon Simple Notification Service topic to which Amazon Rekognition publishes the object detection results and completion status of a video analysis operation.</p> <p>Amazon Rekognition publishes a notification the first time an object of interest or a person is detected in the video stream. For example, if Amazon Rekognition detects a person at second 2, a pet at second 4, and a person again at second 5, Amazon Rekognition sends 2 object class detected notifications, one for a person at second 2 and one for a pet at second 4.</p> <p>Amazon Rekognition also publishes an an end-of-session notification with a summary when the stream processing session is complete.</p>',
  },
)

export type StreamProcessorNotificationChannel = Static<
  typeof StreamProcessorNotificationChannelSchema
>

export const PointSchema = Type.Object(
  {
    X: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description: 'The value of the X coordinate for a point on a <code>Polygon</code>.',
        }),
      ]),
    ),
    Y: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description: 'The value of the Y coordinate for a point on a <code>Polygon</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Point',
    description:
      '<p>The X and Y coordinates of a point on an image or video frame. The X and Y values are ratios of the overall image size or video resolution. For example, if an input image is 700x200 and the values are X=0.5 and Y=0.25, then the point is at the (350,50) pixel coordinate on the image.</p> <p>An array of <code>Point</code> objects makes up a <code>Polygon</code>. A <code>Polygon</code> is returned by <a>DetectText</a> and by <a>DetectCustomLabels</a> <code>Polygon</code> represents a fine-grained polygon around a detected item. For more information, see Geometry in the Amazon Rekognition Developer Guide. </p>',
  },
)

export type Point = Static<typeof PointSchema>

export const PolygonSchema = Type.Array(PointSchema, { ref: 'Polygon' })

export type Polygon = Static<typeof PolygonSchema>

export const RegionOfInterestSchema = Type.Object(
  {
    BoundingBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({ description: 'The box representing a region of interest on screen.' }),
      ]),
    ),
    Polygon: Type.Optional(
      Type.Intersect([
        PolygonSchema,
        Type.Any({
          description:
            ' Specifies a shape made up of up to 10 <code>Point</code> objects to define a region of interest. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RegionOfInterest',
    description:
      '<p>Specifies a location within the frame that Rekognition checks for objects of interest such as text, labels, or faces. It uses a <code>BoundingBox</code> or <code>Polygon</code> to set a region of the screen.</p> <p>A word, face, or label is included in the region if it is more than half in that region. If there is more than one region, the word, face, or label is compared with all regions of the screen. Any object of interest that is more than half in a region is kept in the results.</p>',
  },
)

export type RegionOfInterest = Static<typeof RegionOfInterestSchema>

export const RegionsOfInterestSchema = Type.Array(RegionOfInterestSchema, {
  ref: 'RegionsOfInterest',
  minItems: 0,
  maxItems: 10,
})

export type RegionsOfInterest = Static<typeof RegionsOfInterestSchema>

export const StreamProcessorDataSharingPreferenceSchema = Type.Object(
  {
    OptIn: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          ' If this option is set to true, you choose to share data with Rekognition to improve model performance. ',
      }),
    ]),
  },
  {
    ref: 'StreamProcessorDataSharingPreference',
    description:
      ' Allows you to opt in or opt out to share data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
  },
)

export type StreamProcessorDataSharingPreference = Static<
  typeof StreamProcessorDataSharingPreferenceSchema
>

export const CreateStreamProcessorRequestSchema = Type.Object(
  {
    Input: Type.Intersect([
      StreamProcessorInputSchema,
      Type.Any({
        description:
          'Kinesis video stream stream that provides the source streaming video. If you are using the AWS CLI, the parameter name is <code>StreamProcessorInput</code>. This is required for both face search and label detection stream processors.',
      }),
    ]),
    Output: Type.Intersect([
      StreamProcessorOutputSchema,
      Type.Any({
        description:
          'Kinesis data stream stream or Amazon S3 bucket location to which Amazon Rekognition Video puts the analysis results. If you are using the AWS CLI, the parameter name is <code>StreamProcessorOutput</code>. This must be a <a>S3Destination</a> of an Amazon S3 bucket that you own for a label detection stream processor or a Kinesis data stream ARN for a face search stream processor.',
      }),
    ]),
    Name: Type.Intersect([
      StreamProcessorNameSchema,
      Type.Any({
        description:
          'An identifier you assign to the stream processor. You can use <code>Name</code> to manage the stream processor. For example, you can get the current status of the stream processor by calling <a>DescribeStreamProcessor</a>. <code>Name</code> is idempotent. This is required for both face search and label detection stream processors. ',
      }),
    ]),
    Settings: Type.Intersect([
      StreamProcessorSettingsSchema,
      Type.Any({
        description:
          'Input parameters used in a streaming video analyzed by a stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels.',
      }),
    ]),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Number (ARN) of the IAM role that allows access to the stream processor. The IAM role provides Rekognition read permissions for a Kinesis stream. It also provides write permissions to an Amazon S3 bucket and Amazon Simple Notification Service topic for a label detection stream processor. This is required for both face search and label detection stream processors.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            ' A set of tags (key-value pairs) that you want to attach to the stream processor. ',
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(StreamProcessorNotificationChannelSchema),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p> The identifier for your AWS Key Management Service key (AWS KMS key). This is an optional parameter for label detection stream processors and should not be used to create a face search stream processor. You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt results and data published to your Amazon S3 bucket, which includes image frames and hero images. Your source images are unaffected. </p> <p> </p>',
        }),
      ]),
    ),
    RegionsOfInterest: Type.Optional(
      Type.Intersect([
        RegionsOfInterestSchema,
        Type.Any({
          description:
            ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. You can specify up to 10 regions of interest, and each region has either a polygon or a bounding box. This is an optional parameter for label detection stream processors and should not be used to create a face search stream processor. ',
        }),
      ]),
    ),
    DataSharingPreference: Type.Optional(
      Type.Intersect([
        StreamProcessorDataSharingPreferenceSchema,
        Type.Any({
          description:
            ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateStreamProcessorRequest' },
)

export type CreateStreamProcessorRequest = Static<typeof CreateStreamProcessorRequestSchema>

export const CreateUserResponseSchema = Type.Object({}, { ref: 'CreateUserResponse' })

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const CreateUserRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({
        description:
          'The ID of an existing collection to which the new UserID needs to be created.',
      }),
    ]),
    UserId: Type.Intersect([
      UserIdSchema,
      Type.Any({
        description:
          'ID for the UserID to be created. This ID needs to be unique within the collection.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the request to <code>CreateUser</code>. If you use the same token with multiple <code>CreateUser</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserRequest' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const DeleteCollectionResponseSchema = Type.Object(
  {
    StatusCode: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: 'HTTP status code that indicates the result of the operation.' }),
      ]),
    ),
  },
  { ref: 'DeleteCollectionResponse', examples: [{ StatusCode: 200 }] },
)

export type DeleteCollectionResponse = Static<typeof DeleteCollectionResponseSchema>

export const DeleteCollectionRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'ID of the collection to delete.' }),
    ]),
  },
  { ref: 'DeleteCollectionRequest' },
)

export type DeleteCollectionRequest = Static<typeof DeleteCollectionRequestSchema>

export const DeleteDatasetResponseSchema = Type.Object(
  {},
  { ref: 'DeleteDatasetResponse', examples: [{}] },
)

export type DeleteDatasetResponse = Static<typeof DeleteDatasetResponseSchema>

export const DeleteDatasetRequestSchema = Type.Object(
  {
    DatasetArn: Type.Intersect([
      DatasetArnSchema,
      Type.Any({
        description:
          ' The ARN of the Amazon Rekognition Custom Labels dataset that you want to delete. ',
      }),
    ]),
  },
  { ref: 'DeleteDatasetRequest' },
)

export type DeleteDatasetRequest = Static<typeof DeleteDatasetRequestSchema>

export const FaceIdListSchema = Type.Array(FaceIdSchema, {
  ref: 'FaceIdList',
  minItems: 1,
  maxItems: 4096,
})

export type FaceIdList = Static<typeof FaceIdListSchema>

export const UnsuccessfulFaceDeletionReasonSchema = Type.Union(
  [Type.Literal('ASSOCIATED_TO_AN_EXISTING_USER'), Type.Literal('FACE_NOT_FOUND')],
  { ref: 'UnsuccessfulFaceDeletionReason' },
)

export type UnsuccessfulFaceDeletionReason = Static<typeof UnsuccessfulFaceDeletionReasonSchema>

export const UnsuccessfulFaceDeletionReasonsSchema = Type.Array(
  UnsuccessfulFaceDeletionReasonSchema,
  { ref: 'UnsuccessfulFaceDeletionReasons' },
)

export type UnsuccessfulFaceDeletionReasons = Static<typeof UnsuccessfulFaceDeletionReasonsSchema>

export const UnsuccessfulFaceDeletionSchema = Type.Object(
  {
    FaceId: Type.Optional(
      Type.Intersect([
        FaceIdSchema,
        Type.Any({ description: ' A unique identifier assigned to the face.' }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: ' A provided ID for the UserID. Unique within the collection. ' }),
      ]),
    ),
    Reasons: Type.Optional(
      Type.Intersect([
        UnsuccessfulFaceDeletionReasonsSchema,
        Type.Any({ description: 'The reason why the deletion was unsuccessful. ' }),
      ]),
    ),
  },
  {
    ref: 'UnsuccessfulFaceDeletion',
    description:
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully deleted.',
  },
)

export type UnsuccessfulFaceDeletion = Static<typeof UnsuccessfulFaceDeletionSchema>

export const UnsuccessfulFaceDeletionsListSchema = Type.Array(UnsuccessfulFaceDeletionSchema, {
  ref: 'UnsuccessfulFaceDeletionsList',
  minItems: 0,
  maxItems: 4096,
})

export type UnsuccessfulFaceDeletionsList = Static<typeof UnsuccessfulFaceDeletionsListSchema>

export const DeleteFacesResponseSchema = Type.Object(
  {
    DeletedFaces: Type.Optional(
      Type.Intersect([
        FaceIdListSchema,
        Type.Any({ description: 'An array of strings (face IDs) of the faces that were deleted.' }),
      ]),
    ),
    UnsuccessfulFaceDeletions: Type.Optional(
      Type.Intersect([
        UnsuccessfulFaceDeletionsListSchema,
        Type.Any({ description: "An array of any faces that weren't deleted." }),
      ]),
    ),
  },
  {
    ref: 'DeleteFacesResponse',
    examples: [{ DeletedFaces: ['ff43d742-0c13-5d16-a3e8-03d3f58e980b'] }],
  },
)

export type DeleteFacesResponse = Static<typeof DeleteFacesResponseSchema>

export const DeleteFacesRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'Collection from which to remove the specific faces.' }),
    ]),
    FaceIds: Type.Intersect([
      FaceIdListSchema,
      Type.Any({ description: 'An array of face IDs to delete.' }),
    ]),
  },
  { ref: 'DeleteFacesRequest' },
)

export type DeleteFacesRequest = Static<typeof DeleteFacesRequestSchema>

export const ProjectStatusSchema = Type.Union(
  [Type.Literal('CREATING'), Type.Literal('CREATED'), Type.Literal('DELETING')],
  { ref: 'ProjectStatus' },
)

export type ProjectStatus = Static<typeof ProjectStatusSchema>

export const DeleteProjectResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ProjectStatusSchema,
        Type.Any({ description: 'The current status of the delete project operation.' }),
      ]),
    ),
  },
  { ref: 'DeleteProjectResponse', examples: [{ Status: 'DELETING' }] },
)

export type DeleteProjectResponse = Static<typeof DeleteProjectResponseSchema>

export const DeleteProjectRequestSchema = Type.Object(
  {
    ProjectArn: Type.Intersect([
      ProjectArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the project that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteProjectRequest' },
)

export type DeleteProjectRequest = Static<typeof DeleteProjectRequestSchema>

export const DeleteProjectPolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteProjectPolicyResponse', examples: [{}] },
)

export type DeleteProjectPolicyResponse = Static<typeof DeleteProjectPolicyResponseSchema>

export const ProjectPolicyNameSchema = Type.String({
  ref: 'ProjectPolicyName',
  pattern: '[a-zA-Z0-9_.\\-]+',
  minLength: 1,
  maxLength: 128,
})

export type ProjectPolicyName = Static<typeof ProjectPolicyNameSchema>

export const ProjectPolicyRevisionIdSchema = Type.String({
  ref: 'ProjectPolicyRevisionId',
  pattern: '[0-9A-Fa-f]+',
  maxLength: 64,
})

export type ProjectPolicyRevisionId = Static<typeof ProjectPolicyRevisionIdSchema>

export const DeleteProjectPolicyRequestSchema = Type.Object(
  {
    ProjectArn: Type.Intersect([
      ProjectArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the project that the project policy you want to delete is attached to.',
      }),
    ]),
    PolicyName: Type.Intersect([
      ProjectPolicyNameSchema,
      Type.Any({ description: 'The name of the policy that you want to delete.' }),
    ]),
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        ProjectPolicyRevisionIdSchema,
        Type.Any({ description: 'The ID of the project policy revision that you want to delete.' }),
      ]),
    ),
  },
  { ref: 'DeleteProjectPolicyRequest' },
)

export type DeleteProjectPolicyRequest = Static<typeof DeleteProjectPolicyRequestSchema>

export const InvalidPolicyRevisionIdExceptionSchema = Type.Any({
  ref: 'InvalidPolicyRevisionIdException',
})

export type InvalidPolicyRevisionIdException = Static<typeof InvalidPolicyRevisionIdExceptionSchema>

export const ProjectVersionStatusSchema = Type.Union(
  [
    Type.Literal('TRAINING_IN_PROGRESS'),
    Type.Literal('TRAINING_COMPLETED'),
    Type.Literal('TRAINING_FAILED'),
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('FAILED'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('DELETING'),
    Type.Literal('COPYING_IN_PROGRESS'),
    Type.Literal('COPYING_COMPLETED'),
    Type.Literal('COPYING_FAILED'),
  ],
  { ref: 'ProjectVersionStatus' },
)

export type ProjectVersionStatus = Static<typeof ProjectVersionStatusSchema>

export const DeleteProjectVersionResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ProjectVersionStatusSchema,
        Type.Any({ description: 'The status of the deletion operation.' }),
      ]),
    ),
  },
  { ref: 'DeleteProjectVersionResponse', examples: [{ Status: 'DELETING' }] },
)

export type DeleteProjectVersionResponse = Static<typeof DeleteProjectVersionResponseSchema>

export const DeleteProjectVersionRequestSchema = Type.Object(
  {
    ProjectVersionArn: Type.Intersect([
      ProjectVersionArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the model version that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteProjectVersionRequest' },
)

export type DeleteProjectVersionRequest = Static<typeof DeleteProjectVersionRequestSchema>

export const DeleteStreamProcessorResponseSchema = Type.Object(
  {},
  { ref: 'DeleteStreamProcessorResponse' },
)

export type DeleteStreamProcessorResponse = Static<typeof DeleteStreamProcessorResponseSchema>

export const DeleteStreamProcessorRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StreamProcessorNameSchema,
      Type.Any({ description: 'The name of the stream processor you want to delete.' }),
    ]),
  },
  { ref: 'DeleteStreamProcessorRequest' },
)

export type DeleteStreamProcessorRequest = Static<typeof DeleteStreamProcessorRequestSchema>

export const DeleteUserResponseSchema = Type.Object({}, { ref: 'DeleteUserResponse' })

export type DeleteUserResponse = Static<typeof DeleteUserResponseSchema>

export const DeleteUserRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({
        description: 'The ID of an existing collection from which the UserID needs to be deleted. ',
      }),
    ]),
    UserId: Type.Intersect([
      UserIdSchema,
      Type.Any({ description: 'ID for the UserID to be deleted. ' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the request to <code>DeleteUser</code>. If you use the same token with multiple <code>DeleteUser </code>requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteUserRequest' },
)

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const ULongSchema = Type.Integer({ ref: 'ULong', minimum: 0 })

export type ULong = Static<typeof ULongSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const DescribeCollectionResponseSchema = Type.Object(
  {
    FaceCount: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            'The number of faces that are indexed into the collection. To index faces into a collection, use <a>IndexFaces</a>.',
        }),
      ]),
    ),
    FaceModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The version of the face model that's used by the collection for face detection.</p> <p>For more information, see Model versioning in the Amazon Rekognition Developer Guide.</p>",
        }),
      ]),
    ),
    CollectionARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the collection.' }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The number of milliseconds since the Unix epoch time until the creation of the collection. The Unix epoch time is 00:00:00 Coordinated Universal Time (UTC), Thursday, 1 January 1970.',
        }),
      ]),
    ),
    UserCount: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({ description: 'The number of UserIDs assigned to the specified colleciton.' }),
      ]),
    ),
  },
  { ref: 'DescribeCollectionResponse' },
)

export type DescribeCollectionResponse = Static<typeof DescribeCollectionResponseSchema>

export const DescribeCollectionRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'The ID of the collection to describe.' }),
    ]),
  },
  { ref: 'DescribeCollectionRequest' },
)

export type DescribeCollectionRequest = Static<typeof DescribeCollectionRequestSchema>

export const DatasetStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_COMPLETE'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_COMPLETE'),
    Type.Literal('UPDATE_FAILED'),
    Type.Literal('DELETE_IN_PROGRESS'),
  ],
  { ref: 'DatasetStatus' },
)

export type DatasetStatus = Static<typeof DatasetStatusSchema>

export const StatusMessageSchema = Type.String({ ref: 'StatusMessage' })

export type StatusMessage = Static<typeof StatusMessageSchema>

export const DatasetStatusMessageCodeSchema = Type.Union(
  [Type.Literal('SUCCESS'), Type.Literal('SERVICE_ERROR'), Type.Literal('CLIENT_ERROR')],
  { ref: 'DatasetStatusMessageCode' },
)

export type DatasetStatusMessageCode = Static<typeof DatasetStatusMessageCodeSchema>

export const DatasetStatsSchema = Type.Object(
  {
    LabeledEntries: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: ' The total number of images in the dataset that have labels. ' }),
      ]),
    ),
    TotalEntries: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: ' The total number of images in the dataset. ' }),
      ]),
    ),
    TotalLabels: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: ' The total number of labels declared in the dataset. ' }),
      ]),
    ),
    ErrorEntries: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: ' The total number of entries that contain at least one error. ' }),
      ]),
    ),
  },
  {
    ref: 'DatasetStats',
    description:
      ' Provides statistics about a dataset. For more information, see <a>DescribeDataset</a>. ',
  },
)

export type DatasetStats = Static<typeof DatasetStatsSchema>

export const DatasetDescriptionSchema = Type.Object(
  {
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: ' The Unix timestamp for the time and date that the dataset was created. ',
        }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            ' The Unix timestamp for the date and time that the dataset was last updated. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({ description: ' The status of the dataset. ' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: ' The status message for the dataset. ' }),
      ]),
    ),
    StatusMessageCode: Type.Optional(
      Type.Intersect([
        DatasetStatusMessageCodeSchema,
        Type.Any({
          description:
            ' The status message code for the dataset operation. If a service error occurs, try the API call again later. If a client error occurs, check the input parameters to the dataset API call that failed. ',
        }),
      ]),
    ),
    DatasetStats: Type.Optional(
      Type.Intersect([
        DatasetStatsSchema,
        Type.Any({ description: ' The status message code for the dataset. ' }),
      ]),
    ),
  },
  {
    ref: 'DatasetDescription',
    description:
      '<p> A description for a dataset. For more information, see <a>DescribeDataset</a>.</p> <p>The status fields <code>Status</code>, <code>StatusMessage</code>, and <code>StatusMessageCode</code> reflect the last operation on the dataset. </p>',
  },
)

export type DatasetDescription = Static<typeof DatasetDescriptionSchema>

export const DescribeDatasetResponseSchema = Type.Object(
  {
    DatasetDescription: Type.Optional(
      Type.Intersect([
        DatasetDescriptionSchema,
        Type.Any({ description: ' The description for the dataset. ' }),
      ]),
    ),
  },
  {
    ref: 'DescribeDatasetResponse',
    examples: [
      {
        DatasetDescription: {
          CreationTimestamp: '2023-07-27T09:41:24.738000-07:00',
          DatasetStats: { ErrorEntries: 0, LabeledEntries: 15, TotalEntries: 15, TotalLabels: 9 },
          LastUpdatedTimestamp: '2023-07-28T09:46:45.406000-07:00',
          Status: 'UPDATE_FAILED',
          StatusMessage: 'The manifest file contains images from multiple S3 buckets.',
          StatusMessageCode: 'CLIENT_ERROR',
        },
      },
    ],
  },
)

export type DescribeDatasetResponse = Static<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = Type.Object(
  {
    DatasetArn: Type.Intersect([
      DatasetArnSchema,
      Type.Any({
        description: ' The Amazon Resource Name (ARN) of the dataset that you want to describe. ',
      }),
    ]),
  },
  { ref: 'DescribeDatasetRequest' },
)

export type DescribeDatasetRequest = Static<typeof DescribeDatasetRequestSchema>

export const InferenceUnitsSchema = Type.Integer({ ref: 'InferenceUnits', minimum: 1 })

export type InferenceUnits = Static<typeof InferenceUnitsSchema>

export const ValidationDataSchema = Type.Object(
  {
    Assets: Type.Optional(
      Type.Intersect([
        AssetsSchema,
        Type.Any({ description: 'The assets that comprise the validation data. ' }),
      ]),
    ),
  },
  {
    ref: 'ValidationData',
    description:
      '<p>Contains the Amazon S3 bucket location of the validation data for a model training job. </p> <p>The validation data includes error information for individual JSON Lines in the dataset. For more information, see <i>Debugging a Failed Model Training</i> in the Amazon Rekognition Custom Labels Developer Guide. </p> <p>You get the <code>ValidationData</code> object for the training dataset (<a>TrainingDataResult</a>) and the test dataset (<a>TestingDataResult</a>) by calling <a>DescribeProjectVersions</a>. </p> <p>The assets array contains a single <a>Asset</a> object. The <a>GroundTruthManifest</a> field of the Asset object contains the S3 bucket location of the validation data. </p>',
  },
)

export type ValidationData = Static<typeof ValidationDataSchema>

export const TrainingDataResultSchema = Type.Object(
  {
    Input: Type.Optional(
      Type.Intersect([
        TrainingDataSchema,
        Type.Any({ description: 'The training assets that you supplied for training.' }),
      ]),
    ),
    Output: Type.Optional(
      Type.Intersect([
        TrainingDataSchema,
        Type.Any({
          description:
            'The images (assets) that were actually trained by Amazon Rekognition Custom Labels. ',
        }),
      ]),
    ),
    Validation: Type.Optional(
      Type.Intersect([
        ValidationDataSchema,
        Type.Any({
          description:
            'The location of the data validation manifest. The data validation manifest is created for the training dataset during model training.',
        }),
      ]),
    ),
  },
  {
    ref: 'TrainingDataResult',
    description:
      'Sagemaker Groundtruth format manifest files for the input, output and validation datasets that are used and created during testing.',
  },
)

export type TrainingDataResult = Static<typeof TrainingDataResultSchema>

export const TestingDataResultSchema = Type.Object(
  {
    Input: Type.Optional(
      Type.Intersect([
        TestingDataSchema,
        Type.Any({ description: 'The testing dataset that was supplied for training.' }),
      ]),
    ),
    Output: Type.Optional(
      Type.Intersect([
        TestingDataSchema,
        Type.Any({
          description:
            'The subset of the dataset that was actually tested. Some images (assets) might not be tested due to file formatting and other issues. ',
        }),
      ]),
    ),
    Validation: Type.Optional(
      Type.Intersect([
        ValidationDataSchema,
        Type.Any({
          description:
            'The location of the data validation manifest. The data validation manifest is created for the test dataset during model training.',
        }),
      ]),
    ),
  },
  {
    ref: 'TestingDataResult',
    description:
      'Sagemaker Groundtruth format manifest files for the input, output and validation datasets that are used and created during testing.',
  },
)

export type TestingDataResult = Static<typeof TestingDataResultSchema>

export const SummarySchema = Type.Object(
  { S3Object: Type.Optional(S3ObjectSchema) },
  {
    ref: 'Summary',
    description:
      '<p>The S3 bucket that contains the training summary. The training summary includes aggregated evaluation metrics for the entire testing dataset and metrics for each individual label. </p> <p>You get the training summary S3 bucket location by calling <a>DescribeProjectVersions</a>. </p>',
  },
)

export type Summary = Static<typeof SummarySchema>

export const EvaluationResultSchema = Type.Object(
  {
    F1Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The F1 score for the evaluation of all labels. The F1 score metric evaluates the overall precision and recall performance of the model as a single value. A higher value indicates better precision and recall performance. A lower score indicates that precision, recall, or both are performing poorly. ',
        }),
      ]),
    ),
    Summary: Type.Optional(
      Type.Intersect([
        SummarySchema,
        Type.Any({ description: 'The S3 bucket that contains the training summary.' }),
      ]),
    ),
  },
  { ref: 'EvaluationResult', description: 'The evaluation results for the training of a model.' },
)

export type EvaluationResult = Static<typeof EvaluationResultSchema>

export const ProjectVersionDescriptionSchema = Type.Object(
  {
    ProjectVersionArn: Type.Optional(
      Type.Intersect([
        ProjectVersionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the model version. ' }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The Unix datetime for the date and time that training started.' }),
      ]),
    ),
    MinInferenceUnits: Type.Optional(
      Type.Intersect([
        InferenceUnitsSchema,
        Type.Any({
          description:
            'The minimum number of inference units used by the model. For more information, see <a>StartProjectVersion</a>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProjectVersionStatusSchema,
        Type.Any({ description: 'The current status of the model version.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'A descriptive message for an error or warning that occurred.' }),
      ]),
    ),
    BillableTrainingTimeInSeconds: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            'The duration, in seconds, that you were billed for a successful training of the model version. This value is only returned if the model version has been successfully trained.',
        }),
      ]),
    ),
    TrainingEndTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The Unix date and time that training of the model ended.' }),
      ]),
    ),
    OutputConfig: Type.Optional(
      Type.Intersect([
        OutputConfigSchema,
        Type.Any({ description: 'The location where training results are saved.' }),
      ]),
    ),
    TrainingDataResult: Type.Optional(
      Type.Intersect([
        TrainingDataResultSchema,
        Type.Any({ description: 'Contains information about the training results.' }),
      ]),
    ),
    TestingDataResult: Type.Optional(
      Type.Intersect([
        TestingDataResultSchema,
        Type.Any({ description: 'Contains information about the testing results.' }),
      ]),
    ),
    EvaluationResult: Type.Optional(
      Type.Intersect([
        EvaluationResultSchema,
        Type.Any({
          description:
            'The training results. <code>EvaluationResult</code> is only returned if training is successful.',
        }),
      ]),
    ),
    ManifestSummary: Type.Optional(
      Type.Intersect([
        GroundTruthManifestSchema,
        Type.Any({
          description:
            'The location of the summary manifest. The summary manifest provides aggregate data validation results for the training and test datasets.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'The identifer for the AWS Key Management Service key (AWS KMS key) that was used to encrypt the model during training. ',
        }),
      ]),
    ),
    MaxInferenceUnits: Type.Optional(
      Type.Intersect([
        InferenceUnitsSchema,
        Type.Any({
          description:
            'The maximum number of inference units Amazon Rekognition Custom Labels uses to auto-scale the model. For more information, see <a>StartProjectVersion</a>.',
        }),
      ]),
    ),
    SourceProjectVersionArn: Type.Optional(
      Type.Intersect([
        ProjectVersionArnSchema,
        Type.Any({
          description:
            'If the model version was copied from a different project, <code>SourceProjectVersionArn</code> contains the ARN of the source model version. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProjectVersionDescription',
    description: 'A description of a version of an Amazon Rekognition Custom Labels model.',
  },
)

export type ProjectVersionDescription = Static<typeof ProjectVersionDescriptionSchema>

export const ProjectVersionDescriptionsSchema = Type.Array(ProjectVersionDescriptionSchema, {
  ref: 'ProjectVersionDescriptions',
})

export type ProjectVersionDescriptions = Static<typeof ProjectVersionDescriptionsSchema>

export const ExtendedPaginationTokenSchema = Type.String({
  ref: 'ExtendedPaginationToken',
  maxLength: 1024,
})

export type ExtendedPaginationToken = Static<typeof ExtendedPaginationTokenSchema>

export const DescribeProjectVersionsResponseSchema = Type.Object(
  {
    ProjectVersionDescriptions: Type.Optional(
      Type.Intersect([
        ProjectVersionDescriptionsSchema,
        Type.Any({
          description:
            'A list of model descriptions. The list is sorted by the creation date and time of the model versions, latest to earliest.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ExtendedPaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeProjectVersionsResponse',
    examples: [
      {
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
    ],
  },
)

export type DescribeProjectVersionsResponse = Static<typeof DescribeProjectVersionsResponseSchema>

export const VersionNamesSchema = Type.Array(VersionNameSchema, {
  ref: 'VersionNames',
  minItems: 1,
  maxItems: 10,
})

export type VersionNames = Static<typeof VersionNamesSchema>

export const ProjectVersionsPageSizeSchema = Type.Integer({
  ref: 'ProjectVersionsPageSize',
  minimum: 1,
  maximum: 100,
})

export type ProjectVersionsPageSize = Static<typeof ProjectVersionsPageSizeSchema>

export const DescribeProjectVersionsRequestSchema = Type.Object(
  {
    ProjectArn: Type.Intersect([
      ProjectArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the project that contains the models you want to describe.',
      }),
    ]),
    VersionNames: Type.Optional(
      Type.Intersect([
        VersionNamesSchema,
        Type.Any({
          description:
            "A list of model version names that you want to describe. You can add up to 10 model version names to the list. If you don't specify a value, all model descriptions are returned. A version name is part of a model (ProjectVersion) ARN. For example, <code>my-model.2020-01-21T09.10.15</code> is the version name in the following ARN. <code>arn:aws:rekognition:us-east-1:123456789012:project/getting-started/version/<i>my-model.2020-01-21T09.10.15</i>/1234567890123</code>.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ExtendedPaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ProjectVersionsPageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProjectVersionsRequest' },
)

export type DescribeProjectVersionsRequest = Static<typeof DescribeProjectVersionsRequestSchema>

export const InvalidPaginationTokenExceptionSchema = Type.Any({
  ref: 'InvalidPaginationTokenException',
})

export type InvalidPaginationTokenException = Static<typeof InvalidPaginationTokenExceptionSchema>

export const DatasetMetadataSchema = Type.Object(
  {
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: ' The Unix timestamp for the date and time that the dataset was created. ',
        }),
      ]),
    ),
    DatasetType: Type.Optional(
      Type.Intersect([DatasetTypeSchema, Type.Any({ description: ' The type of the dataset. ' })]),
    ),
    DatasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) for the dataset. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({ description: ' The status for the dataset. ' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: ' The status message for the dataset. ' }),
      ]),
    ),
    StatusMessageCode: Type.Optional(
      Type.Intersect([
        DatasetStatusMessageCodeSchema,
        Type.Any({
          description:
            ' The status message code for the dataset operation. If a service error occurs, try the API call again later. If a client error occurs, check the input parameters to the dataset API call that failed. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetMetadata',
    description:
      ' Summary information for an Amazon Rekognition Custom Labels dataset. For more information, see <a>ProjectDescription</a>. ',
  },
)

export type DatasetMetadata = Static<typeof DatasetMetadataSchema>

export const DatasetMetadataListSchema = Type.Array(DatasetMetadataSchema, {
  ref: 'DatasetMetadataList',
})

export type DatasetMetadataList = Static<typeof DatasetMetadataListSchema>

export const ProjectDescriptionSchema = Type.Object(
  {
    ProjectArn: Type.Optional(
      Type.Intersect([
        ProjectArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The Unix timestamp for the date and time that the project was created.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProjectStatusSchema,
        Type.Any({ description: 'The current status of the project.' }),
      ]),
    ),
    Datasets: Type.Optional(
      Type.Intersect([
        DatasetMetadataListSchema,
        Type.Any({
          description: ' Information about the training and test datasets in the project. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProjectDescription',
    description:
      'A description of an Amazon Rekognition Custom Labels project. For more information, see <a>DescribeProjects</a>.',
  },
)

export type ProjectDescription = Static<typeof ProjectDescriptionSchema>

export const ProjectDescriptionsSchema = Type.Array(ProjectDescriptionSchema, {
  ref: 'ProjectDescriptions',
})

export type ProjectDescriptions = Static<typeof ProjectDescriptionsSchema>

export const DescribeProjectsResponseSchema = Type.Object(
  {
    ProjectDescriptions: Type.Optional(
      Type.Intersect([
        ProjectDescriptionsSchema,
        Type.Any({
          description:
            'A list of project descriptions. The list is sorted by the date and time the projects are created.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ExtendedPaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeProjectsResponse',
    examples: [
      {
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
            ProjectArn:
              'arn:aws:rekognition:us-east-1:111122223333:project/my-project/1655158560634',
            Status: 'CREATED',
          },
        ],
      },
    ],
  },
)

export type DescribeProjectsResponse = Static<typeof DescribeProjectsResponseSchema>

export const ProjectsPageSizeSchema = Type.Integer({
  ref: 'ProjectsPageSize',
  minimum: 1,
  maximum: 100,
})

export type ProjectsPageSize = Static<typeof ProjectsPageSizeSchema>

export const ProjectNamesSchema = Type.Array(ProjectNameSchema, {
  ref: 'ProjectNames',
  minItems: 1,
  maxItems: 10,
})

export type ProjectNames = Static<typeof ProjectNamesSchema>

export const DescribeProjectsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        ExtendedPaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ProjectsPageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
        }),
      ]),
    ),
    ProjectNames: Type.Optional(
      Type.Intersect([
        ProjectNamesSchema,
        Type.Any({
          description:
            "A list of the projects that you want Amazon Rekognition Custom Labels to describe. If you don't specify a value, the response includes descriptions for all the projects in your AWS account.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeProjectsRequest' },
)

export type DescribeProjectsRequest = Static<typeof DescribeProjectsRequestSchema>

export const StreamProcessorStatusSchema = Type.Union(
  [
    Type.Literal('STOPPED'),
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('FAILED'),
    Type.Literal('STOPPING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'StreamProcessorStatus' },
)

export type StreamProcessorStatus = Static<typeof StreamProcessorStatusSchema>

export const DescribeStreamProcessorResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StreamProcessorNameSchema,
        Type.Any({ description: 'Name of the stream processor. ' }),
      ]),
    ),
    StreamProcessorArn: Type.Optional(
      Type.Intersect([
        StreamProcessorArnSchema,
        Type.Any({ description: 'ARN of the stream processor.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StreamProcessorStatusSchema,
        Type.Any({ description: 'Current status of the stream processor.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Detailed status message about the stream processor.' }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Date and time the stream processor was created' }),
      ]),
    ),
    LastUpdateTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time, in Unix format, the stream processor was last updated. For example, when the stream processor moves from a running state to a failed state, or when the user starts or stops the stream processor.',
        }),
      ]),
    ),
    Input: Type.Optional(
      Type.Intersect([
        StreamProcessorInputSchema,
        Type.Any({ description: 'Kinesis video stream that provides the source streaming video.' }),
      ]),
    ),
    Output: Type.Optional(
      Type.Intersect([
        StreamProcessorOutputSchema,
        Type.Any({
          description:
            'Kinesis data stream to which Amazon Rekognition Video puts the analysis results.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description: 'ARN of the IAM role that allows access to the stream processor.',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        StreamProcessorSettingsSchema,
        Type.Any({
          description:
            'Input parameters used in a streaming video analyzed by a stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels.',
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(StreamProcessorNotificationChannelSchema),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            ' The identifier for your AWS Key Management Service key (AWS KMS key). This is an optional parameter for label detection stream processors. ',
        }),
      ]),
    ),
    RegionsOfInterest: Type.Optional(
      Type.Intersect([
        RegionsOfInterestSchema,
        Type.Any({
          description:
            ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. This is an optional parameter for label detection stream processors. ',
        }),
      ]),
    ),
    DataSharingPreference: Type.Optional(
      Type.Intersect([
        StreamProcessorDataSharingPreferenceSchema,
        Type.Any({
          description:
            ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeStreamProcessorResponse' },
)

export type DescribeStreamProcessorResponse = Static<typeof DescribeStreamProcessorResponseSchema>

export const DescribeStreamProcessorRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StreamProcessorNameSchema,
      Type.Any({ description: 'Name of the stream processor for which you want information.' }),
    ]),
  },
  { ref: 'DescribeStreamProcessorRequest' },
)

export type DescribeStreamProcessorRequest = Static<typeof DescribeStreamProcessorRequestSchema>

export const GeometrySchema = Type.Object(
  {
    BoundingBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({
          description:
            "An axis-aligned coarse representation of the detected item's location on the image.",
        }),
      ]),
    ),
    Polygon: Type.Optional(
      Type.Intersect([
        PolygonSchema,
        Type.Any({
          description: 'Within the bounding box, a fine-grained polygon around the detected item.',
        }),
      ]),
    ),
  },
  {
    ref: 'Geometry',
    description:
      'Information about where an object (<a>DetectCustomLabels</a>) or text (<a>DetectText</a>) is located on an image.',
  },
)

export type Geometry = Static<typeof GeometrySchema>

export const CustomLabelSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the custom label.' })]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence that the model has in the detection of the custom label. The range is 0-100. A higher value indicates a higher confidence.',
        }),
      ]),
    ),
    Geometry: Type.Optional(
      Type.Intersect([
        GeometrySchema,
        Type.Any({
          description:
            'The location of the detected object on the image that corresponds to the custom label. Includes an axis aligned coarse bounding box surrounding the object and a finer grain polygon for more accurate spatial information.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomLabel',
    description: 'A custom label detected in an image by a call to <a>DetectCustomLabels</a>.',
  },
)

export type CustomLabel = Static<typeof CustomLabelSchema>

export const CustomLabelsSchema = Type.Array(CustomLabelSchema, { ref: 'CustomLabels' })

export type CustomLabels = Static<typeof CustomLabelsSchema>

export const DetectCustomLabelsResponseSchema = Type.Object(
  {
    CustomLabels: Type.Optional(
      Type.Intersect([
        CustomLabelsSchema,
        Type.Any({ description: 'An array of custom labels detected in the input image.' }),
      ]),
    ),
  },
  {
    ref: 'DetectCustomLabelsResponse',
    examples: [
      {
        CustomLabels: [
          { Confidence: 67.56399536132812, Name: 'with_leaves' },
          { Confidence: 50.65699768066406, Name: 'without_leaves' },
        ],
      },
    ],
  },
)

export type DetectCustomLabelsResponse = Static<typeof DetectCustomLabelsResponseSchema>

export const DetectCustomLabelsRequestSchema = Type.Object(
  {
    ProjectVersionArn: Type.Intersect([
      ProjectVersionArnSchema,
      Type.Any({ description: 'The ARN of the model version that you want to use.' }),
    ]),
    Image: ImageSchema,
    MaxResults: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            'Maximum number of results you want the service to return in the response. The service returns the specified number of highest confidence labels ranked from highest confidence to lowest.',
        }),
      ]),
    ),
    MinConfidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            "Specifies the minimum confidence level for the labels to return. <code>DetectCustomLabels</code> doesn't return any labels with a confidence value that's lower than this specified value. If you specify a value of 0, <code>DetectCustomLabels</code> returns all labels, regardless of the assumed threshold applied to each label. If you don't specify a value for <code>MinConfidence</code>, <code>DetectCustomLabels</code> returns labels based on the assumed threshold of each label.",
        }),
      ]),
    ),
  },
  { ref: 'DetectCustomLabelsRequest' },
)

export type DetectCustomLabelsRequest = Static<typeof DetectCustomLabelsRequestSchema>

export const ResourceNotReadyExceptionSchema = Type.Any({ ref: 'ResourceNotReadyException' })

export type ResourceNotReadyException = Static<typeof ResourceNotReadyExceptionSchema>

export const AgeRangeSchema = Type.Object(
  {
    Low: Type.Optional(
      Type.Intersect([UIntegerSchema, Type.Any({ description: 'The lowest estimated age.' })]),
    ),
    High: Type.Optional(
      Type.Intersect([UIntegerSchema, Type.Any({ description: 'The highest estimated age.' })]),
    ),
  },
  {
    ref: 'AgeRange',
    description:
      '<p>Structure containing the estimated age range, in years, for a face.</p> <p>Amazon Rekognition estimates an age range for faces detected in the input image. Estimated age ranges can overlap. A face of a 5-year-old might have an estimated range of 4-6, while the face of a 6-year-old might have an estimated range of 4-8.</p>',
  },
)

export type AgeRange = Static<typeof AgeRangeSchema>

export const EyeglassesSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Boolean value that indicates whether the face is wearing eye glasses or not.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Level of confidence in the determination.' }),
      ]),
    ),
  },
  {
    ref: 'Eyeglasses',
    description:
      'Indicates whether or not the face is wearing eye glasses, and the confidence level in the determination.',
  },
)

export type Eyeglasses = Static<typeof EyeglassesSchema>

export const SunglassesSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Boolean value that indicates whether the face is wearing sunglasses or not.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Level of confidence in the determination.' }),
      ]),
    ),
  },
  {
    ref: 'Sunglasses',
    description:
      'Indicates whether or not the face is wearing sunglasses, and the confidence level in the determination.',
  },
)

export type Sunglasses = Static<typeof SunglassesSchema>

export const GenderTypeSchema = Type.Union([Type.Literal('Male'), Type.Literal('Female')], {
  ref: 'GenderType',
})

export type GenderType = Static<typeof GenderTypeSchema>

export const GenderSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        GenderTypeSchema,
        Type.Any({ description: 'The predicted gender of the face.' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Level of confidence in the prediction.' }),
      ]),
    ),
  },
  {
    ref: 'Gender',
    description:
      "<p>The predicted gender of a detected face. </p> <p>Amazon Rekognition makes gender binary (male/female) predictions based on the physical appearance of a face in a particular image. This kind of prediction is not designed to categorize a person’s gender identity, and you shouldn't use Amazon Rekognition to make such a determination. For example, a male actor wearing a long-haired wig and earrings for a role might be predicted as female.</p> <p>Using Amazon Rekognition to make gender binary predictions is best suited for use cases where aggregate gender distribution statistics need to be analyzed without identifying specific users. For example, the percentage of female users compared to male users on a social media platform. </p> <p>We don't recommend using gender binary predictions to make decisions that impact an individual's rights, privacy, or access to services.</p>",
  },
)

export type Gender = Static<typeof GenderSchema>

export const BeardSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Boolean value that indicates whether the face has beard or not.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Level of confidence in the determination.' }),
      ]),
    ),
  },
  {
    ref: 'Beard',
    description:
      'Indicates whether or not the face has a beard, and the confidence level in the determination.',
  },
)

export type Beard = Static<typeof BeardSchema>

export const MustacheSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Boolean value that indicates whether the face has mustache or not.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Level of confidence in the determination.' }),
      ]),
    ),
  },
  {
    ref: 'Mustache',
    description:
      'Indicates whether or not the face has a mustache, and the confidence level in the determination.',
  },
)

export type Mustache = Static<typeof MustacheSchema>

export const EyeOpenSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Boolean value that indicates whether the eyes on the face are open.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Level of confidence in the determination.' }),
      ]),
    ),
  },
  {
    ref: 'EyeOpen',
    description:
      'Indicates whether or not the eyes on the face are open, and the confidence level in the determination.',
  },
)

export type EyeOpen = Static<typeof EyeOpenSchema>

export const MouthOpenSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Boolean value that indicates whether the mouth on the face is open or not.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Level of confidence in the determination.' }),
      ]),
    ),
  },
  {
    ref: 'MouthOpen',
    description:
      'Indicates whether or not the mouth on the face is open, and the confidence level in the determination.',
  },
)

export type MouthOpen = Static<typeof MouthOpenSchema>

export const FaceOccludedSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. False if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence that the service has detected the presence of a face occlusion.',
        }),
      ]),
    ),
  },
  {
    ref: 'FaceOccluded',
    description:
      '<p> <code>FaceOccluded</code> should return "true" with a high confidence score if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. <code>FaceOccluded</code> should return "false" with a high confidence score if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others. </p> <p>You can use <code>FaceOccluded</code> to determine if an obstruction on a face negatively impacts using the image for face matching.</p>',
  },
)

export type FaceOccluded = Static<typeof FaceOccludedSchema>

export const EyeDirectionSchema = Type.Object(
  {
    Yaw: Type.Optional(
      Type.Intersect([
        DegreeSchema,
        Type.Any({ description: 'Value representing eye direction on the yaw axis.' }),
      ]),
    ),
    Pitch: Type.Optional(
      Type.Intersect([
        DegreeSchema,
        Type.Any({ description: 'Value representing eye direction on the pitch axis.' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description: 'The confidence that the service has in its predicted eye direction.',
        }),
      ]),
    ),
  },
  {
    ref: 'EyeDirection',
    description:
      'Indicates the direction the eyes are gazing in (independent of the head pose) as determined by its pitch and yaw. ',
  },
)

export type EyeDirection = Static<typeof EyeDirectionSchema>

export const FaceDetailSchema = Type.Object(
  {
    BoundingBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({ description: 'Bounding box of the face. Default attribute.' }),
      ]),
    ),
    AgeRange: Type.Optional(
      Type.Intersect([
        AgeRangeSchema,
        Type.Any({
          description:
            'The estimated age range, in years, for the face. Low represents the lowest estimated age and High represents the highest estimated age.',
        }),
      ]),
    ),
    Smile: Type.Optional(
      Type.Intersect([
        SmileSchema,
        Type.Any({
          description:
            'Indicates whether or not the face is smiling, and the confidence level in the determination.',
        }),
      ]),
    ),
    Eyeglasses: Type.Optional(
      Type.Intersect([
        EyeglassesSchema,
        Type.Any({
          description:
            'Indicates whether or not the face is wearing eye glasses, and the confidence level in the determination.',
        }),
      ]),
    ),
    Sunglasses: Type.Optional(
      Type.Intersect([
        SunglassesSchema,
        Type.Any({
          description:
            'Indicates whether or not the face is wearing sunglasses, and the confidence level in the determination.',
        }),
      ]),
    ),
    Gender: Type.Optional(
      Type.Intersect([
        GenderSchema,
        Type.Any({ description: 'The predicted gender of a detected face. ' }),
      ]),
    ),
    Beard: Type.Optional(
      Type.Intersect([
        BeardSchema,
        Type.Any({
          description:
            'Indicates whether or not the face has a beard, and the confidence level in the determination.',
        }),
      ]),
    ),
    Mustache: Type.Optional(
      Type.Intersect([
        MustacheSchema,
        Type.Any({
          description:
            'Indicates whether or not the face has a mustache, and the confidence level in the determination.',
        }),
      ]),
    ),
    EyesOpen: Type.Optional(
      Type.Intersect([
        EyeOpenSchema,
        Type.Any({
          description:
            'Indicates whether or not the eyes on the face are open, and the confidence level in the determination.',
        }),
      ]),
    ),
    MouthOpen: Type.Optional(
      Type.Intersect([
        MouthOpenSchema,
        Type.Any({
          description:
            'Indicates whether or not the mouth on the face is open, and the confidence level in the determination.',
        }),
      ]),
    ),
    Emotions: Type.Optional(
      Type.Intersect([
        EmotionsSchema,
        Type.Any({
          description:
            "The emotions that appear to be expressed on the face, and the confidence level in the determination. The API is only making a determination of the physical appearance of a person's face. It is not a determination of the person’s internal emotional state and should not be used in such a way. For example, a person pretending to have a sad face might not be sad emotionally.",
        }),
      ]),
    ),
    Landmarks: Type.Optional(
      Type.Intersect([
        LandmarksSchema,
        Type.Any({
          description: 'Indicates the location of landmarks on the face. Default attribute.',
        }),
      ]),
    ),
    Pose: Type.Optional(
      Type.Intersect([
        PoseSchema,
        Type.Any({
          description:
            'Indicates the pose of the face as determined by its pitch, roll, and yaw. Default attribute.',
        }),
      ]),
    ),
    Quality: Type.Optional(
      Type.Intersect([
        ImageQualitySchema,
        Type.Any({ description: 'Identifies image brightness and sharpness. Default attribute.' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'Confidence level that the bounding box contains a face (and not a different object such as a tree). Default attribute.',
        }),
      ]),
    ),
    FaceOccluded: Type.Optional(
      Type.Intersect([
        FaceOccludedSchema,
        Type.Any({
          description:
            ' <code>FaceOccluded</code> should return "true" with a high confidence score if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. <code>FaceOccluded</code> should return "false" with a high confidence score if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others. ',
        }),
      ]),
    ),
    EyeDirection: Type.Optional(
      Type.Intersect([
        EyeDirectionSchema,
        Type.Any({
          description:
            'Indicates the direction the eyes are gazing in, as defined by pitch and yaw.',
        }),
      ]),
    ),
  },
  {
    ref: 'FaceDetail',
    description:
      "<p>Structure containing attributes of the face that the algorithm detected.</p> <p>A <code>FaceDetail</code> object contains either the default facial attributes or all facial attributes. The default attributes are <code>BoundingBox</code>, <code>Confidence</code>, <code>Landmarks</code>, <code>Pose</code>, and <code>Quality</code>.</p> <p> <a>GetFaceDetection</a> is the only Amazon Rekognition Video stored video operation that can return a <code>FaceDetail</code> object with all attributes. To specify which attributes to return, use the <code>FaceAttributes</code> input parameter for <a>StartFaceDetection</a>. The following Amazon Rekognition Video operations return only the default attributes. The corresponding Start operations don't have a <code>FaceAttributes</code> input parameter:</p> <ul> <li> <p>GetCelebrityRecognition</p> </li> <li> <p>GetPersonTracking</p> </li> <li> <p>GetFaceSearch</p> </li> </ul> <p>The Amazon Rekognition Image <a>DetectFaces</a> and <a>IndexFaces</a> operations can return all facial attributes. To specify which attributes to return, use the <code>Attributes</code> input parameter for <code>DetectFaces</code>. For <code>IndexFaces</code>, use the <code>DetectAttributes</code> input parameter.</p>",
  },
)

export type FaceDetail = Static<typeof FaceDetailSchema>

export const FaceDetailListSchema = Type.Array(FaceDetailSchema, { ref: 'FaceDetailList' })

export type FaceDetailList = Static<typeof FaceDetailListSchema>

export const DetectFacesResponseSchema = Type.Object(
  {
    FaceDetails: Type.Optional(
      Type.Intersect([
        FaceDetailListSchema,
        Type.Any({ description: 'Details of each face found in the image. ' }),
      ]),
    ),
    OrientationCorrection: Type.Optional(
      Type.Intersect([
        OrientationCorrectionSchema,
        Type.Any({
          description:
            "<p>The value of <code>OrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'DetectFacesResponse',
    examples: [
      {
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
    ],
  },
)

export type DetectFacesResponse = Static<typeof DetectFacesResponseSchema>

export const AttributeSchema = Type.Union(
  [
    Type.Literal('DEFAULT'),
    Type.Literal('ALL'),
    Type.Literal('AGE_RANGE'),
    Type.Literal('BEARD'),
    Type.Literal('EMOTIONS'),
    Type.Literal('EYE_DIRECTION'),
    Type.Literal('EYEGLASSES'),
    Type.Literal('EYES_OPEN'),
    Type.Literal('GENDER'),
    Type.Literal('MOUTH_OPEN'),
    Type.Literal('MUSTACHE'),
    Type.Literal('FACE_OCCLUDED'),
    Type.Literal('SMILE'),
    Type.Literal('SUNGLASSES'),
  ],
  { ref: 'Attribute' },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributesSchema = Type.Array(AttributeSchema, { ref: 'Attributes' })

export type Attributes = Static<typeof AttributesSchema>

export const DetectFacesRequestSchema = Type.Object(
  {
    Image: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
    ]),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            '<p>An array of facial attributes you want to be returned. A <code>DEFAULT</code> subset of facial attributes - <code>BoundingBox</code>, <code>Confidence</code>, <code>Pose</code>, <code>Quality</code>, and <code>Landmarks</code> - will always be returned. You can request for specific facial attributes (in addition to the default list) - by using [<code>"DEFAULT", "FACE_OCCLUDED"</code>] or just [<code>"FACE_OCCLUDED"</code>]. You can request for all facial attributes by using [<code>"ALL"]</code>. Requesting more attributes may increase response time.</p> <p>If you provide both, <code>["ALL", "DEFAULT"]</code>, the service uses a logical "AND" operator to determine which attributes to return (in this case, all attributes). </p> <p>Note that while the FaceOccluded and EyeDirection attributes are supported when using <code>DetectFaces</code>, they aren\'t supported when analyzing videos with <code>StartFaceDetection</code> and <code>GetFaceDetection</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DetectFacesRequest' },
)

export type DetectFacesRequest = Static<typeof DetectFacesRequestSchema>

export const DominantColorSchema = Type.Object(
  {
    Red: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: 'The Red RGB value for a dominant color.' }),
      ]),
    ),
    Blue: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: 'The Blue RGB value for a dominant color.' }),
      ]),
    ),
    Green: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: 'The Green RGB value for a dominant color.' }),
      ]),
    ),
    HexCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Hex code equivalent of the RGB values for a dominant color.',
        }),
      ]),
    ),
    CSSColor: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The CSS color name of a dominant color.' }),
      ]),
    ),
    SimplifiedColor: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'One of 12 simplified color names applied to a dominant color.' }),
      ]),
    ),
    PixelPercent: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description: 'The percentage of image pixels that have a given dominant color.',
        }),
      ]),
    ),
  },
  { ref: 'DominantColor', description: 'A description of the dominant colors in an image.' },
)

export type DominantColor = Static<typeof DominantColorSchema>

export const DominantColorsSchema = Type.Array(DominantColorSchema, { ref: 'DominantColors' })

export type DominantColors = Static<typeof DominantColorsSchema>

export const InstanceSchema = Type.Object(
  {
    BoundingBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({ description: 'The position of the label instance on the image.' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence that Amazon Rekognition has in the accuracy of the bounding box.',
        }),
      ]),
    ),
    DominantColors: Type.Optional(
      Type.Intersect([
        DominantColorsSchema,
        Type.Any({
          description: 'The dominant colors found in an individual instance of a label.',
        }),
      ]),
    ),
  },
  {
    ref: 'Instance',
    description:
      'An instance of a label returned by Amazon Rekognition Image (<a>DetectLabels</a>) or by Amazon Rekognition Video (<a>GetLabelDetection</a>).',
  },
)

export type Instance = Static<typeof InstanceSchema>

export const InstancesSchema = Type.Array(InstanceSchema, { ref: 'Instances' })

export type Instances = Static<typeof InstancesSchema>

export const ParentSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parent label.' })]),
    ),
  },
  {
    ref: 'Parent',
    description: 'A parent label for a label. A label can have 0, 1, or more parents. ',
  },
)

export type Parent = Static<typeof ParentSchema>

export const ParentsSchema = Type.Array(ParentSchema, { ref: 'Parents' })

export type Parents = Static<typeof ParentsSchema>

export const LabelAliasSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of an alias for a given label.' }),
      ]),
    ),
  },
  { ref: 'LabelAlias', description: 'A potential alias of for a given label.' },
)

export type LabelAlias = Static<typeof LabelAliasSchema>

export const LabelAliasesSchema = Type.Array(LabelAliasSchema, { ref: 'LabelAliases' })

export type LabelAliases = Static<typeof LabelAliasesSchema>

export const LabelCategorySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of a category that applies to a given label.' }),
      ]),
    ),
  },
  { ref: 'LabelCategory', description: 'The category that applies to a given label.' },
)

export type LabelCategory = Static<typeof LabelCategorySchema>

export const LabelCategoriesSchema = Type.Array(LabelCategorySchema, { ref: 'LabelCategories' })

export type LabelCategories = Static<typeof LabelCategoriesSchema>

export const LabelSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name (label) of the object or scene.' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([PercentSchema, Type.Any({ description: 'Level of confidence.' })]),
    ),
    Instances: Type.Optional(
      Type.Intersect([
        InstancesSchema,
        Type.Any({
          description:
            'If <code>Label</code> represents an object, <code>Instances</code> contains the bounding boxes for each instance of the detected object. Bounding boxes are returned for common object labels such as people, cars, furniture, apparel or pets.',
        }),
      ]),
    ),
    Parents: Type.Optional(
      Type.Intersect([
        ParentsSchema,
        Type.Any({
          description: 'The parent labels for a label. The response includes all ancestor labels.',
        }),
      ]),
    ),
    Aliases: Type.Optional(
      Type.Intersect([
        LabelAliasesSchema,
        Type.Any({ description: 'A list of potential aliases for a given label.' }),
      ]),
    ),
    Categories: Type.Optional(
      Type.Intersect([
        LabelCategoriesSchema,
        Type.Any({ description: 'A list of the categories associated with a given label.' }),
      ]),
    ),
  },
  {
    ref: 'Label',
    description:
      '<p>Structure containing details about the detected label, including the name, detected instances, parent labels, and level of confidence.</p> <p> </p>',
  },
)

export type Label = Static<typeof LabelSchema>

export const LabelsSchema = Type.Array(LabelSchema, { ref: 'Labels' })

export type Labels = Static<typeof LabelsSchema>

export const DetectLabelsImageQualitySchema = Type.Object(
  {
    Brightness: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The brightness of an image provided for label detection.' }),
      ]),
    ),
    Sharpness: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The sharpness of an image provided for label detection.' }),
      ]),
    ),
    Contrast: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The contrast of an image provided for label detection.' }),
      ]),
    ),
  },
  {
    ref: 'DetectLabelsImageQuality',
    description:
      'The quality of an image provided for label detection, with regard to brightness, sharpness, and contrast.',
  },
)

export type DetectLabelsImageQuality = Static<typeof DetectLabelsImageQualitySchema>

export const DetectLabelsImageForegroundSchema = Type.Object(
  {
    Quality: Type.Optional(
      Type.Intersect([
        DetectLabelsImageQualitySchema,
        Type.Any({
          description:
            'The quality of the image foreground as defined by brightness and sharpness.',
        }),
      ]),
    ),
    DominantColors: Type.Optional(
      Type.Intersect([
        DominantColorsSchema,
        Type.Any({
          description:
            'The dominant colors found in the foreground of an image, defined with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectLabelsImageForeground',
    description: 'The foreground of the image with regard to image quality and dominant colors.',
  },
)

export type DetectLabelsImageForeground = Static<typeof DetectLabelsImageForegroundSchema>

export const DetectLabelsImageBackgroundSchema = Type.Object(
  {
    Quality: Type.Optional(
      Type.Intersect([
        DetectLabelsImageQualitySchema,
        Type.Any({
          description:
            'The quality of the image background as defined by brightness and sharpness.',
        }),
      ]),
    ),
    DominantColors: Type.Optional(
      Type.Intersect([
        DominantColorsSchema,
        Type.Any({
          description:
            'The dominant colors found in the background of an image, defined with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectLabelsImageBackground',
    description: 'The background of the image with regard to image quality and dominant colors.',
  },
)

export type DetectLabelsImageBackground = Static<typeof DetectLabelsImageBackgroundSchema>

export const DetectLabelsImagePropertiesSchema = Type.Object(
  {
    Quality: Type.Optional(
      Type.Intersect([
        DetectLabelsImageQualitySchema,
        Type.Any({
          description:
            'Information about the quality of the image foreground as defined by brightness, sharpness, and contrast. The higher the value the greater the brightness, sharpness, and contrast respectively.',
        }),
      ]),
    ),
    DominantColors: Type.Optional(
      Type.Intersect([
        DominantColorsSchema,
        Type.Any({
          description:
            'Information about the dominant colors found in an image, described with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
        }),
      ]),
    ),
    Foreground: Type.Optional(
      Type.Intersect([
        DetectLabelsImageForegroundSchema,
        Type.Any({
          description:
            'Information about the properties of an image’s foreground, including the foreground’s quality and dominant colors, including the quality and dominant colors of the image.',
        }),
      ]),
    ),
    Background: Type.Optional(
      Type.Intersect([
        DetectLabelsImageBackgroundSchema,
        Type.Any({
          description:
            'Information about the properties of an image’s background, including the background’s quality and dominant colors, including the quality and dominant colors of the image.',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectLabelsImageProperties',
    description:
      'Information about the quality and dominant colors of an input image. Quality and color information is returned for the entire image, foreground, and background.',
  },
)

export type DetectLabelsImageProperties = Static<typeof DetectLabelsImagePropertiesSchema>

export const DetectLabelsResponseSchema = Type.Object(
  {
    Labels: Type.Optional(
      Type.Intersect([
        LabelsSchema,
        Type.Any({ description: 'An array of labels for the real-world objects detected. ' }),
      ]),
    ),
    OrientationCorrection: Type.Optional(
      Type.Intersect([
        OrientationCorrectionSchema,
        Type.Any({
          description:
            "<p>The value of <code>OrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
        }),
      ]),
    ),
    LabelModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version number of the label detection model that was used to detect labels.',
        }),
      ]),
    ),
    ImageProperties: Type.Optional(
      Type.Intersect([
        DetectLabelsImagePropertiesSchema,
        Type.Any({
          description:
            'Information about the properties of the input image, such as brightness, sharpness, contrast, and dominant colors.',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectLabelsResponse',
    examples: [
      {
        Labels: [
          { Confidence: 99.25072479248047, Name: 'People' },
          { Confidence: 99.25074005126953, Name: 'Person' },
        ],
      },
    ],
  },
)

export type DetectLabelsResponse = Static<typeof DetectLabelsResponseSchema>

export const DetectLabelsFeatureNameSchema = Type.Union(
  [Type.Literal('GENERAL_LABELS'), Type.Literal('IMAGE_PROPERTIES')],
  { ref: 'DetectLabelsFeatureName' },
)

export type DetectLabelsFeatureName = Static<typeof DetectLabelsFeatureNameSchema>

export const DetectLabelsFeatureListSchema = Type.Array(DetectLabelsFeatureNameSchema, {
  ref: 'DetectLabelsFeatureList',
  minItems: 0,
  maxItems: 2,
})

export type DetectLabelsFeatureList = Static<typeof DetectLabelsFeatureListSchema>

export const GeneralLabelsFilterValueSchema = Type.String({
  ref: 'GeneralLabelsFilterValue',
  pattern: "[A-Za-z0-9àâèçñó'-_(). ]*",
  minLength: 0,
  maxLength: 50,
})

export type GeneralLabelsFilterValue = Static<typeof GeneralLabelsFilterValueSchema>

export const GeneralLabelsFilterListSchema = Type.Array(GeneralLabelsFilterValueSchema, {
  ref: 'GeneralLabelsFilterList',
  minItems: 0,
  maxItems: 100,
})

export type GeneralLabelsFilterList = Static<typeof GeneralLabelsFilterListSchema>

export const GeneralLabelsSettingsSchema = Type.Object(
  {
    LabelInclusionFilters: Type.Optional(
      Type.Intersect([
        GeneralLabelsFilterListSchema,
        Type.Any({
          description: 'The labels that should be included in the return from DetectLabels.',
        }),
      ]),
    ),
    LabelExclusionFilters: Type.Optional(
      Type.Intersect([
        GeneralLabelsFilterListSchema,
        Type.Any({
          description: 'The labels that should be excluded from the return from DetectLabels.',
        }),
      ]),
    ),
    LabelCategoryInclusionFilters: Type.Optional(
      Type.Intersect([
        GeneralLabelsFilterListSchema,
        Type.Any({
          description:
            'The label categories that should be included in the return from DetectLabels.',
        }),
      ]),
    ),
    LabelCategoryExclusionFilters: Type.Optional(
      Type.Intersect([
        GeneralLabelsFilterListSchema,
        Type.Any({
          description:
            'The label categories that should be excluded from the return from DetectLabels.',
        }),
      ]),
    ),
  },
  {
    ref: 'GeneralLabelsSettings',
    description:
      'Contains filters for the object labels returned by DetectLabels. Filters can be inclusive, exclusive, or a combination of both and can be applied to individual labels or entire label categories. To see a list of label categories, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/labels.html">Detecting Labels</a>.',
  },
)

export type GeneralLabelsSettings = Static<typeof GeneralLabelsSettingsSchema>

export const DetectLabelsMaxDominantColorsSchema = Type.Integer({
  ref: 'DetectLabelsMaxDominantColors',
  minimum: 0,
  maximum: 20,
})

export type DetectLabelsMaxDominantColors = Static<typeof DetectLabelsMaxDominantColorsSchema>

export const DetectLabelsImagePropertiesSettingsSchema = Type.Object(
  {
    MaxDominantColors: Type.Optional(
      Type.Intersect([
        DetectLabelsMaxDominantColorsSchema,
        Type.Any({
          description:
            'The maximum number of dominant colors to return when detecting labels in an image. The default value is 10.',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectLabelsImagePropertiesSettings',
    description: 'Settings for the IMAGE_PROPERTIES feature type.',
  },
)

export type DetectLabelsImagePropertiesSettings = Static<
  typeof DetectLabelsImagePropertiesSettingsSchema
>

export const DetectLabelsSettingsSchema = Type.Object(
  {
    GeneralLabels: Type.Optional(
      Type.Intersect([
        GeneralLabelsSettingsSchema,
        Type.Any({ description: 'Contains the specified filters for GENERAL_LABELS.' }),
      ]),
    ),
    ImageProperties: Type.Optional(
      Type.Intersect([
        DetectLabelsImagePropertiesSettingsSchema,
        Type.Any({
          description: 'Contains the chosen number of maximum dominant colors in an image.',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectLabelsSettings',
    description:
      'Settings for the DetectLabels request. Settings can include filters for both GENERAL_LABELS and IMAGE_PROPERTIES. GENERAL_LABELS filters can be inclusive or exclusive and applied to individual labels or label categories. IMAGE_PROPERTIES filters allow specification of a maximum number of dominant colors.',
  },
)

export type DetectLabelsSettings = Static<typeof DetectLabelsSettingsSchema>

export const DetectLabelsRequestSchema = Type.Object(
  {
    Image: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing image bytes is not supported. Images stored in an S3 Bucket do not need to be base64-encoded.</p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
    ]),
    MaxLabels: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            'Maximum number of labels you want the service to return in the response. The service returns the specified number of highest confidence labels. Only valid when GENERAL_LABELS is specified as a feature type in the Feature input parameter.',
        }),
      ]),
    ),
    MinConfidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            "<p>Specifies the minimum confidence level for the labels to return. Amazon Rekognition doesn't return any labels with confidence lower than this specified value.</p> <p>If <code>MinConfidence</code> is not specified, the operation returns labels with a confidence values greater than or equal to 55 percent. Only valid when GENERAL_LABELS is specified as a feature type in the Feature input parameter.</p>",
        }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        DetectLabelsFeatureListSchema,
        Type.Any({
          description:
            'A list of the types of analysis to perform. Specifying GENERAL_LABELS uses the label detection feature, while specifying IMAGE_PROPERTIES returns information regarding image color and quality. If no option is specified GENERAL_LABELS is used by default.',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        DetectLabelsSettingsSchema,
        Type.Any({
          description:
            'A list of the filters to be applied to returned detected labels and image properties. Specified filters can be inclusive, exclusive, or a combination of both. Filters can be used for individual labels or label categories. The exact label names or label categories must be supplied. For a full list of labels and label categories, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/labels.html">Detecting labels</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DetectLabelsRequest' },
)

export type DetectLabelsRequest = Static<typeof DetectLabelsRequestSchema>

export const ModerationLabelSchema = Type.Object(
  {
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            "<p>Specifies the confidence that Amazon Rekognition has that the label has been correctly identified.</p> <p>If you don't specify the <code>MinConfidence</code> parameter in the call to <code>DetectModerationLabels</code>, the operation returns labels with a confidence value greater than or equal to 50 percent.</p>",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The label name for the type of unsafe content detected in the image.',
        }),
      ]),
    ),
    ParentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name for the parent label. Labels at the top level of the hierarchy have the parent label <code>""</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ModerationLabel',
    description:
      'Provides information about a single type of inappropriate, unwanted, or offensive content found in an image or video. Each type of moderated content has a label within a hierarchical taxonomy. For more information, see Content moderation in the Amazon Rekognition Developer Guide.',
  },
)

export type ModerationLabel = Static<typeof ModerationLabelSchema>

export const ModerationLabelsSchema = Type.Array(ModerationLabelSchema, { ref: 'ModerationLabels' })

export type ModerationLabels = Static<typeof ModerationLabelsSchema>

export const HumanLoopArnSchema = Type.String({ ref: 'HumanLoopArn', maxLength: 256 })

export type HumanLoopArn = Static<typeof HumanLoopArnSchema>

export const HumanLoopActivationReasonSchema = Type.String({ ref: 'HumanLoopActivationReason' })

export type HumanLoopActivationReason = Static<typeof HumanLoopActivationReasonSchema>

export const HumanLoopActivationReasonsSchema = Type.Array(HumanLoopActivationReasonSchema, {
  ref: 'HumanLoopActivationReasons',
  minItems: 1,
})

export type HumanLoopActivationReasons = Static<typeof HumanLoopActivationReasonsSchema>

export const HumanLoopActivationConditionsEvaluationResultsSchema = Type.String({
  ref: 'HumanLoopActivationConditionsEvaluationResults',
  maxLength: 10240,
})

export type HumanLoopActivationConditionsEvaluationResults = Static<
  typeof HumanLoopActivationConditionsEvaluationResultsSchema
>

export const HumanLoopActivationOutputSchema = Type.Object(
  {
    HumanLoopArn: Type.Optional(
      Type.Intersect([
        HumanLoopArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the HumanLoop created.' }),
      ]),
    ),
    HumanLoopActivationReasons: Type.Optional(
      Type.Intersect([
        HumanLoopActivationReasonsSchema,
        Type.Any({ description: 'Shows if and why human review was needed.' }),
      ]),
    ),
    HumanLoopActivationConditionsEvaluationResults: Type.Optional(
      Type.Intersect([
        HumanLoopActivationConditionsEvaluationResultsSchema,
        Type.Any({
          description:
            'Shows the result of condition evaluations, including those conditions which activated a human review.',
        }),
      ]),
    ),
  },
  {
    ref: 'HumanLoopActivationOutput',
    description:
      'Shows the results of the human in the loop evaluation. If there is no HumanLoopArn, the input did not trigger human review.',
  },
)

export type HumanLoopActivationOutput = Static<typeof HumanLoopActivationOutputSchema>

export const DetectModerationLabelsResponseSchema = Type.Object(
  {
    ModerationLabels: Type.Optional(
      Type.Intersect([
        ModerationLabelsSchema,
        Type.Any({
          description:
            'Array of detected Moderation labels and the time, in milliseconds from the start of the video, they were detected.',
        }),
      ]),
    ),
    ModerationModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version number of the moderation detection model that was used to detect unsafe content.',
        }),
      ]),
    ),
    HumanLoopActivationOutput: Type.Optional(
      Type.Intersect([
        HumanLoopActivationOutputSchema,
        Type.Any({ description: 'Shows the results of the human in the loop evaluation.' }),
      ]),
    ),
  },
  { ref: 'DetectModerationLabelsResponse' },
)

export type DetectModerationLabelsResponse = Static<typeof DetectModerationLabelsResponseSchema>

export const HumanLoopNameSchema = Type.String({
  ref: 'HumanLoopName',
  pattern: '^[a-z0-9](-*[a-z0-9])*',
  minLength: 1,
  maxLength: 63,
})

export type HumanLoopName = Static<typeof HumanLoopNameSchema>

export const FlowDefinitionArnSchema = Type.String({ ref: 'FlowDefinitionArn', maxLength: 256 })

export type FlowDefinitionArn = Static<typeof FlowDefinitionArnSchema>

export const ContentClassifierSchema = Type.Union(
  [Type.Literal('FreeOfPersonallyIdentifiableInformation'), Type.Literal('FreeOfAdultContent')],
  { ref: 'ContentClassifier' },
)

export type ContentClassifier = Static<typeof ContentClassifierSchema>

export const ContentClassifiersSchema = Type.Array(ContentClassifierSchema, {
  ref: 'ContentClassifiers',
  maxItems: 256,
})

export type ContentClassifiers = Static<typeof ContentClassifiersSchema>

export const HumanLoopDataAttributesSchema = Type.Object(
  {
    ContentClassifiers: Type.Optional(
      Type.Intersect([
        ContentClassifiersSchema,
        Type.Any({
          description:
            'Sets whether the input image is free of personally identifiable information.',
        }),
      ]),
    ),
  },
  {
    ref: 'HumanLoopDataAttributes',
    description:
      'Allows you to set attributes of the image. Currently, you can declare an image as free of personally identifiable information.',
  },
)

export type HumanLoopDataAttributes = Static<typeof HumanLoopDataAttributesSchema>

export const HumanLoopConfigSchema = Type.Object(
  {
    HumanLoopName: Type.Intersect([
      HumanLoopNameSchema,
      Type.Any({
        description:
          'The name of the human review used for this image. This should be kept unique within a region.',
      }),
    ]),
    FlowDefinitionArn: Type.Intersect([
      FlowDefinitionArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the flow definition. You can create a flow definition by using the Amazon Sagemaker <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/API_CreateFlowDefinition.html">CreateFlowDefinition</a> Operation. ',
      }),
    ]),
    DataAttributes: Type.Optional(
      Type.Intersect([
        HumanLoopDataAttributesSchema,
        Type.Any({ description: 'Sets attributes of the input data.' }),
      ]),
    ),
  },
  {
    ref: 'HumanLoopConfig',
    description:
      'Sets up the flow definition the image will be sent to if one of the conditions is met. You can also set certain attributes of the image before review.',
  },
)

export type HumanLoopConfig = Static<typeof HumanLoopConfigSchema>

export const DetectModerationLabelsRequestSchema = Type.Object(
  {
    Image: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
    ]),
    MinConfidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            "<p>Specifies the minimum confidence level for the labels to return. Amazon Rekognition doesn't return any labels with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinConfidence</code>, the operation returns labels with confidence values greater than or equal to 50 percent.</p>",
        }),
      ]),
    ),
    HumanLoopConfig: Type.Optional(
      Type.Intersect([
        HumanLoopConfigSchema,
        Type.Any({
          description:
            'Sets up the configuration for human evaluation, including the FlowDefinition the image will be sent to.',
        }),
      ]),
    ),
  },
  { ref: 'DetectModerationLabelsRequest' },
)

export type DetectModerationLabelsRequest = Static<typeof DetectModerationLabelsRequestSchema>

export const HumanLoopQuotaExceededExceptionSchema = Type.Any({
  ref: 'HumanLoopQuotaExceededException',
})

export type HumanLoopQuotaExceededException = Static<typeof HumanLoopQuotaExceededExceptionSchema>

export const BodyPartSchema = Type.Union(
  [
    Type.Literal('FACE'),
    Type.Literal('HEAD'),
    Type.Literal('LEFT_HAND'),
    Type.Literal('RIGHT_HAND'),
  ],
  { ref: 'BodyPart' },
)

export type BodyPart = Static<typeof BodyPartSchema>

export const ProtectiveEquipmentTypeSchema = Type.Union(
  [Type.Literal('FACE_COVER'), Type.Literal('HAND_COVER'), Type.Literal('HEAD_COVER')],
  { ref: 'ProtectiveEquipmentType' },
)

export type ProtectiveEquipmentType = Static<typeof ProtectiveEquipmentTypeSchema>

export const CoversBodyPartSchema = Type.Object(
  {
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence that Amazon Rekognition has in the value of <code>Value</code>.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'True if the PPE covers the corresponding body part, otherwise false.',
        }),
      ]),
    ),
  },
  {
    ref: 'CoversBodyPart',
    description:
      'Information about an item of Personal Protective Equipment covering a corresponding body part. For more information, see <a>DetectProtectiveEquipment</a>.',
  },
)

export type CoversBodyPart = Static<typeof CoversBodyPartSchema>

export const EquipmentDetectionSchema = Type.Object(
  {
    BoundingBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({ description: 'A bounding box surrounding the item of detected PPE.' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence that Amazon Rekognition has that the bounding box (<code>BoundingBox</code>) contains an item of PPE.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ProtectiveEquipmentTypeSchema,
        Type.Any({ description: 'The type of detected PPE.' }),
      ]),
    ),
    CoversBodyPart: Type.Optional(
      Type.Intersect([
        CoversBodyPartSchema,
        Type.Any({ description: 'Information about the body part covered by the detected PPE.' }),
      ]),
    ),
  },
  {
    ref: 'EquipmentDetection',
    description:
      'Information about an item of Personal Protective Equipment (PPE) detected by <a>DetectProtectiveEquipment</a>. For more information, see <a>DetectProtectiveEquipment</a>.',
  },
)

export type EquipmentDetection = Static<typeof EquipmentDetectionSchema>

export const EquipmentDetectionsSchema = Type.Array(EquipmentDetectionSchema, {
  ref: 'EquipmentDetections',
})

export type EquipmentDetections = Static<typeof EquipmentDetectionsSchema>

export const ProtectiveEquipmentBodyPartSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([BodyPartSchema, Type.Any({ description: 'The detected body part.' })]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence that Amazon Rekognition has in the detection accuracy of the detected body part. ',
        }),
      ]),
    ),
    EquipmentDetections: Type.Optional(
      Type.Intersect([
        EquipmentDetectionsSchema,
        Type.Any({
          description:
            'An array of Personal Protective Equipment items detected around a body part.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProtectiveEquipmentBodyPart',
    description:
      'Information about a body part detected by <a>DetectProtectiveEquipment</a> that contains PPE. An array of <code>ProtectiveEquipmentBodyPart</code> objects is returned for each person detected by <code>DetectProtectiveEquipment</code>. ',
  },
)

export type ProtectiveEquipmentBodyPart = Static<typeof ProtectiveEquipmentBodyPartSchema>

export const BodyPartsSchema = Type.Array(ProtectiveEquipmentBodyPartSchema, { ref: 'BodyParts' })

export type BodyParts = Static<typeof BodyPartsSchema>

export const ProtectiveEquipmentPersonSchema = Type.Object(
  {
    BodyParts: Type.Optional(
      Type.Intersect([
        BodyPartsSchema,
        Type.Any({
          description:
            "An array of body parts detected on a person's body (including body parts without PPE). ",
        }),
      ]),
    ),
    BoundingBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({ description: 'A bounding box around the detected person.' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence that Amazon Rekognition has that the bounding box contains a person.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            'The identifier for the detected person. The identifier is only unique for a single call to <code>DetectProtectiveEquipment</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProtectiveEquipmentPerson',
    description:
      'A person detected by a call to <a>DetectProtectiveEquipment</a>. The API returns all persons detected in the input image in an array of <code>ProtectiveEquipmentPerson</code> objects.',
  },
)

export type ProtectiveEquipmentPerson = Static<typeof ProtectiveEquipmentPersonSchema>

export const ProtectiveEquipmentPersonsSchema = Type.Array(ProtectiveEquipmentPersonSchema, {
  ref: 'ProtectiveEquipmentPersons',
})

export type ProtectiveEquipmentPersons = Static<typeof ProtectiveEquipmentPersonsSchema>

export const ProtectiveEquipmentPersonIdsSchema = Type.Array(UIntegerSchema, {
  ref: 'ProtectiveEquipmentPersonIds',
})

export type ProtectiveEquipmentPersonIds = Static<typeof ProtectiveEquipmentPersonIdsSchema>

export const ProtectiveEquipmentSummarySchema = Type.Object(
  {
    PersonsWithRequiredEquipment: Type.Optional(
      Type.Intersect([
        ProtectiveEquipmentPersonIdsSchema,
        Type.Any({
          description:
            'An array of IDs for persons who are wearing detected personal protective equipment. ',
        }),
      ]),
    ),
    PersonsWithoutRequiredEquipment: Type.Optional(
      Type.Intersect([
        ProtectiveEquipmentPersonIdsSchema,
        Type.Any({
          description:
            'An array of IDs for persons who are not wearing all of the types of PPE specified in the <code>RequiredEquipmentTypes</code> field of the detected personal protective equipment. ',
        }),
      ]),
    ),
    PersonsIndeterminate: Type.Optional(
      Type.Intersect([
        ProtectiveEquipmentPersonIdsSchema,
        Type.Any({
          description:
            'An array of IDs for persons where it was not possible to determine if they are wearing personal protective equipment. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProtectiveEquipmentSummary',
    description:
      '<p>Summary information for required items of personal protective equipment (PPE) detected on persons by a call to <a>DetectProtectiveEquipment</a>. You specify the required type of PPE in the <code>SummarizationAttributes</code> (<a>ProtectiveEquipmentSummarizationAttributes</a>) input parameter. The summary includes which persons were detected wearing the required personal protective equipment (<code>PersonsWithRequiredEquipment</code>), which persons were detected as not wearing the required PPE (<code>PersonsWithoutRequiredEquipment</code>), and the persons in which a determination could not be made (<code>PersonsIndeterminate</code>).</p> <p>To get a total for each category, use the size of the field array. For example, to find out how many people were detected as wearing the specified PPE, use the size of the <code>PersonsWithRequiredEquipment</code> array. If you want to find out more about a person, such as the location (<a>BoundingBox</a>) of the person on the image, use the person ID in each array element. Each person ID matches the ID field of a <a>ProtectiveEquipmentPerson</a> object returned in the <code>Persons</code> array by <code>DetectProtectiveEquipment</code>.</p>',
  },
)

export type ProtectiveEquipmentSummary = Static<typeof ProtectiveEquipmentSummarySchema>

export const DetectProtectiveEquipmentResponseSchema = Type.Object(
  {
    ProtectiveEquipmentModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version number of the PPE detection model used to detect PPE in the image.',
        }),
      ]),
    ),
    Persons: Type.Optional(
      Type.Intersect([
        ProtectiveEquipmentPersonsSchema,
        Type.Any({
          description:
            'An array of persons detected in the image (including persons not wearing PPE).',
        }),
      ]),
    ),
    Summary: Type.Optional(
      Type.Intersect([
        ProtectiveEquipmentSummarySchema,
        Type.Any({
          description:
            'Summary information for the types of PPE specified in the <code>SummarizationAttributes</code> input parameter.',
        }),
      ]),
    ),
  },
  { ref: 'DetectProtectiveEquipmentResponse' },
)

export type DetectProtectiveEquipmentResponse = Static<
  typeof DetectProtectiveEquipmentResponseSchema
>

export const ProtectiveEquipmentTypesSchema = Type.Array(ProtectiveEquipmentTypeSchema, {
  ref: 'ProtectiveEquipmentTypes',
})

export type ProtectiveEquipmentTypes = Static<typeof ProtectiveEquipmentTypesSchema>

export const ProtectiveEquipmentSummarizationAttributesSchema = Type.Object(
  {
    MinConfidence: Type.Intersect([
      PercentSchema,
      Type.Any({
        description:
          "<p>The minimum confidence level for which you want summary information. The confidence level applies to person detection, body part detection, equipment detection, and body part coverage. Amazon Rekognition doesn't return summary information with a confidence than this specified value. There isn't a default value.</p> <p>Specify a <code>MinConfidence</code> value that is between 50-100% as <code>DetectProtectiveEquipment</code> returns predictions only where the detection confidence is between 50% - 100%. If you specify a value that is less than 50%, the results are the same specifying a value of 50%.</p> <p> </p>",
      }),
    ]),
    RequiredEquipmentTypes: Type.Intersect([
      ProtectiveEquipmentTypesSchema,
      Type.Any({
        description:
          "An array of personal protective equipment types for which you want summary information. If a person is detected wearing a required requipment type, the person's ID is added to the <code>PersonsWithRequiredEquipment</code> array field returned in <a>ProtectiveEquipmentSummary</a> by <code>DetectProtectiveEquipment</code>. ",
      }),
    ]),
  },
  {
    ref: 'ProtectiveEquipmentSummarizationAttributes',
    description:
      'Specifies summary attributes to return from a call to <a>DetectProtectiveEquipment</a>. You can specify which types of PPE to summarize. You can also specify a minimum confidence value for detections. Summary information is returned in the <code>Summary</code> (<a>ProtectiveEquipmentSummary</a>) field of the response from <code>DetectProtectiveEquipment</code>. The summary includes which persons in an image were detected wearing the requested types of person protective equipment (PPE), which persons were detected as not wearing PPE, and the persons in which a determination could not be made. For more information, see <a>ProtectiveEquipmentSummary</a>.',
  },
)

export type ProtectiveEquipmentSummarizationAttributes = Static<
  typeof ProtectiveEquipmentSummarizationAttributesSchema
>

export const DetectProtectiveEquipmentRequestSchema = Type.Object(
  {
    Image: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          'The image in which you want to detect PPE on detected persons. The image can be passed as image bytes or you can reference an image stored in an Amazon S3 bucket. ',
      }),
    ]),
    SummarizationAttributes: Type.Optional(
      Type.Intersect([
        ProtectiveEquipmentSummarizationAttributesSchema,
        Type.Any({ description: 'An array of PPE types that you want to summarize.' }),
      ]),
    ),
  },
  { ref: 'DetectProtectiveEquipmentRequest' },
)

export type DetectProtectiveEquipmentRequest = Static<typeof DetectProtectiveEquipmentRequestSchema>

export const TextTypesSchema = Type.Union([Type.Literal('LINE'), Type.Literal('WORD')], {
  ref: 'TextTypes',
})

export type TextTypes = Static<typeof TextTypesSchema>

export const TextDetectionSchema = Type.Object(
  {
    DetectedText: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The word or line of text recognized by Amazon Rekognition. ' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TextTypesSchema,
        Type.Any({ description: 'The type of text that was detected.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            'The identifier for the detected text. The identifier is only unique for a single call to <code>DetectText</code>. ',
        }),
      ]),
    ),
    ParentId: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            'The Parent identifier for the detected text identified by the value of <code>ID</code>. If the type of detected text is <code>LINE</code>, the value of <code>ParentId</code> is <code>Null</code>. ',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence that Amazon Rekognition has in the accuracy of the detected text and the accuracy of the geometry points around the detected text.',
        }),
      ]),
    ),
    Geometry: Type.Optional(
      Type.Intersect([
        GeometrySchema,
        Type.Any({
          description:
            'The location of the detected text on the image. Includes an axis aligned coarse bounding box surrounding the text and a finer grain polygon for more accurate spatial information.',
        }),
      ]),
    ),
  },
  {
    ref: 'TextDetection',
    description:
      '<p>Information about a word or line of text detected by <a>DetectText</a>.</p> <p>The <code>DetectedText</code> field contains the text that Amazon Rekognition detected in the image. </p> <p>Every word and line has an identifier (<code>Id</code>). Each word belongs to a line and has a parent identifier (<code>ParentId</code>) that identifies the line of text in which the word appears. The word <code>Id</code> is also an index for the word within a line of words. </p> <p>For more information, see Detecting text in the Amazon Rekognition Developer Guide.</p>',
  },
)

export type TextDetection = Static<typeof TextDetectionSchema>

export const TextDetectionListSchema = Type.Array(TextDetectionSchema, { ref: 'TextDetectionList' })

export type TextDetectionList = Static<typeof TextDetectionListSchema>

export const DetectTextResponseSchema = Type.Object(
  {
    TextDetections: Type.Optional(
      Type.Intersect([
        TextDetectionListSchema,
        Type.Any({ description: 'An array of text that was detected in the input image.' }),
      ]),
    ),
    TextModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The model version used to detect text.' }),
      ]),
    ),
  },
  { ref: 'DetectTextResponse' },
)

export type DetectTextResponse = Static<typeof DetectTextResponseSchema>

export const BoundingBoxHeightSchema = Type.Number({
  ref: 'BoundingBoxHeight',
  minimum: 0,
  maximum: 1,
})

export type BoundingBoxHeight = Static<typeof BoundingBoxHeightSchema>

export const BoundingBoxWidthSchema = Type.Number({
  ref: 'BoundingBoxWidth',
  minimum: 0,
  maximum: 1,
})

export type BoundingBoxWidth = Static<typeof BoundingBoxWidthSchema>

export const DetectionFilterSchema = Type.Object(
  {
    MinConfidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'Sets the confidence of word detection. Words with detection confidence below this will be excluded from the result. Values should be between 0 and 100. The default MinConfidence is 80.',
        }),
      ]),
    ),
    MinBoundingBoxHeight: Type.Optional(
      Type.Intersect([
        BoundingBoxHeightSchema,
        Type.Any({
          description:
            'Sets the minimum height of the word bounding box. Words with bounding box heights lesser than this value will be excluded from the result. Value is relative to the video frame height.',
        }),
      ]),
    ),
    MinBoundingBoxWidth: Type.Optional(
      Type.Intersect([
        BoundingBoxWidthSchema,
        Type.Any({
          description:
            'Sets the minimum width of the word bounding box. Words with bounding boxes widths lesser than this value will be excluded from the result. Value is relative to the video frame width.',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectionFilter',
    description:
      'A set of parameters that allow you to filter out certain results from your returned results.',
  },
)

export type DetectionFilter = Static<typeof DetectionFilterSchema>

export const DetectTextFiltersSchema = Type.Object(
  {
    WordFilter: Type.Optional(DetectionFilterSchema),
    RegionsOfInterest: Type.Optional(
      Type.Intersect([
        RegionsOfInterestSchema,
        Type.Any({
          description:
            ' A Filter focusing on a certain area of the image. Uses a <code>BoundingBox</code> object to set the region of the image.',
        }),
      ]),
    ),
  },
  {
    ref: 'DetectTextFilters',
    description:
      'A set of optional parameters that you can use to set the criteria that the text must meet to be included in your response. <code>WordFilter</code> looks at a word’s height, width, and minimum confidence. <code>RegionOfInterest</code> lets you set a specific region of the image to look for text in. ',
  },
)

export type DetectTextFilters = Static<typeof DetectTextFiltersSchema>

export const DetectTextRequestSchema = Type.Object(
  {
    Image: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          "<p>The input image as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Rekognition operations, you can't pass image bytes. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>",
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        DetectTextFiltersSchema,
        Type.Any({
          description:
            'Optional parameters that let you set the criteria that the text must meet to be included in your response.',
        }),
      ]),
    ),
  },
  { ref: 'DetectTextRequest' },
)

export type DetectTextRequest = Static<typeof DetectTextRequestSchema>

export const DisassociatedFaceSchema = Type.Object(
  {
    FaceId: Type.Optional(
      Type.Intersect([
        FaceIdSchema,
        Type.Any({ description: 'Unique identifier assigned to the face.' }),
      ]),
    ),
  },
  {
    ref: 'DisassociatedFace',
    description:
      'Provides face metadata for the faces that are disassociated from a specific UserID.',
  },
)

export type DisassociatedFace = Static<typeof DisassociatedFaceSchema>

export const DisassociatedFacesListSchema = Type.Array(DisassociatedFaceSchema, {
  ref: 'DisassociatedFacesList',
  minItems: 0,
  maxItems: 100,
})

export type DisassociatedFacesList = Static<typeof DisassociatedFacesListSchema>

export const UnsuccessfulFaceDisassociationReasonSchema = Type.Union(
  [Type.Literal('FACE_NOT_FOUND'), Type.Literal('ASSOCIATED_TO_A_DIFFERENT_USER')],
  { ref: 'UnsuccessfulFaceDisassociationReason' },
)

export type UnsuccessfulFaceDisassociationReason = Static<
  typeof UnsuccessfulFaceDisassociationReasonSchema
>

export const UnsuccessfulFaceDisassociationReasonsSchema = Type.Array(
  UnsuccessfulFaceDisassociationReasonSchema,
  { ref: 'UnsuccessfulFaceDisassociationReasons' },
)

export type UnsuccessfulFaceDisassociationReasons = Static<
  typeof UnsuccessfulFaceDisassociationReasonsSchema
>

export const UnsuccessfulFaceDisassociationSchema = Type.Object(
  {
    FaceId: Type.Optional(
      Type.Intersect([
        FaceIdSchema,
        Type.Any({ description: 'A unique identifier assigned to the face. ' }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'A provided ID for the UserID. Unique within the collection. ' }),
      ]),
    ),
    Reasons: Type.Optional(
      Type.Intersect([
        UnsuccessfulFaceDisassociationReasonsSchema,
        Type.Any({ description: 'The reason why the deletion was unsuccessful. ' }),
      ]),
    ),
  },
  {
    ref: 'UnsuccessfulFaceDisassociation',
    description:
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully disassociated.',
  },
)

export type UnsuccessfulFaceDisassociation = Static<typeof UnsuccessfulFaceDisassociationSchema>

export const UnsuccessfulFaceDisassociationListSchema = Type.Array(
  UnsuccessfulFaceDisassociationSchema,
  { ref: 'UnsuccessfulFaceDisassociationList', minItems: 0, maxItems: 500 },
)

export type UnsuccessfulFaceDisassociationList = Static<
  typeof UnsuccessfulFaceDisassociationListSchema
>

export const DisassociateFacesResponseSchema = Type.Object(
  {
    DisassociatedFaces: Type.Optional(
      Type.Intersect([
        DisassociatedFacesListSchema,
        Type.Any({
          description:
            'An array of DissociatedFace objects containing FaceIds that are successfully disassociated with the UserID is returned. Returned if the DisassociatedFaces action is successful.',
        }),
      ]),
    ),
    UnsuccessfulFaceDisassociations: Type.Optional(
      Type.Intersect([
        UnsuccessfulFaceDisassociationListSchema,
        Type.Any({
          description:
            'An array of UnsuccessfulDisassociation objects containing FaceIds that are not successfully associated, along with the reasons for the failure to associate. Returned if the DisassociateFaces action is successful.',
        }),
      ]),
    ),
    UserStatus: Type.Optional(
      Type.Intersect([
        UserStatusSchema,
        Type.Any({
          description:
            'The status of an update made to a User. Reflects if the User has been updated for every requested change.',
        }),
      ]),
    ),
  },
  {
    ref: 'DisassociateFacesResponse',
    examples: [
      {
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
    ],
  },
)

export type DisassociateFacesResponse = Static<typeof DisassociateFacesResponseSchema>

export const DisassociateFacesRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'The ID of an existing collection containing the UserID.' }),
    ]),
    UserId: Type.Intersect([
      UserIdSchema,
      Type.Any({ description: 'ID for the existing UserID.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the request to <code>DisassociateFaces</code>. If you use the same token with multiple <code>DisassociateFaces</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
        }),
      ]),
    ),
    FaceIds: Type.Intersect([
      UserFaceIdListSchema,
      Type.Any({ description: 'An array of face IDs to disassociate from the UserID. ' }),
    ]),
  },
  { ref: 'DisassociateFacesRequest' },
)

export type DisassociateFacesRequest = Static<typeof DisassociateFacesRequestSchema>

export const DistributeDatasetEntriesResponseSchema = Type.Object(
  {},
  { ref: 'DistributeDatasetEntriesResponse', examples: [{}] },
)

export type DistributeDatasetEntriesResponse = Static<typeof DistributeDatasetEntriesResponseSchema>

export const DistributeDatasetSchema = Type.Object(
  {
    Arn: Type.Intersect([
      DatasetArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the dataset that you want to use. ',
      }),
    ]),
  },
  {
    ref: 'DistributeDataset',
    description:
      ' A training dataset or a test dataset used in a dataset distribution operation. For more information, see <a>DistributeDatasetEntries</a>. ',
  },
)

export type DistributeDataset = Static<typeof DistributeDatasetSchema>

export const DistributeDatasetMetadataListSchema = Type.Array(DistributeDatasetSchema, {
  ref: 'DistributeDatasetMetadataList',
  minItems: 2,
  maxItems: 2,
})

export type DistributeDatasetMetadataList = Static<typeof DistributeDatasetMetadataListSchema>

export const DistributeDatasetEntriesRequestSchema = Type.Object(
  {
    Datasets: Type.Intersect([
      DistributeDatasetMetadataListSchema,
      Type.Any({
        description:
          'The ARNS for the training dataset and test dataset that you want to use. The datasets must belong to the same project. The test dataset must be empty. ',
      }),
    ]),
  },
  { ref: 'DistributeDatasetEntriesRequest' },
)

export type DistributeDatasetEntriesRequest = Static<typeof DistributeDatasetEntriesRequestSchema>

export const UrlSchema = Type.String({ ref: 'Url' })

export type Url = Static<typeof UrlSchema>

export const UrlsSchema = Type.Array(UrlSchema, { ref: 'Urls', minItems: 0, maxItems: 255 })

export type Urls = Static<typeof UrlsSchema>

export const KnownGenderTypeSchema = Type.Union(
  [
    Type.Literal('Male'),
    Type.Literal('Female'),
    Type.Literal('Nonbinary'),
    Type.Literal('Unlisted'),
  ],
  {
    ref: 'KnownGenderType',
    description: 'A list of enum string of possible gender values that Celebrity returns.',
  },
)

export type KnownGenderType = Static<typeof KnownGenderTypeSchema>

export const KnownGenderSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        KnownGenderTypeSchema,
        Type.Any({ description: 'A string value of the KnownGender info about the Celebrity.' }),
      ]),
    ),
  },
  {
    ref: 'KnownGender',
    description:
      'The known gender identity for the celebrity that matches the provided ID. The known gender identity can be Male, Female, Nonbinary, or Unlisted.',
  },
)

export type KnownGender = Static<typeof KnownGenderSchema>

export const GetCelebrityInfoResponseSchema = Type.Object(
  {
    Urls: Type.Optional(
      Type.Intersect([
        UrlsSchema,
        Type.Any({
          description: 'An array of URLs pointing to additional celebrity information. ',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the celebrity.' })]),
    ),
    KnownGender: Type.Optional(
      Type.Intersect([
        KnownGenderSchema,
        Type.Any({ description: 'Retrieves the known gender for the celebrity.' }),
      ]),
    ),
  },
  { ref: 'GetCelebrityInfoResponse' },
)

export type GetCelebrityInfoResponse = Static<typeof GetCelebrityInfoResponseSchema>

export const RekognitionUniqueIdSchema = Type.String({
  ref: 'RekognitionUniqueId',
  pattern: '[0-9A-Za-z]*',
})

export type RekognitionUniqueId = Static<typeof RekognitionUniqueIdSchema>

export const GetCelebrityInfoRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      RekognitionUniqueIdSchema,
      Type.Any({
        description:
          'The ID for the celebrity. You get the celebrity ID from a call to the <a>RecognizeCelebrities</a> operation, which recognizes celebrities in an image. ',
      }),
    ]),
  },
  { ref: 'GetCelebrityInfoRequest' },
)

export type GetCelebrityInfoRequest = Static<typeof GetCelebrityInfoRequestSchema>

export const VideoJobStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
  { ref: 'VideoJobStatus' },
)

export type VideoJobStatus = Static<typeof VideoJobStatusSchema>

export const VideoColorRangeSchema = Type.Union([Type.Literal('FULL'), Type.Literal('LIMITED')], {
  ref: 'VideoColorRange',
})

export type VideoColorRange = Static<typeof VideoColorRangeSchema>

export const VideoMetadataSchema = Type.Object(
  {
    Codec: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Type of compression used in the analyzed video. ' }),
      ]),
    ),
    DurationMillis: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({ description: 'Length of the video in milliseconds.' }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Format of the analyzed video. Possible values are MP4, MOV and AVI. ',
        }),
      ]),
    ),
    FrameRate: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'Number of frames per second in the video.' }),
      ]),
    ),
    FrameHeight: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({ description: 'Vertical pixel dimension of the video.' }),
      ]),
    ),
    FrameWidth: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({ description: 'Horizontal pixel dimension of the video.' }),
      ]),
    ),
    ColorRange: Type.Optional(
      Type.Intersect([
        VideoColorRangeSchema,
        Type.Any({
          description:
            ' A description of the range of luminance values in a video, either LIMITED (16 to 235) or FULL (0 to 255). ',
        }),
      ]),
    ),
  },
  {
    ref: 'VideoMetadata',
    description:
      'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
  },
)

export type VideoMetadata = Static<typeof VideoMetadataSchema>

export const PaginationTokenSchema = Type.String({ ref: 'PaginationToken', maxLength: 255 })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const TimestampSchema = Type.Integer({ ref: 'Timestamp' })

export type Timestamp = Static<typeof TimestampSchema>

export const CelebrityDetailSchema = Type.Object(
  {
    Urls: Type.Optional(
      Type.Intersect([
        UrlsSchema,
        Type.Any({
          description: 'An array of URLs pointing to additional celebrity information. ',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the celebrity.' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        RekognitionUniqueIdSchema,
        Type.Any({ description: 'The unique identifier for the celebrity. ' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence, in percentage, that Amazon Rekognition has that the recognized face is the celebrity. ',
        }),
      ]),
    ),
    BoundingBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({ description: 'Bounding box around the body of a celebrity.' }),
      ]),
    ),
    Face: Type.Optional(
      Type.Intersect([
        FaceDetailSchema,
        Type.Any({ description: 'Face details for the recognized celebrity.' }),
      ]),
    ),
    KnownGender: Type.Optional(
      Type.Intersect([
        KnownGenderSchema,
        Type.Any({ description: 'Retrieves the known gender for the celebrity.' }),
      ]),
    ),
  },
  { ref: 'CelebrityDetail', description: 'Information about a recognized celebrity.' },
)

export type CelebrityDetail = Static<typeof CelebrityDetailSchema>

export const CelebrityRecognitionSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time, in milliseconds from the start of the video, that the celebrity was recognized. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the celebrity first appears.',
        }),
      ]),
    ),
    Celebrity: Type.Optional(
      Type.Intersect([
        CelebrityDetailSchema,
        Type.Any({ description: 'Information about a recognized celebrity.' }),
      ]),
    ),
  },
  {
    ref: 'CelebrityRecognition',
    description:
      'Information about a detected celebrity and the time the celebrity was detected in a stored video. For more information, see GetCelebrityRecognition in the Amazon Rekognition Developer Guide.',
  },
)

export type CelebrityRecognition = Static<typeof CelebrityRecognitionSchema>

export const CelebrityRecognitionsSchema = Type.Array(CelebrityRecognitionSchema, {
  ref: 'CelebrityRecognitions',
})

export type CelebrityRecognitions = Static<typeof CelebrityRecognitionsSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export type JobId = Static<typeof JobIdSchema>

export const VideoSchema = Type.Object(
  {
    S3Object: Type.Optional(
      Type.Intersect([
        S3ObjectSchema,
        Type.Any({ description: 'The Amazon S3 bucket name and file name for the video.' }),
      ]),
    ),
  },
  {
    ref: 'Video',
    description:
      'Video file stored in an Amazon S3 bucket. Amazon Rekognition video start operations such as <a>StartLabelDetection</a> use <code>Video</code> to specify a video for analysis. The supported file formats are .mp4, .mov and .avi.',
  },
)

export type Video = Static<typeof VideoSchema>

export const JobTagSchema = Type.String({
  ref: 'JobTag',
  pattern: '[a-zA-Z0-9_.\\-:+=\\/]+',
  minLength: 1,
  maxLength: 1024,
})

export type JobTag = Static<typeof JobTagSchema>

export const GetCelebrityRecognitionResponseSchema = Type.Object(
  {
    JobStatus: Type.Optional(
      Type.Intersect([
        VideoJobStatusSchema,
        Type.Any({ description: 'The current status of the celebrity recognition job.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
      ]),
    ),
    VideoMetadata: Type.Optional(
      Type.Intersect([
        VideoMetadataSchema,
        Type.Any({
          description:
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of celebrities.',
        }),
      ]),
    ),
    Celebrities: Type.Optional(
      Type.Intersect([
        CelebrityRecognitionsSchema,
        Type.Any({ description: 'Array of celebrities recognized in the video.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Job identifier for the celebrity recognition operation for which you want to obtain results. The job identifer is returned by an initial call to StartCelebrityRecognition.',
        }),
      ]),
    ),
    Video: Type.Optional(VideoSchema),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            'A job identifier specified in the call to StartCelebrityRecognition and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
      ]),
    ),
  },
  { ref: 'GetCelebrityRecognitionResponse' },
)

export type GetCelebrityRecognitionResponse = Static<typeof GetCelebrityRecognitionResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const CelebrityRecognitionSortBySchema = Type.Union(
  [Type.Literal('ID'), Type.Literal('TIMESTAMP')],
  { ref: 'CelebrityRecognitionSortBy' },
)

export type CelebrityRecognitionSortBy = Static<typeof CelebrityRecognitionSortBySchema>

export const GetCelebrityRecognitionRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'Job identifier for the required celebrity recognition analysis. You can get the job identifer from a call to <code>StartCelebrityRecognition</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more recognized celebrities to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of celebrities. ',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        CelebrityRecognitionSortBySchema,
        Type.Any({
          description:
            'Sort to use for celebrities returned in <code>Celebrities</code> field. Specify <code>ID</code> to sort by the celebrity identifier, specify <code>TIMESTAMP</code> to sort by the time the celebrity was recognized.',
        }),
      ]),
    ),
  },
  { ref: 'GetCelebrityRecognitionRequest' },
)

export type GetCelebrityRecognitionRequest = Static<typeof GetCelebrityRecognitionRequestSchema>

export const ContentModerationDetectionSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time, in milliseconds from the beginning of the video, that the content moderation label was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the moderated content first appears.',
        }),
      ]),
    ),
    ModerationLabel: Type.Optional(
      Type.Intersect([
        ModerationLabelSchema,
        Type.Any({ description: 'The content moderation label detected by in the stored video.' }),
      ]),
    ),
    StartTimestampMillis: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            'The time in milliseconds defining the start of the timeline segment containing a continuously detected moderation label.',
        }),
      ]),
    ),
    EndTimestampMillis: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            ' The time in milliseconds defining the end of the timeline segment containing a continuously detected moderation label. ',
        }),
      ]),
    ),
    DurationMillis: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            ' The time duration of a segment in milliseconds, I.e. time elapsed from StartTimestampMillis to EndTimestampMillis. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ContentModerationDetection',
    description:
      'Information about an inappropriate, unwanted, or offensive content label detection in a stored video.',
  },
)

export type ContentModerationDetection = Static<typeof ContentModerationDetectionSchema>

export const ContentModerationDetectionsSchema = Type.Array(ContentModerationDetectionSchema, {
  ref: 'ContentModerationDetections',
})

export type ContentModerationDetections = Static<typeof ContentModerationDetectionsSchema>

export const ContentModerationSortBySchema = Type.Union(
  [Type.Literal('NAME'), Type.Literal('TIMESTAMP')],
  { ref: 'ContentModerationSortBy' },
)

export type ContentModerationSortBy = Static<typeof ContentModerationSortBySchema>

export const ContentModerationAggregateBySchema = Type.Union(
  [Type.Literal('TIMESTAMPS'), Type.Literal('SEGMENTS')],
  { ref: 'ContentModerationAggregateBy' },
)

export type ContentModerationAggregateBy = Static<typeof ContentModerationAggregateBySchema>

export const GetContentModerationRequestMetadataSchema = Type.Object(
  {
    SortBy: Type.Optional(
      Type.Intersect([
        ContentModerationSortBySchema,
        Type.Any({ description: 'The sorting method chosen for a GetContentModeration request.' }),
      ]),
    ),
    AggregateBy: Type.Optional(
      Type.Intersect([
        ContentModerationAggregateBySchema,
        Type.Any({
          description: 'The aggregation method chosen for a GetContentModeration request.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetContentModerationRequestMetadata',
    description:
      'Contains metadata about a content moderation request, including the SortBy and AggregateBy options.',
  },
)

export type GetContentModerationRequestMetadata = Static<
  typeof GetContentModerationRequestMetadataSchema
>

export const GetContentModerationResponseSchema = Type.Object(
  {
    JobStatus: Type.Optional(
      Type.Intersect([
        VideoJobStatusSchema,
        Type.Any({ description: 'The current status of the content moderation analysis job.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
      ]),
    ),
    VideoMetadata: Type.Optional(
      Type.Intersect([
        VideoMetadataSchema,
        Type.Any({
          description:
            'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from <code>GetContentModeration</code>. ',
        }),
      ]),
    ),
    ModerationLabels: Type.Optional(
      Type.Intersect([
        ContentModerationDetectionsSchema,
        Type.Any({
          description:
            'The detected inappropriate, unwanted, or offensive content moderation labels and the time(s) they were detected.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of content moderation labels. ',
        }),
      ]),
    ),
    ModerationModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version number of the moderation detection model that was used to detect inappropriate, unwanted, or offensive content.',
        }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Job identifier for the content moderation operation for which you want to obtain results. The job identifer is returned by an initial call to StartContentModeration.',
        }),
      ]),
    ),
    Video: Type.Optional(VideoSchema),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            'A job identifier specified in the call to StartContentModeration and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
      ]),
    ),
    GetRequestMetadata: Type.Optional(
      Type.Intersect([
        GetContentModerationRequestMetadataSchema,
        Type.Any({
          description:
            'Information about the paramters used when getting a response. Includes information on aggregation and sorting methods.',
        }),
      ]),
    ),
  },
  { ref: 'GetContentModerationResponse' },
)

export type GetContentModerationResponse = Static<typeof GetContentModerationResponseSchema>

export const GetContentModerationRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier for the inappropriate, unwanted, or offensive content moderation job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetContentModeration</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Rekognition returns a pagination token in the response. You can use this pagination token to retrieve the next set of content moderation labels.',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        ContentModerationSortBySchema,
        Type.Any({
          description:
            'Sort to use for elements in the <code>ModerationLabelDetections</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time labels are detected. Use <code>NAME</code> to alphabetically group elements for a label together. Within each label group, the array element are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
        }),
      ]),
    ),
    AggregateBy: Type.Optional(
      Type.Intersect([
        ContentModerationAggregateBySchema,
        Type.Any({
          description:
            'Defines how to aggregate results of the StartContentModeration request. Default aggregation option is TIMESTAMPS. SEGMENTS mode aggregates moderation labels over time.',
        }),
      ]),
    ),
  },
  { ref: 'GetContentModerationRequest' },
)

export type GetContentModerationRequest = Static<typeof GetContentModerationRequestSchema>

export const FaceDetectionSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time, in milliseconds from the start of the video, that the face was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the face first appears.',
        }),
      ]),
    ),
    Face: Type.Optional(
      Type.Intersect([
        FaceDetailSchema,
        Type.Any({ description: 'The face properties for the detected face.' }),
      ]),
    ),
  },
  {
    ref: 'FaceDetection',
    description:
      'Information about a face detected in a video analysis request and the time the face was detected in the video. ',
  },
)

export type FaceDetection = Static<typeof FaceDetectionSchema>

export const FaceDetectionsSchema = Type.Array(FaceDetectionSchema, { ref: 'FaceDetections' })

export type FaceDetections = Static<typeof FaceDetectionsSchema>

export const GetFaceDetectionResponseSchema = Type.Object(
  {
    JobStatus: Type.Optional(
      Type.Intersect([
        VideoJobStatusSchema,
        Type.Any({ description: 'The current status of the face detection job.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
      ]),
    ),
    VideoMetadata: Type.Optional(
      Type.Intersect([
        VideoMetadataSchema,
        Type.Any({
          description:
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of faces. ',
        }),
      ]),
    ),
    Faces: Type.Optional(
      Type.Intersect([
        FaceDetectionsSchema,
        Type.Any({
          description:
            "An array of faces detected in the video. Each element contains a detected face's details and the time, in milliseconds from the start of the video, the face was detected. ",
        }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Job identifier for the face detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartFaceDetection.',
        }),
      ]),
    ),
    Video: Type.Optional(VideoSchema),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            'A job identifier specified in the call to StartFaceDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
      ]),
    ),
  },
  { ref: 'GetFaceDetectionResponse' },
)

export type GetFaceDetectionResponse = Static<typeof GetFaceDetectionResponseSchema>

export const GetFaceDetectionRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'Unique identifier for the face detection job. The <code>JobId</code> is returned from <code>StartFaceDetection</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there are more faces to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of faces.',
        }),
      ]),
    ),
  },
  { ref: 'GetFaceDetectionRequest' },
)

export type GetFaceDetectionRequest = Static<typeof GetFaceDetectionRequestSchema>

export const LivenessSessionStatusSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('EXPIRED'),
  ],
  { ref: 'LivenessSessionStatus' },
)

export type LivenessSessionStatus = Static<typeof LivenessSessionStatusSchema>

export const LivenessImageBlobSchema = Type.String({
  ref: 'LivenessImageBlob',
  minLength: 1,
  maxLength: 204800,
})

export type LivenessImageBlob = Static<typeof LivenessImageBlobSchema>

export const AuditImageSchema = Type.Object(
  {
    Bytes: Type.Optional(
      Type.Intersect([
        LivenessImageBlobSchema,
        Type.Any({
          description:
            'The Base64-encoded bytes representing an image selected from the Face Liveness video and returned for audit purposes.',
        }),
      ]),
    ),
    S3Object: Type.Optional(S3ObjectSchema),
    BoundingBox: Type.Optional(BoundingBoxSchema),
  },
  {
    ref: 'AuditImage',
    description:
      'An image that is picked from the Face Liveness video and returned for audit trail purposes, returned as Base64-encoded bytes.',
  },
)

export type AuditImage = Static<typeof AuditImageSchema>

export const AuditImagesSchema = Type.Array(AuditImageSchema, { ref: 'AuditImages' })

export type AuditImages = Static<typeof AuditImagesSchema>

export const GetFaceLivenessSessionResultsResponseSchema = Type.Object(
  {
    SessionId: Type.Intersect([
      LivenessSessionIdSchema,
      Type.Any({ description: 'The sessionId for which this request was called.' }),
    ]),
    Status: Type.Intersect([
      LivenessSessionStatusSchema,
      Type.Any({
        description:
          'Represents a status corresponding to the state of the session. Possible statuses are: CREATED, IN_PROGRESS, SUCCEEDED, FAILED, EXPIRED.',
      }),
    ]),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'Probabalistic confidence score for if the person in the given video was live, represented as a float value between 0 to 100.',
        }),
      ]),
    ),
    ReferenceImage: Type.Optional(
      Type.Intersect([
        AuditImageSchema,
        Type.Any({
          description:
            "A high-quality image from the Face Liveness video that can be used for face comparison or search. It includes a bounding box of the face and the Base64-encoded bytes that return an image. If the CreateFaceLivenessSession request included an OutputConfig argument, the image will be uploaded to an S3Object specified in the output configuration. In case the reference image is not returned, it's recommended to retry the Liveness check.",
        }),
      ]),
    ),
    AuditImages: Type.Optional(
      Type.Intersect([
        AuditImagesSchema,
        Type.Any({
          description:
            'A set of images from the Face Liveness video that can be used for audit purposes. It includes a bounding box of the face and the Base64-encoded bytes that return an image. If the CreateFaceLivenessSession request included an OutputConfig argument, the image will be uploaded to an S3Object specified in the output configuration. If no Amazon S3 bucket is defined, raw bytes are sent instead.',
        }),
      ]),
    ),
  },
  { ref: 'GetFaceLivenessSessionResultsResponse' },
)

export type GetFaceLivenessSessionResultsResponse = Static<
  typeof GetFaceLivenessSessionResultsResponseSchema
>

export const GetFaceLivenessSessionResultsRequestSchema = Type.Object(
  {
    SessionId: Type.Intersect([
      LivenessSessionIdSchema,
      Type.Any({
        description:
          'A unique 128-bit UUID. This is used to uniquely identify the session and also acts as an idempotency token for all operations associated with the session.',
      }),
    ]),
  },
  { ref: 'GetFaceLivenessSessionResultsRequest' },
)

export type GetFaceLivenessSessionResultsRequest = Static<
  typeof GetFaceLivenessSessionResultsRequestSchema
>

export const SessionNotFoundExceptionSchema = Type.Any({ ref: 'SessionNotFoundException' })

export type SessionNotFoundException = Static<typeof SessionNotFoundExceptionSchema>

export const PersonIndexSchema = Type.Integer({ ref: 'PersonIndex' })

export type PersonIndex = Static<typeof PersonIndexSchema>

export const PersonDetailSchema = Type.Object(
  {
    Index: Type.Optional(
      Type.Intersect([
        PersonIndexSchema,
        Type.Any({
          description:
            'Identifier for the person detected person within a video. Use to keep track of the person throughout the video. The identifier is not stored by Amazon Rekognition.',
        }),
      ]),
    ),
    BoundingBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({ description: 'Bounding box around the detected person.' }),
      ]),
    ),
    Face: Type.Optional(
      Type.Intersect([
        FaceDetailSchema,
        Type.Any({ description: 'Face details for the detected person.' }),
      ]),
    ),
  },
  {
    ref: 'PersonDetail',
    description: 'Details about a person detected in a video analysis request.',
  },
)

export type PersonDetail = Static<typeof PersonDetailSchema>

export const ImageIdSchema = Type.String({
  ref: 'ImageId',
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})

export type ImageId = Static<typeof ImageIdSchema>

export const ExternalImageIdSchema = Type.String({
  ref: 'ExternalImageId',
  pattern: '[a-zA-Z0-9_.\\-:]+',
  minLength: 1,
  maxLength: 255,
})

export type ExternalImageId = Static<typeof ExternalImageIdSchema>

export const IndexFacesModelVersionSchema = Type.String({
  ref: 'IndexFacesModelVersion',
  pattern: '[0-9\\.]+',
})

export type IndexFacesModelVersion = Static<typeof IndexFacesModelVersionSchema>

export const FaceSchema = Type.Object(
  {
    FaceId: Type.Optional(
      Type.Intersect([
        FaceIdSchema,
        Type.Any({ description: 'Unique identifier that Amazon Rekognition assigns to the face.' }),
      ]),
    ),
    BoundingBox: Type.Optional(
      Type.Intersect([BoundingBoxSchema, Type.Any({ description: 'Bounding box of the face.' })]),
    ),
    ImageId: Type.Optional(
      Type.Intersect([
        ImageIdSchema,
        Type.Any({
          description: 'Unique identifier that Amazon Rekognition assigns to the input image.',
        }),
      ]),
    ),
    ExternalImageId: Type.Optional(
      Type.Intersect([
        ExternalImageIdSchema,
        Type.Any({
          description: 'Identifier that you assign to all the faces in the input image.',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'Confidence level that the bounding box contains a face (and not a different object such as a tree).',
        }),
      ]),
    ),
    IndexFacesModelVersion: Type.Optional(
      Type.Intersect([
        IndexFacesModelVersionSchema,
        Type.Any({
          description:
            ' The version of the face detect and storage model that was used when indexing the face vector. ',
        }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'Unique identifier assigned to the user.' }),
      ]),
    ),
  },
  {
    ref: 'Face',
    description:
      'Describes the face properties such as the bounding box, face ID, image ID of the input image, and external image ID that you assigned. ',
  },
)

export type Face = Static<typeof FaceSchema>

export const FaceMatchSchema = Type.Object(
  {
    Similarity: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({ description: 'Confidence in the match of this face with the input face.' }),
      ]),
    ),
    Face: Type.Optional(
      Type.Intersect([
        FaceSchema,
        Type.Any({
          description:
            'Describes the face properties such as the bounding box, face ID, image ID of the source image, and external image ID that you assigned.',
        }),
      ]),
    ),
  },
  {
    ref: 'FaceMatch',
    description:
      'Provides face metadata. In addition, it also provides the confidence in the match of this face with the input face.',
  },
)

export type FaceMatch = Static<typeof FaceMatchSchema>

export const FaceMatchListSchema = Type.Array(FaceMatchSchema, { ref: 'FaceMatchList' })

export type FaceMatchList = Static<typeof FaceMatchListSchema>

export const PersonMatchSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time, in milliseconds from the beginning of the video, that the person was matched in the video.',
        }),
      ]),
    ),
    Person: Type.Optional(
      Type.Intersect([
        PersonDetailSchema,
        Type.Any({ description: 'Information about the matched person.' }),
      ]),
    ),
    FaceMatches: Type.Optional(
      Type.Intersect([
        FaceMatchListSchema,
        Type.Any({
          description:
            'Information about the faces in the input collection that match the face of a person in the video.',
        }),
      ]),
    ),
  },
  {
    ref: 'PersonMatch',
    description:
      'Information about a person whose face matches a face(s) in an Amazon Rekognition collection. Includes information about the faces in the Amazon Rekognition collection (<a>FaceMatch</a>), information about the person (<a>PersonDetail</a>), and the time stamp for when the person was detected in a video. An array of <code>PersonMatch</code> objects is returned by <a>GetFaceSearch</a>. ',
  },
)

export type PersonMatch = Static<typeof PersonMatchSchema>

export const PersonMatchesSchema = Type.Array(PersonMatchSchema, { ref: 'PersonMatches' })

export type PersonMatches = Static<typeof PersonMatchesSchema>

export const GetFaceSearchResponseSchema = Type.Object(
  {
    JobStatus: Type.Optional(
      Type.Intersect([
        VideoJobStatusSchema,
        Type.Any({ description: 'The current status of the face search job.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of search results. ',
        }),
      ]),
    ),
    VideoMetadata: Type.Optional(
      Type.Intersect([
        VideoMetadataSchema,
        Type.Any({
          description:
            'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation. ',
        }),
      ]),
    ),
    Persons: Type.Optional(
      Type.Intersect([
        PersonMatchesSchema,
        Type.Any({
          description:
            'An array of persons, <a>PersonMatch</a>, in the video whose face(s) match the face(s) in an Amazon Rekognition collection. It also includes time information for when persons are matched in the video. You specify the input collection in an initial call to <code>StartFaceSearch</code>. Each <code>Persons</code> element includes a time the person was matched, face match details (<code>FaceMatches</code>) for matching faces in the collection, and person information (<code>Person</code>) for the matched person. ',
        }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Job identifier for the face search operation for which you want to obtain results. The job identifer is returned by an initial call to StartFaceSearch.',
        }),
      ]),
    ),
    Video: Type.Optional(VideoSchema),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            'A job identifier specified in the call to StartFaceSearch and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
      ]),
    ),
  },
  { ref: 'GetFaceSearchResponse' },
)

export type GetFaceSearchResponse = Static<typeof GetFaceSearchResponseSchema>

export const FaceSearchSortBySchema = Type.Union(
  [Type.Literal('INDEX'), Type.Literal('TIMESTAMP')],
  { ref: 'FaceSearchSortBy' },
)

export type FaceSearchSortBy = Static<typeof FaceSearchSortBySchema>

export const GetFaceSearchRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The job identifer for the search request. You get the job identifier from an initial call to <code>StartFaceSearch</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more search results to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of search results. ',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        FaceSearchSortBySchema,
        Type.Any({
          description:
            'Sort to use for grouping faces in the response. Use <code>TIMESTAMP</code> to group faces by the time that they are recognized. Use <code>INDEX</code> to sort by recognized faces. ',
        }),
      ]),
    ),
  },
  { ref: 'GetFaceSearchRequest' },
)

export type GetFaceSearchRequest = Static<typeof GetFaceSearchRequestSchema>

export const LabelDetectionSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time, in milliseconds from the start of the video, that the label was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the label first appears.',
        }),
      ]),
    ),
    Label: Type.Optional(
      Type.Intersect([LabelSchema, Type.Any({ description: 'Details about the detected label.' })]),
    ),
    StartTimestampMillis: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            'The time in milliseconds defining the start of the timeline segment containing a continuously detected label.',
        }),
      ]),
    ),
    EndTimestampMillis: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            'The time in milliseconds defining the end of the timeline segment containing a continuously detected label.',
        }),
      ]),
    ),
    DurationMillis: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            'The time duration of a segment in milliseconds, I.e. time elapsed from StartTimestampMillis to EndTimestampMillis.',
        }),
      ]),
    ),
  },
  {
    ref: 'LabelDetection',
    description:
      'Information about a label detected in a video analysis request and the time the label was detected in the video. ',
  },
)

export type LabelDetection = Static<typeof LabelDetectionSchema>

export const LabelDetectionsSchema = Type.Array(LabelDetectionSchema, { ref: 'LabelDetections' })

export type LabelDetections = Static<typeof LabelDetectionsSchema>

export const LabelDetectionSortBySchema = Type.Union(
  [Type.Literal('NAME'), Type.Literal('TIMESTAMP')],
  { ref: 'LabelDetectionSortBy' },
)

export type LabelDetectionSortBy = Static<typeof LabelDetectionSortBySchema>

export const LabelDetectionAggregateBySchema = Type.Union(
  [Type.Literal('TIMESTAMPS'), Type.Literal('SEGMENTS')],
  { ref: 'LabelDetectionAggregateBy' },
)

export type LabelDetectionAggregateBy = Static<typeof LabelDetectionAggregateBySchema>

export const GetLabelDetectionRequestMetadataSchema = Type.Object(
  {
    SortBy: Type.Optional(
      Type.Intersect([
        LabelDetectionSortBySchema,
        Type.Any({ description: 'The sorting method chosen for a GetLabelDetection request.' }),
      ]),
    ),
    AggregateBy: Type.Optional(
      Type.Intersect([
        LabelDetectionAggregateBySchema,
        Type.Any({ description: 'The aggregation method chosen for a GetLabelDetection request.' }),
      ]),
    ),
  },
  {
    ref: 'GetLabelDetectionRequestMetadata',
    description:
      'Contains metadata about a label detection request, including the SortBy and AggregateBy options.',
  },
)

export type GetLabelDetectionRequestMetadata = Static<typeof GetLabelDetectionRequestMetadataSchema>

export const GetLabelDetectionResponseSchema = Type.Object(
  {
    JobStatus: Type.Optional(
      Type.Intersect([
        VideoJobStatusSchema,
        Type.Any({ description: 'The current status of the label detection job.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
      ]),
    ),
    VideoMetadata: Type.Optional(
      Type.Intersect([
        VideoMetadataSchema,
        Type.Any({
          description:
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of labels.',
        }),
      ]),
    ),
    Labels: Type.Optional(
      Type.Intersect([
        LabelDetectionsSchema,
        Type.Any({
          description:
            'An array of labels detected in the video. Each element contains the detected label and the time, in milliseconds from the start of the video, that the label was detected. ',
        }),
      ]),
    ),
    LabelModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version number of the label detection model that was used to detect labels.',
        }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Job identifier for the label detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartLabelDetection.',
        }),
      ]),
    ),
    Video: Type.Optional(VideoSchema),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            'A job identifier specified in the call to StartLabelDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
      ]),
    ),
    GetRequestMetadata: Type.Optional(
      Type.Intersect([
        GetLabelDetectionRequestMetadataSchema,
        Type.Any({
          description:
            'Information about the paramters used when getting a response. Includes information on aggregation and sorting methods.',
        }),
      ]),
    ),
  },
  { ref: 'GetLabelDetectionResponse' },
)

export type GetLabelDetectionResponse = Static<typeof GetLabelDetectionResponseSchema>

export const GetLabelDetectionRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'Job identifier for the label detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartlabelDetection</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of labels. ',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        LabelDetectionSortBySchema,
        Type.Any({
          description:
            'Sort to use for elements in the <code>Labels</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time labels are detected. Use <code>NAME</code> to alphabetically group elements for a label together. Within each label group, the array element are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
        }),
      ]),
    ),
    AggregateBy: Type.Optional(
      Type.Intersect([
        LabelDetectionAggregateBySchema,
        Type.Any({
          description:
            'Defines how to aggregate the returned results. Results can be aggregated by timestamps or segments.',
        }),
      ]),
    ),
  },
  { ref: 'GetLabelDetectionRequest' },
)

export type GetLabelDetectionRequest = Static<typeof GetLabelDetectionRequestSchema>

export const PersonDetectionSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time, in milliseconds from the start of the video, that the person's path was tracked. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the person's path first appears.",
        }),
      ]),
    ),
    Person: Type.Optional(
      Type.Intersect([
        PersonDetailSchema,
        Type.Any({ description: 'Details about a person whose path was tracked in a video.' }),
      ]),
    ),
  },
  {
    ref: 'PersonDetection',
    description:
      "<p>Details and path tracking information for a single time a person's path is tracked in a video. Amazon Rekognition operations that track people's paths return an array of <code>PersonDetection</code> objects with elements for each time a person's path is tracked in a video. </p> <p>For more information, see GetPersonTracking in the Amazon Rekognition Developer Guide. </p>",
  },
)

export type PersonDetection = Static<typeof PersonDetectionSchema>

export const PersonDetectionsSchema = Type.Array(PersonDetectionSchema, { ref: 'PersonDetections' })

export type PersonDetections = Static<typeof PersonDetectionsSchema>

export const GetPersonTrackingResponseSchema = Type.Object(
  {
    JobStatus: Type.Optional(
      Type.Intersect([
        VideoJobStatusSchema,
        Type.Any({ description: 'The current status of the person tracking job.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
      ]),
    ),
    VideoMetadata: Type.Optional(
      Type.Intersect([
        VideoMetadataSchema,
        Type.Any({
          description:
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of persons. ',
        }),
      ]),
    ),
    Persons: Type.Optional(
      Type.Intersect([
        PersonDetectionsSchema,
        Type.Any({
          description:
            "An array of the persons detected in the video and the time(s) their path was tracked throughout the video. An array element will exist for each time a person's path is tracked. ",
        }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Job identifier for the person tracking operation for which you want to obtain results. The job identifer is returned by an initial call to StartPersonTracking.',
        }),
      ]),
    ),
    Video: Type.Optional(VideoSchema),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            'A job identifier specified in the call to StartCelebrityRecognition and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
      ]),
    ),
  },
  { ref: 'GetPersonTrackingResponse' },
)

export type GetPersonTrackingResponse = Static<typeof GetPersonTrackingResponseSchema>

export const PersonTrackingSortBySchema = Type.Union(
  [Type.Literal('INDEX'), Type.Literal('TIMESTAMP')],
  { ref: 'PersonTrackingSortBy' },
)

export type PersonTrackingSortBy = Static<typeof PersonTrackingSortBySchema>

export const GetPersonTrackingRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier for a job that tracks persons in a video. You get the <code>JobId</code> from a call to <code>StartPersonTracking</code>. ',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there are more persons to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of persons. ',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        PersonTrackingSortBySchema,
        Type.Any({
          description:
            'Sort to use for elements in the <code>Persons</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time persons are detected. Use <code>INDEX</code> to sort by the tracked persons. If you sort by <code>INDEX</code>, the array elements for each person are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetPersonTrackingRequest' },
)

export type GetPersonTrackingRequest = Static<typeof GetPersonTrackingRequestSchema>

export const VideoMetadataListSchema = Type.Array(VideoMetadataSchema, { ref: 'VideoMetadataList' })

export type VideoMetadataList = Static<typeof VideoMetadataListSchema>

export const AudioMetadataSchema = Type.Object(
  {
    Codec: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The audio codec used to encode or decode the audio stream. ' }),
      ]),
    ),
    DurationMillis: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({ description: 'The duration of the audio stream in milliseconds.' }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({ description: 'The sample rate for the audio stream.' }),
      ]),
    ),
    NumberOfChannels: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({ description: 'The number of audio channels in the segment.' }),
      ]),
    ),
  },
  {
    ref: 'AudioMetadata',
    description:
      'Metadata information about an audio stream. An array of <code>AudioMetadata</code> objects for the audio streams found in a stored video is returned by <a>GetSegmentDetection</a>. ',
  },
)

export type AudioMetadata = Static<typeof AudioMetadataSchema>

export const AudioMetadataListSchema = Type.Array(AudioMetadataSchema, { ref: 'AudioMetadataList' })

export type AudioMetadataList = Static<typeof AudioMetadataListSchema>

export const SegmentTypeSchema = Type.Union([Type.Literal('TECHNICAL_CUE'), Type.Literal('SHOT')], {
  ref: 'SegmentType',
})

export type SegmentType = Static<typeof SegmentTypeSchema>

export const TimecodeSchema = Type.String({ ref: 'Timecode' })

export type Timecode = Static<typeof TimecodeSchema>

export const TechnicalCueTypeSchema = Type.Union(
  [
    Type.Literal('ColorBars'),
    Type.Literal('EndCredits'),
    Type.Literal('BlackFrames'),
    Type.Literal('OpeningCredits'),
    Type.Literal('StudioLogo'),
    Type.Literal('Slate'),
    Type.Literal('Content'),
  ],
  { ref: 'TechnicalCueType' },
)

export type TechnicalCueType = Static<typeof TechnicalCueTypeSchema>

export const SegmentConfidenceSchema = Type.Number({
  ref: 'SegmentConfidence',
  minimum: 50,
  maximum: 100,
})

export type SegmentConfidence = Static<typeof SegmentConfidenceSchema>

export const TechnicalCueSegmentSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        TechnicalCueTypeSchema,
        Type.Any({ description: 'The type of the technical cue.' }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        SegmentConfidenceSchema,
        Type.Any({
          description:
            'The confidence that Amazon Rekognition Video has in the accuracy of the detected segment.',
        }),
      ]),
    ),
  },
  {
    ref: 'TechnicalCueSegment',
    description:
      'Information about a technical cue segment. For more information, see <a>SegmentDetection</a>.',
  },
)

export type TechnicalCueSegment = Static<typeof TechnicalCueSegmentSchema>

export const ShotSegmentSchema = Type.Object(
  {
    Index: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description: 'An Identifier for a shot detection segment detected in a video. ',
        }),
      ]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([
        SegmentConfidenceSchema,
        Type.Any({
          description:
            'The confidence that Amazon Rekognition Video has in the accuracy of the detected segment.',
        }),
      ]),
    ),
  },
  {
    ref: 'ShotSegment',
    description:
      'Information about a shot detection segment detected in a video. For more information, see <a>SegmentDetection</a>.',
  },
)

export type ShotSegment = Static<typeof ShotSegmentSchema>

export const SegmentDetectionSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        SegmentTypeSchema,
        Type.Any({
          description:
            'The type of the segment. Valid values are <code>TECHNICAL_CUE</code> and <code>SHOT</code>.',
        }),
      ]),
    ),
    StartTimestampMillis: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The start time of the detected segment in milliseconds from the start of the video. This value is rounded down. For example, if the actual timestamp is 100.6667 milliseconds, Amazon Rekognition Video returns a value of 100 millis.',
        }),
      ]),
    ),
    EndTimestampMillis: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The end time of the detected segment, in milliseconds, from the start of the video. This value is rounded down.',
        }),
      ]),
    ),
    DurationMillis: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({ description: 'The duration of the detected segment in milliseconds. ' }),
      ]),
    ),
    StartTimecodeSMPTE: Type.Optional(
      Type.Intersect([
        TimecodeSchema,
        Type.Any({
          description:
            'The frame-accurate SMPTE timecode, from the start of a video, for the start of a detected segment. <code>StartTimecode</code> is in <i>HH:MM:SS:fr</i> format (and <i>;fr</i> for drop frame-rates). ',
        }),
      ]),
    ),
    EndTimecodeSMPTE: Type.Optional(
      Type.Intersect([
        TimecodeSchema,
        Type.Any({
          description:
            'The frame-accurate SMPTE timecode, from the start of a video, for the end of a detected segment. <code>EndTimecode</code> is in <i>HH:MM:SS:fr</i> format (and <i>;fr</i> for drop frame-rates).',
        }),
      ]),
    ),
    DurationSMPTE: Type.Optional(
      Type.Intersect([
        TimecodeSchema,
        Type.Any({
          description: 'The duration of the timecode for the detected segment in SMPTE format.',
        }),
      ]),
    ),
    TechnicalCueSegment: Type.Optional(
      Type.Intersect([
        TechnicalCueSegmentSchema,
        Type.Any({
          description:
            'If the segment is a technical cue, contains information about the technical cue.',
        }),
      ]),
    ),
    ShotSegment: Type.Optional(
      Type.Intersect([
        ShotSegmentSchema,
        Type.Any({
          description:
            'If the segment is a shot detection, contains information about the shot detection.',
        }),
      ]),
    ),
    StartFrameNumber: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            ' The frame number of the start of a video segment, using a frame index that starts with 0. ',
        }),
      ]),
    ),
    EndFrameNumber: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            ' The frame number at the end of a video segment, using a frame index that starts with 0. ',
        }),
      ]),
    ),
    DurationFrames: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({ description: ' The duration of a video segment, expressed in frames. ' }),
      ]),
    ),
  },
  {
    ref: 'SegmentDetection',
    description:
      'A technical cue or shot detection segment detected in a video. An array of <code>SegmentDetection</code> objects containing all segments detected in a stored video is returned by <a>GetSegmentDetection</a>. ',
  },
)

export type SegmentDetection = Static<typeof SegmentDetectionSchema>

export const SegmentDetectionsSchema = Type.Array(SegmentDetectionSchema, {
  ref: 'SegmentDetections',
})

export type SegmentDetections = Static<typeof SegmentDetectionsSchema>

export const SegmentTypeInfoSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        SegmentTypeSchema,
        Type.Any({ description: 'The type of a segment (technical cue or shot detection).' }),
      ]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the model used to detect segments.' }),
      ]),
    ),
  },
  {
    ref: 'SegmentTypeInfo',
    description:
      'Information about the type of a segment requested in a call to <a>StartSegmentDetection</a>. An array of <code>SegmentTypeInfo</code> objects is returned by the response from <a>GetSegmentDetection</a>.',
  },
)

export type SegmentTypeInfo = Static<typeof SegmentTypeInfoSchema>

export const SegmentTypesInfoSchema = Type.Array(SegmentTypeInfoSchema, { ref: 'SegmentTypesInfo' })

export type SegmentTypesInfo = Static<typeof SegmentTypesInfoSchema>

export const GetSegmentDetectionResponseSchema = Type.Object(
  {
    JobStatus: Type.Optional(
      Type.Intersect([
        VideoJobStatusSchema,
        Type.Any({ description: 'Current status of the segment detection job.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
      ]),
    ),
    VideoMetadata: Type.Optional(
      Type.Intersect([
        VideoMetadataListSchema,
        Type.Any({
          description:
            'Currently, Amazon Rekognition Video returns a single object in the <code>VideoMetadata</code> array. The object contains information about the video stream in the input file that Amazon Rekognition Video chose to analyze. The <code>VideoMetadata</code> object includes the video codec, video format and other information. Video metadata is returned in each page of information returned by <code>GetSegmentDetection</code>.',
        }),
      ]),
    ),
    AudioMetadata: Type.Optional(
      Type.Intersect([
        AudioMetadataListSchema,
        Type.Any({
          description:
            'An array of objects. There can be multiple audio streams. Each <code>AudioMetadata</code> object contains metadata for a single audio stream. Audio information in an <code>AudioMetadata</code> objects includes the audio codec, the number of audio channels, the duration of the audio stream, and the sample rate. Audio metadata is returned in each page of information returned by <code>GetSegmentDetection</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of text.',
        }),
      ]),
    ),
    Segments: Type.Optional(
      Type.Intersect([
        SegmentDetectionsSchema,
        Type.Any({
          description:
            'An array of segments detected in a video. The array is sorted by the segment types (TECHNICAL_CUE or SHOT) specified in the <code>SegmentTypes</code> input parameter of <code>StartSegmentDetection</code>. Within each segment type the array is sorted by timestamp values.',
        }),
      ]),
    ),
    SelectedSegmentTypes: Type.Optional(
      Type.Intersect([
        SegmentTypesInfoSchema,
        Type.Any({
          description:
            'An array containing the segment types requested in the call to <code>StartSegmentDetection</code>. ',
        }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Job identifier for the segment detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartSegmentDetection.',
        }),
      ]),
    ),
    Video: Type.Optional(VideoSchema),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            'A job identifier specified in the call to StartSegmentDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
      ]),
    ),
  },
  { ref: 'GetSegmentDetectionResponse' },
)

export type GetSegmentDetectionResponse = Static<typeof GetSegmentDetectionResponseSchema>

export const GetSegmentDetectionRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartSegmentDetection</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of text.',
        }),
      ]),
    ),
  },
  { ref: 'GetSegmentDetectionRequest' },
)

export type GetSegmentDetectionRequest = Static<typeof GetSegmentDetectionRequestSchema>

export const TextDetectionResultSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time, in milliseconds from the start of the video, that the text was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the text first appears.',
        }),
      ]),
    ),
    TextDetection: Type.Optional(
      Type.Intersect([
        TextDetectionSchema,
        Type.Any({ description: 'Details about text detected in a video.' }),
      ]),
    ),
  },
  {
    ref: 'TextDetectionResult',
    description:
      'Information about text detected in a video. Incudes the detected text, the time in milliseconds from the start of the video that the text was detected, and where it was detected on the screen.',
  },
)

export type TextDetectionResult = Static<typeof TextDetectionResultSchema>

export const TextDetectionResultsSchema = Type.Array(TextDetectionResultSchema, {
  ref: 'TextDetectionResults',
})

export type TextDetectionResults = Static<typeof TextDetectionResultsSchema>

export const GetTextDetectionResponseSchema = Type.Object(
  {
    JobStatus: Type.Optional(
      Type.Intersect([
        VideoJobStatusSchema,
        Type.Any({ description: 'Current status of the text detection job.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
      ]),
    ),
    VideoMetadata: Type.Optional(VideoMetadataSchema),
    TextDetections: Type.Optional(
      Type.Intersect([
        TextDetectionResultsSchema,
        Type.Any({
          description:
            'An array of text detected in the video. Each element contains the detected text, the time in milliseconds from the start of the video that the text was detected, and where it was detected on the screen.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of text.',
        }),
      ]),
    ),
    TextModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Version number of the text detection model that was used to detect text.',
        }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Job identifier for the text detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartTextDetection.',
        }),
      ]),
    ),
    Video: Type.Optional(VideoSchema),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            'A job identifier specified in the call to StartTextDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
      ]),
    ),
  },
  { ref: 'GetTextDetectionResponse' },
)

export type GetTextDetectionResponse = Static<typeof GetTextDetectionResponseSchema>

export const GetTextDetectionRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartTextDetection</code>.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of text.',
        }),
      ]),
    ),
  },
  { ref: 'GetTextDetectionRequest' },
)

export type GetTextDetectionRequest = Static<typeof GetTextDetectionRequestSchema>

export const FaceRecordSchema = Type.Object(
  {
    Face: Type.Optional(
      Type.Intersect([
        FaceSchema,
        Type.Any({
          description:
            'Describes the face properties such as the bounding box, face ID, image ID of the input image, and external image ID that you assigned. ',
        }),
      ]),
    ),
    FaceDetail: Type.Optional(
      Type.Intersect([
        FaceDetailSchema,
        Type.Any({
          description: 'Structure containing attributes of the face that the algorithm detected.',
        }),
      ]),
    ),
  },
  {
    ref: 'FaceRecord',
    description:
      "Object containing both the face metadata (stored in the backend database), and facial attributes that are detected but aren't stored in the database.",
  },
)

export type FaceRecord = Static<typeof FaceRecordSchema>

export const FaceRecordListSchema = Type.Array(FaceRecordSchema, { ref: 'FaceRecordList' })

export type FaceRecordList = Static<typeof FaceRecordListSchema>

export const ReasonSchema = Type.Union(
  [
    Type.Literal('EXCEEDS_MAX_FACES'),
    Type.Literal('EXTREME_POSE'),
    Type.Literal('LOW_BRIGHTNESS'),
    Type.Literal('LOW_SHARPNESS'),
    Type.Literal('LOW_CONFIDENCE'),
    Type.Literal('SMALL_BOUNDING_BOX'),
    Type.Literal('LOW_FACE_QUALITY'),
  ],
  { ref: 'Reason' },
)

export type Reason = Static<typeof ReasonSchema>

export const ReasonsSchema = Type.Array(ReasonSchema, { ref: 'Reasons' })

export type Reasons = Static<typeof ReasonsSchema>

export const UnindexedFaceSchema = Type.Object(
  {
    Reasons: Type.Optional(
      Type.Intersect([
        ReasonsSchema,
        Type.Any({
          description:
            "<p>An array of reasons that specify why a face wasn't indexed. </p> <ul> <li> <p>EXTREME_POSE - The face is at a pose that can't be detected. For example, the head is turned too far away from the camera.</p> </li> <li> <p>EXCEEDS_MAX_FACES - The number of faces detected is already higher than that specified by the <code>MaxFaces</code> input parameter for <code>IndexFaces</code>.</p> </li> <li> <p>LOW_BRIGHTNESS - The image is too dark.</p> </li> <li> <p>LOW_SHARPNESS - The image is too blurry.</p> </li> <li> <p>LOW_CONFIDENCE - The face was detected with a low confidence.</p> </li> <li> <p>SMALL_BOUNDING_BOX - The bounding box around the face is too small.</p> </li> </ul>",
        }),
      ]),
    ),
    FaceDetail: Type.Optional(
      Type.Intersect([
        FaceDetailSchema,
        Type.Any({
          description:
            "The structure that contains attributes of a face that <code>IndexFaces</code>detected, but didn't index. ",
        }),
      ]),
    ),
  },
  {
    ref: 'UnindexedFace',
    description:
      "A face that <a>IndexFaces</a> detected, but didn't index. Use the <code>Reasons</code> response attribute to determine why a face wasn't indexed.",
  },
)

export type UnindexedFace = Static<typeof UnindexedFaceSchema>

export const UnindexedFacesSchema = Type.Array(UnindexedFaceSchema, { ref: 'UnindexedFaces' })

export type UnindexedFaces = Static<typeof UnindexedFacesSchema>

export const IndexFacesResponseSchema = Type.Object(
  {
    FaceRecords: Type.Optional(
      Type.Intersect([
        FaceRecordListSchema,
        Type.Any({
          description:
            'An array of faces detected and added to the collection. For more information, see Searching Faces in a Collection in the Amazon Rekognition Developer Guide. ',
        }),
      ]),
    ),
    OrientationCorrection: Type.Optional(
      Type.Intersect([
        OrientationCorrectionSchema,
        Type.Any({
          description:
            "<p>If your collection is associated with a face detection model that's later than version 3.0, the value of <code>OrientationCorrection</code> is always null and no orientation information is returned.</p> <p>If your collection is associated with a face detection model that's version 3.0 or earlier, the following applies:</p> <ul> <li> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction - the bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata. The value of <code>OrientationCorrection</code> is null.</p> </li> <li> <p>If the image doesn't contain orientation information in its Exif metadata, Amazon Rekognition returns an estimated orientation (ROTATE_0, ROTATE_90, ROTATE_180, ROTATE_270). Amazon Rekognition doesn’t perform image correction for images. The bounding box coordinates aren't translated and represent the object locations before the image is rotated.</p> </li> </ul> <p>Bounding box information is returned in the <code>FaceRecords</code> array. You can get the version of the face detection model by calling <a>DescribeCollection</a>. </p>",
        }),
      ]),
    ),
    FaceModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The version number of the face detection model that's associated with the input collection (<code>CollectionId</code>).",
        }),
      ]),
    ),
    UnindexedFaces: Type.Optional(
      Type.Intersect([
        UnindexedFacesSchema,
        Type.Any({
          description:
            "An array of faces that were detected in the image but weren't indexed. They weren't indexed because the quality filter identified them as low quality, or the <code>MaxFaces</code> request parameter filtered them out. To use the quality filter, you specify the <code>QualityFilter</code> request parameter.",
        }),
      ]),
    ),
  },
  {
    ref: 'IndexFacesResponse',
    examples: [
      {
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
              Pose: {
                Pitch: -9.713645935058594,
                Roll: 4.707281112670898,
                Yaw: -24.438663482666016,
              },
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
    ],
  },
)

export type IndexFacesResponse = Static<typeof IndexFacesResponseSchema>

export const MaxFacesToIndexSchema = Type.Integer({ ref: 'MaxFacesToIndex', minimum: 1 })

export type MaxFacesToIndex = Static<typeof MaxFacesToIndexSchema>

export const IndexFacesRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({
        description:
          'The ID of an existing collection to which you want to add the faces that are detected in the input images.',
      }),
    ]),
    Image: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          "<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes isn't supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>",
      }),
    ]),
    ExternalImageId: Type.Optional(
      Type.Intersect([
        ExternalImageIdSchema,
        Type.Any({
          description: 'The ID you want to assign to all the faces detected in the image.',
        }),
      ]),
    ),
    DetectionAttributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            '<p>An array of facial attributes you want to be returned. A <code>DEFAULT</code> subset of facial attributes - <code>BoundingBox</code>, <code>Confidence</code>, <code>Pose</code>, <code>Quality</code>, and <code>Landmarks</code> - will always be returned. You can request for specific facial attributes (in addition to the default list) - by using <code>["DEFAULT", "FACE_OCCLUDED"]</code> or just <code>["FACE_OCCLUDED"]</code>. You can request for all facial attributes by using <code>["ALL"]</code>. Requesting more attributes may increase response time.</p> <p>If you provide both, <code>["ALL", "DEFAULT"]</code>, the service uses a logical AND operator to determine which attributes to return (in this case, all attributes). </p>',
        }),
      ]),
    ),
    MaxFaces: Type.Optional(
      Type.Intersect([
        MaxFacesToIndexSchema,
        Type.Any({
          description:
            "<p>The maximum number of faces to index. The value of <code>MaxFaces</code> must be greater than or equal to 1. <code>IndexFaces</code> returns no more than 100 detected faces in an image, even if you specify a larger value for <code>MaxFaces</code>.</p> <p>If <code>IndexFaces</code> detects more faces than the value of <code>MaxFaces</code>, the faces with the lowest quality are filtered out first. If there are still more faces than the value of <code>MaxFaces</code>, the faces with the smallest bounding boxes are filtered out (up to the number that's needed to satisfy the value of <code>MaxFaces</code>). Information about the unindexed faces is available in the <code>UnindexedFaces</code> array. </p> <p>The faces that are returned by <code>IndexFaces</code> are sorted by the largest face bounding box size to the smallest size, in descending order.</p> <p> <code>MaxFaces</code> can be used with a collection associated with any version of the face model.</p>",
        }),
      ]),
    ),
    QualityFilter: Type.Optional(
      Type.Intersect([
        QualityFilterSchema,
        Type.Any({
          description:
            "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't indexed. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The default value is <code>AUTO</code>. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
        }),
      ]),
    ),
  },
  { ref: 'IndexFacesRequest' },
)

export type IndexFacesRequest = Static<typeof IndexFacesRequestSchema>

export const CollectionIdListSchema = Type.Array(CollectionIdSchema, { ref: 'CollectionIdList' })

export type CollectionIdList = Static<typeof CollectionIdListSchema>

export const FaceModelVersionListSchema = Type.Array(StringSchema, { ref: 'FaceModelVersionList' })

export type FaceModelVersionList = Static<typeof FaceModelVersionListSchema>

export const ListCollectionsResponseSchema = Type.Object(
  {
    CollectionIds: Type.Optional(
      Type.Intersect([
        CollectionIdListSchema,
        Type.Any({ description: 'An array of collection IDs.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the result is truncated, the response provides a <code>NextToken</code> that you can use in the subsequent request to fetch the next set of collection IDs.',
        }),
      ]),
    ),
    FaceModelVersions: Type.Optional(
      Type.Intersect([
        FaceModelVersionListSchema,
        Type.Any({
          description:
            'Version numbers of the face detection models associated with the collections in the array <code>CollectionIds</code>. For example, the value of <code>FaceModelVersions[2]</code> is the version number for the face detection model used by the collection in <code>CollectionId[2]</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListCollectionsResponse', examples: [{ CollectionIds: ['myphotos'] }] },
)

export type ListCollectionsResponse = Static<typeof ListCollectionsResponseSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 0, maximum: 4096 })

export type PageSize = Static<typeof PageSizeSchema>

export const ListCollectionsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Pagination token from the previous response.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'Maximum number of collection IDs to return. ' }),
      ]),
    ),
  },
  { ref: 'ListCollectionsRequest' },
)

export type ListCollectionsRequest = Static<typeof ListCollectionsRequestSchema>

export const DatasetEntrySchema = Type.String({
  ref: 'DatasetEntry',
  pattern: '^\\{.*\\}$',
  minLength: 1,
  maxLength: 100000,
})

export type DatasetEntry = Static<typeof DatasetEntrySchema>

export const DatasetEntriesSchema = Type.Array(DatasetEntrySchema, { ref: 'DatasetEntries' })

export type DatasetEntries = Static<typeof DatasetEntriesSchema>

export const ListDatasetEntriesResponseSchema = Type.Object(
  {
    DatasetEntries: Type.Optional(
      Type.Intersect([
        DatasetEntriesSchema,
        Type.Any({ description: ' A list of entries (images) in the dataset. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ExtendedPaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDatasetEntriesResponse',
    examples: [
      {
        DatasetEntries: [
          '{"source-ref":"s3://custom-labels-console-us-east-1-1111111111/assets/flowers_1_train_dataset/camellia4.jpg","camellia":1,"camellia-metadata":{"confidence":1,"job-name":"labeling-job/camellia","class-name":"camellia","human-annotated":"yes","creation-date":"2021-07-11T03:32:13.456Z","type":"groundtruth/image-classification"},"with_leaves":1,"with_leaves-metadata":{"confidence":1,"job-name":"labeling-job/with_leaves","class-name":"with_leaves","human-annotated":"yes","creation-date":"2021-07-11T03:32:13.456Z","type":"groundtruth/image-classification"},"cl-metadata":{"is_labeled":true}}',
        ],
        NextToken: '',
      },
    ],
  },
)

export type ListDatasetEntriesResponse = Static<typeof ListDatasetEntriesResponseSchema>

export const DatasetLabelSchema = Type.String({
  ref: 'DatasetLabel',
  pattern: '.{1,}',
  minLength: 1,
  maxLength: 255,
})

export type DatasetLabel = Static<typeof DatasetLabelSchema>

export const DatasetLabelsSchema = Type.Array(DatasetLabelSchema, {
  ref: 'DatasetLabels',
  minItems: 1,
  maxItems: 10,
})

export type DatasetLabels = Static<typeof DatasetLabelsSchema>

export const IsLabeledSchema = Type.Boolean({ ref: 'IsLabeled' })

export type IsLabeled = Static<typeof IsLabeledSchema>

export const QueryStringSchema = Type.String({
  ref: 'QueryString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 2048,
})

export type QueryString = Static<typeof QueryStringSchema>

export const HasErrorsSchema = Type.Boolean({ ref: 'HasErrors' })

export type HasErrors = Static<typeof HasErrorsSchema>

export const ListDatasetEntriesPageSizeSchema = Type.Integer({
  ref: 'ListDatasetEntriesPageSize',
  minimum: 1,
  maximum: 100,
})

export type ListDatasetEntriesPageSize = Static<typeof ListDatasetEntriesPageSizeSchema>

export const ListDatasetEntriesRequestSchema = Type.Object(
  {
    DatasetArn: Type.Intersect([
      DatasetArnSchema,
      Type.Any({
        description: ' The Amazon Resource Name (ARN) for the dataset that you want to use. ',
      }),
    ]),
    ContainsLabels: Type.Optional(
      Type.Intersect([
        DatasetLabelsSchema,
        Type.Any({
          description:
            'Specifies a label filter for the response. The response includes an entry only if one or more of the labels in <code>ContainsLabels</code> exist in the entry. ',
        }),
      ]),
    ),
    Labeled: Type.Optional(
      Type.Intersect([
        IsLabeledSchema,
        Type.Any({
          description:
            " Specify <code>true</code> to get only the JSON Lines where the image is labeled. Specify <code>false</code> to get only the JSON Lines where the image isn't labeled. If you don't specify <code>Labeled</code>, <code>ListDatasetEntries</code> returns JSON Lines for labeled and unlabeled images. ",
        }),
      ]),
    ),
    SourceRefContains: Type.Optional(
      Type.Intersect([
        QueryStringSchema,
        Type.Any({
          description:
            'If specified, <code>ListDatasetEntries</code> only returns JSON Lines where the value of <code>SourceRefContains</code> is part of the <code>source-ref</code> field. The <code>source-ref</code> field contains the Amazon S3 location of the image. You can use <code>SouceRefContains</code> for tasks such as getting the JSON Line for a single image, or gettting JSON Lines for all images within a specific folder.',
        }),
      ]),
    ),
    HasErrors: Type.Optional(
      Type.Intersect([
        HasErrorsSchema,
        Type.Any({
          description:
            'Specifies an error filter for the response. Specify <code>True</code> to only include entries that have errors. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ExtendedPaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListDatasetEntriesPageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetEntriesRequest' },
)

export type ListDatasetEntriesRequest = Static<typeof ListDatasetEntriesRequestSchema>

export const DatasetLabelStatsSchema = Type.Object(
  {
    EntryCount: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({ description: ' The total number of images that use the label. ' }),
      ]),
    ),
    BoundingBoxCount: Type.Optional(
      Type.Intersect([
        UIntegerSchema,
        Type.Any({
          description:
            ' The total number of images that have the label assigned to a bounding box. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetLabelStats',
    description:
      ' Statistics about a label used in a dataset. For more information, see <a>DatasetLabelDescription</a>. ',
  },
)

export type DatasetLabelStats = Static<typeof DatasetLabelStatsSchema>

export const DatasetLabelDescriptionSchema = Type.Object(
  {
    LabelName: Type.Optional(
      Type.Intersect([DatasetLabelSchema, Type.Any({ description: ' The name of the label. ' })]),
    ),
    LabelStats: Type.Optional(
      Type.Intersect([
        DatasetLabelStatsSchema,
        Type.Any({ description: ' Statistics about the label. ' }),
      ]),
    ),
  },
  {
    ref: 'DatasetLabelDescription',
    description: ' Describes a dataset label. For more information, see <a>ListDatasetLabels</a>. ',
  },
)

export type DatasetLabelDescription = Static<typeof DatasetLabelDescriptionSchema>

export const DatasetLabelDescriptionsSchema = Type.Array(DatasetLabelDescriptionSchema, {
  ref: 'DatasetLabelDescriptions',
})

export type DatasetLabelDescriptions = Static<typeof DatasetLabelDescriptionsSchema>

export const ListDatasetLabelsResponseSchema = Type.Object(
  {
    DatasetLabelDescriptions: Type.Optional(
      Type.Intersect([
        DatasetLabelDescriptionsSchema,
        Type.Any({ description: ' A list of the labels in the dataset. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ExtendedPaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDatasetLabelsResponse',
    examples: [
      {
        DatasetLabelDescriptions: [
          { LabelName: 'camellia', LabelStats: { EntryCount: 1 } },
          { LabelName: 'with_leaves', LabelStats: { EntryCount: 2 } },
          { LabelName: 'mediterranean_spurge', LabelStats: { EntryCount: 1 } },
        ],
      },
    ],
  },
)

export type ListDatasetLabelsResponse = Static<typeof ListDatasetLabelsResponseSchema>

export const ListDatasetLabelsPageSizeSchema = Type.Integer({
  ref: 'ListDatasetLabelsPageSize',
  minimum: 1,
  maximum: 100,
})

export type ListDatasetLabelsPageSize = Static<typeof ListDatasetLabelsPageSizeSchema>

export const ListDatasetLabelsRequestSchema = Type.Object(
  {
    DatasetArn: Type.Intersect([
      DatasetArnSchema,
      Type.Any({
        description: ' The Amazon Resource Name (ARN) of the dataset that you want to use. ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        ExtendedPaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListDatasetLabelsPageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetLabelsRequest' },
)

export type ListDatasetLabelsRequest = Static<typeof ListDatasetLabelsRequestSchema>

export const FaceListSchema = Type.Array(FaceSchema, { ref: 'FaceList' })

export type FaceList = Static<typeof FaceListSchema>

export const ListFacesResponseSchema = Type.Object(
  {
    Faces: Type.Optional(
      Type.Intersect([
        FaceListSchema,
        Type.Any({ description: 'An array of <code>Face</code> objects. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of faces.',
        }),
      ]),
    ),
    FaceModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'ListFacesResponse',
    examples: [
      {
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
    ],
  },
)

export type ListFacesResponse = Static<typeof ListFacesResponseSchema>

export const ListFacesRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'ID of the collection from which to list the faces.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Rekognition returns a pagination token in the response. You can use this pagination token to retrieve the next set of faces.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'Maximum number of faces to return.' }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({
          description:
            'An array of user IDs to filter results with when listing faces in a collection.',
        }),
      ]),
    ),
    FaceIds: Type.Optional(
      Type.Intersect([
        FaceIdListSchema,
        Type.Any({
          description:
            'An array of face IDs to filter results with when listing faces in a collection.',
        }),
      ]),
    ),
  },
  { ref: 'ListFacesRequest' },
)

export type ListFacesRequest = Static<typeof ListFacesRequestSchema>

export const ProjectPolicyDocumentSchema = Type.String({
  ref: 'ProjectPolicyDocument',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 2000,
})

export type ProjectPolicyDocument = Static<typeof ProjectPolicyDocumentSchema>

export const ProjectPolicySchema = Type.Object(
  {
    ProjectArn: Type.Optional(
      Type.Intersect([
        ProjectArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the project to which the project policy is attached.',
        }),
      ]),
    ),
    PolicyName: Type.Optional(
      Type.Intersect([
        ProjectPolicyNameSchema,
        Type.Any({ description: 'The name of the project policy.' }),
      ]),
    ),
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        ProjectPolicyRevisionIdSchema,
        Type.Any({ description: 'The revision ID of the project policy.' }),
      ]),
    ),
    PolicyDocument: Type.Optional(
      Type.Intersect([
        ProjectPolicyDocumentSchema,
        Type.Any({ description: 'The JSON document for the project policy.' }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The Unix datetime for the creation of the project policy.' }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The Unix datetime for when the project policy was last updated. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProjectPolicy',
    description:
      '<p>Describes a project policy in the response from <a>ListProjectPolicies</a>. </p> <p> </p>',
  },
)

export type ProjectPolicy = Static<typeof ProjectPolicySchema>

export const ProjectPoliciesSchema = Type.Array(ProjectPolicySchema, { ref: 'ProjectPolicies' })

export type ProjectPolicies = Static<typeof ProjectPoliciesSchema>

export const ListProjectPoliciesResponseSchema = Type.Object(
  {
    ProjectPolicies: Type.Optional(
      Type.Intersect([
        ProjectPoliciesSchema,
        Type.Any({ description: 'A list of project policies attached to the project.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ExtendedPaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of project policies.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListProjectPoliciesResponse',
    examples: [
      {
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
    ],
  },
)

export type ListProjectPoliciesResponse = Static<typeof ListProjectPoliciesResponseSchema>

export const ListProjectPoliciesPageSizeSchema = Type.Integer({
  ref: 'ListProjectPoliciesPageSize',
  minimum: 1,
  maximum: 5,
})

export type ListProjectPoliciesPageSize = Static<typeof ListProjectPoliciesPageSizeSchema>

export const ListProjectPoliciesRequestSchema = Type.Object(
  {
    ProjectArn: Type.Intersect([
      ProjectArnSchema,
      Type.Any({
        description: 'The ARN of the project for which you want to list the project policies.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        ExtendedPaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ListProjectPoliciesPageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 5. If you specify a value greater than 5, a ValidationException error occurs. The default value is 5. ',
        }),
      ]),
    ),
  },
  { ref: 'ListProjectPoliciesRequest' },
)

export type ListProjectPoliciesRequest = Static<typeof ListProjectPoliciesRequestSchema>

export const StreamProcessorSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StreamProcessorNameSchema,
        Type.Any({ description: 'Name of the Amazon Rekognition stream processor. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StreamProcessorStatusSchema,
        Type.Any({ description: 'Current status of the Amazon Rekognition stream processor.' }),
      ]),
    ),
  },
  {
    ref: 'StreamProcessor',
    description:
      'An object that recognizes faces or labels in a streaming video. An Amazon Rekognition stream processor is created by a call to <a>CreateStreamProcessor</a>. The request parameters for <code>CreateStreamProcessor</code> describe the Kinesis video stream source for the streaming video, face recognition parameters, and where to stream the analysis resullts. ',
  },
)

export type StreamProcessor = Static<typeof StreamProcessorSchema>

export const StreamProcessorListSchema = Type.Array(StreamProcessorSchema, {
  ref: 'StreamProcessorList',
})

export type StreamProcessorList = Static<typeof StreamProcessorListSchema>

export const ListStreamProcessorsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of stream processors. ',
        }),
      ]),
    ),
    StreamProcessors: Type.Optional(
      Type.Intersect([
        StreamProcessorListSchema,
        Type.Any({ description: 'List of stream processors that you have created.' }),
      ]),
    ),
  },
  { ref: 'ListStreamProcessorsResponse' },
)

export type ListStreamProcessorsResponse = Static<typeof ListStreamProcessorsResponseSchema>

export const ListStreamProcessorsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the previous response was incomplete (because there are more stream processors to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of stream processors. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Maximum number of stream processors you want Amazon Rekognition Video to return in the response. The default is 1000. ',
        }),
      ]),
    ),
  },
  { ref: 'ListStreamProcessorsRequest' },
)

export type ListStreamProcessorsRequest = Static<typeof ListStreamProcessorsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: ' A list of key-value tags assigned to the resource. ' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn', minLength: 20, maxLength: 2048 })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          ' Amazon Resource Name (ARN) of the model, collection, or stream processor that contains the tags that you want a list of. ',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const UserSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: ' A provided ID for the User. Unique within the collection.' }),
      ]),
    ),
    UserStatus: Type.Optional(
      Type.Intersect([
        UserStatusSchema,
        Type.Any({
          description:
            ' Communicates if the UserID has been updated with latest set of faces to be associated with the UserID. ',
        }),
      ]),
    ),
  },
  { ref: 'User', description: 'Metadata of the user stored in a collection.' },
)

export type User = Static<typeof UserSchema>

export const UserListSchema = Type.Array(UserSchema, { ref: 'UserList', maxItems: 500 })

export type UserList = Static<typeof UserListSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    Users: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({ description: 'List of UsersID associated with the specified collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A pagination token to be used with the subsequent request if the response is truncated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUsersResponse',
    examples: [
      {
        NextToken: 'MGYZLAHX1T5a....',
        Users: [
          { UserId: 'demoUser4', UserStatus: 'CREATED' },
          { UserId: 'demoUser2', UserStatus: 'CREATED' },
        ],
      },
    ],
  },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const MaxUserResultsSchema = Type.Integer({
  ref: 'MaxUserResults',
  minimum: 1,
  maximum: 500,
})

export type MaxUserResults = Static<typeof MaxUserResultsSchema>

export const ListUsersRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'The ID of an existing collection.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxUserResultsSchema,
        Type.Any({ description: 'Maximum number of UsersID to return. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Pagingation token to receive the next set of UsersID.' }),
      ]),
    ),
  },
  { ref: 'ListUsersRequest' },
)

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const PutProjectPolicyResponseSchema = Type.Object(
  {
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        ProjectPolicyRevisionIdSchema,
        Type.Any({ description: 'The ID of the project policy.' }),
      ]),
    ),
  },
  { ref: 'PutProjectPolicyResponse', examples: [{ PolicyRevisionId: '0123456789abcdef' }] },
)

export type PutProjectPolicyResponse = Static<typeof PutProjectPolicyResponseSchema>

export const PutProjectPolicyRequestSchema = Type.Object(
  {
    ProjectArn: Type.Intersect([
      ProjectArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the project that the project policy is attached to.',
      }),
    ]),
    PolicyName: Type.Intersect([
      ProjectPolicyNameSchema,
      Type.Any({ description: 'A name for the policy.' }),
    ]),
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        ProjectPolicyRevisionIdSchema,
        Type.Any({
          description:
            'The revision ID for the Project Policy. Each time you modify a policy, Amazon Rekognition Custom Labels generates and assigns a new <code>PolicyRevisionId</code> and then deletes the previous version of the policy.',
        }),
      ]),
    ),
    PolicyDocument: Type.Intersect([
      ProjectPolicyDocumentSchema,
      Type.Any({
        description:
          'A resource policy to add to the model. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html">IAM JSON policy reference</a>. ',
      }),
    ]),
  },
  { ref: 'PutProjectPolicyRequest' },
)

export type PutProjectPolicyRequest = Static<typeof PutProjectPolicyRequestSchema>

export const MalformedPolicyDocumentExceptionSchema = Type.Any({
  ref: 'MalformedPolicyDocumentException',
})

export type MalformedPolicyDocumentException = Static<typeof MalformedPolicyDocumentExceptionSchema>

export const CelebritySchema = Type.Object(
  {
    Urls: Type.Optional(
      Type.Intersect([
        UrlsSchema,
        Type.Any({
          description:
            'An array of URLs pointing to additional information about the celebrity. If there is no additional information about the celebrity, this list is empty.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the celebrity.' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        RekognitionUniqueIdSchema,
        Type.Any({ description: 'A unique identifier for the celebrity. ' }),
      ]),
    ),
    Face: Type.Optional(
      Type.Intersect([
        ComparedFaceSchema,
        Type.Any({
          description:
            "Provides information about the celebrity's face, such as its location on the image.",
        }),
      ]),
    ),
    MatchConfidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The confidence, in percentage, that Amazon Rekognition has that the recognized face is the celebrity.',
        }),
      ]),
    ),
    KnownGender: Type.Optional(KnownGenderSchema),
  },
  {
    ref: 'Celebrity',
    description:
      'Provides information about a celebrity recognized by the <a>RecognizeCelebrities</a> operation.',
  },
)

export type Celebrity = Static<typeof CelebritySchema>

export const CelebrityListSchema = Type.Array(CelebritySchema, { ref: 'CelebrityList' })

export type CelebrityList = Static<typeof CelebrityListSchema>

export const ComparedFaceListSchema = Type.Array(ComparedFaceSchema, { ref: 'ComparedFaceList' })

export type ComparedFaceList = Static<typeof ComparedFaceListSchema>

export const RecognizeCelebritiesResponseSchema = Type.Object(
  {
    CelebrityFaces: Type.Optional(
      Type.Intersect([
        CelebrityListSchema,
        Type.Any({
          description:
            'Details about each celebrity found in the image. Amazon Rekognition can detect a maximum of 64 celebrities in an image. Each celebrity object includes the following attributes: <code>Face</code>, <code>Confidence</code>, <code>Emotions</code>, <code>Landmarks</code>, <code>Pose</code>, <code>Quality</code>, <code>Smile</code>, <code>Id</code>, <code>KnownGender</code>, <code>MatchConfidence</code>, <code>Name</code>, <code>Urls</code>.',
        }),
      ]),
    ),
    UnrecognizedFaces: Type.Optional(
      Type.Intersect([
        ComparedFaceListSchema,
        Type.Any({ description: 'Details about each unrecognized face in the image.' }),
      ]),
    ),
    OrientationCorrection: Type.Optional(
      Type.Intersect([
        OrientationCorrectionSchema,
        Type.Any({
          description:
            "<note> <p>Support for estimating image orientation using the the OrientationCorrection field has ceased as of August 2021. Any returned values for this field included in an API response will always be NULL.</p> </note> <p>The orientation of the input image (counterclockwise direction). If your application displays the image, you can use this value to correct the orientation. The bounding box coordinates returned in <code>CelebrityFaces</code> and <code>UnrecognizedFaces</code> represent face locations before the image orientation is corrected. </p> <note> <p>If the input image is in .jpeg format, it might contain exchangeable image (Exif) metadata that includes the image's orientation. If so, and the Exif metadata for the input image populates the orientation field, the value of <code>OrientationCorrection</code> is null. The <code>CelebrityFaces</code> and <code>UnrecognizedFaces</code> bounding box coordinates represent face locations after Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata. </p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'RecognizeCelebritiesResponse' },
)

export type RecognizeCelebritiesResponse = Static<typeof RecognizeCelebritiesResponseSchema>

export const RecognizeCelebritiesRequestSchema = Type.Object(
  {
    Image: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
    ]),
  },
  { ref: 'RecognizeCelebritiesRequest' },
)

export type RecognizeCelebritiesRequest = Static<typeof RecognizeCelebritiesRequestSchema>

export const SearchFacesResponseSchema = Type.Object(
  {
    SearchedFaceId: Type.Optional(
      Type.Intersect([
        FaceIdSchema,
        Type.Any({ description: 'ID of the face that was searched for matches in a collection.' }),
      ]),
    ),
    FaceMatches: Type.Optional(
      Type.Intersect([
        FaceMatchListSchema,
        Type.Any({
          description:
            'An array of faces that matched the input face, along with the confidence in the match.',
        }),
      ]),
    ),
    FaceModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchFacesResponse',
    examples: [
      {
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
    ],
  },
)

export type SearchFacesResponse = Static<typeof SearchFacesResponseSchema>

export const MaxFacesSchema = Type.Integer({ ref: 'MaxFaces', minimum: 1, maximum: 4096 })

export type MaxFaces = Static<typeof MaxFacesSchema>

export const SearchFacesRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'ID of the collection the face belongs to.' }),
    ]),
    FaceId: Type.Intersect([
      FaceIdSchema,
      Type.Any({ description: 'ID of a face to find matches for in the collection.' }),
    ]),
    MaxFaces: Type.Optional(
      Type.Intersect([
        MaxFacesSchema,
        Type.Any({
          description:
            'Maximum number of faces to return. The operation returns the maximum number of faces with the highest confidence in the match.',
        }),
      ]),
    ),
    FaceMatchThreshold: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            "Optional value specifying the minimum confidence in the face match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%. ",
        }),
      ]),
    ),
  },
  { ref: 'SearchFacesRequest' },
)

export type SearchFacesRequest = Static<typeof SearchFacesRequestSchema>

export const SearchFacesByImageResponseSchema = Type.Object(
  {
    SearchedFaceBoundingBox: Type.Optional(
      Type.Intersect([
        BoundingBoxSchema,
        Type.Any({
          description:
            'The bounding box around the face in the input image that Amazon Rekognition used for the search.',
        }),
      ]),
    ),
    SearchedFaceConfidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'The level of confidence that the <code>searchedFaceBoundingBox</code>, contains a face.',
        }),
      ]),
    ),
    FaceMatches: Type.Optional(
      Type.Intersect([
        FaceMatchListSchema,
        Type.Any({
          description:
            'An array of faces that match the input face, along with the confidence in the match.',
        }),
      ]),
    ),
    FaceModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchFacesByImageResponse',
    examples: [
      {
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
    ],
  },
)

export type SearchFacesByImageResponse = Static<typeof SearchFacesByImageResponseSchema>

export const SearchFacesByImageRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'ID of the collection to search.' }),
    ]),
    Image: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
    ]),
    MaxFaces: Type.Optional(
      Type.Intersect([
        MaxFacesSchema,
        Type.Any({
          description:
            'Maximum number of faces to return. The operation returns the maximum number of faces with the highest confidence in the match.',
        }),
      ]),
    ),
    FaceMatchThreshold: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            "(Optional) Specifies the minimum confidence in the face match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%.",
        }),
      ]),
    ),
    QualityFilter: Type.Optional(
      Type.Intersect([
        QualityFilterSchema,
        Type.Any({
          description:
            "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't searched for in the collection. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. The default value is <code>NONE</code>. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
        }),
      ]),
    ),
  },
  { ref: 'SearchFacesByImageRequest' },
)

export type SearchFacesByImageRequest = Static<typeof SearchFacesByImageRequestSchema>

export const MatchedUserSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: 'A provided ID for the UserID. Unique within the collection.' }),
      ]),
    ),
    UserStatus: Type.Optional(
      Type.Intersect([
        UserStatusSchema,
        Type.Any({ description: 'The status of the user matched to a provided FaceID.' }),
      ]),
    ),
  },
  { ref: 'MatchedUser', description: 'Contains metadata for a UserID matched with a given face.' },
)

export type MatchedUser = Static<typeof MatchedUserSchema>

export const UserMatchSchema = Type.Object(
  {
    Similarity: Type.Optional(
      Type.Intersect([PercentSchema, Type.Any({ description: ' Describes the UserID metadata.' })]),
    ),
    User: Type.Optional(
      Type.Intersect([
        MatchedUserSchema,
        Type.Any({ description: ' Confidence in the match of this UserID with the input face. ' }),
      ]),
    ),
  },
  {
    ref: 'UserMatch',
    description:
      'Provides UserID metadata along with the confidence in the match of this UserID with the input face.',
  },
)

export type UserMatch = Static<typeof UserMatchSchema>

export const UserMatchListSchema = Type.Array(UserMatchSchema, {
  ref: 'UserMatchList',
  maxItems: 500,
})

export type UserMatchList = Static<typeof UserMatchListSchema>

export const SearchedFaceSchema = Type.Object(
  {
    FaceId: Type.Optional(
      Type.Intersect([
        FaceIdSchema,
        Type.Any({ description: ' Unique identifier assigned to the face.' }),
      ]),
    ),
  },
  {
    ref: 'SearchedFace',
    description:
      'Provides face metadata such as FaceId, BoundingBox, Confidence of the input face used for search.',
  },
)

export type SearchedFace = Static<typeof SearchedFaceSchema>

export const SearchedUserSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({ description: ' A provided ID for the UserID. Unique within the collection. ' }),
      ]),
    ),
  },
  {
    ref: 'SearchedUser',
    description: 'Contains metadata about a User searched for within a collection.',
  },
)

export type SearchedUser = Static<typeof SearchedUserSchema>

export const SearchUsersResponseSchema = Type.Object(
  {
    UserMatches: Type.Optional(
      Type.Intersect([
        UserMatchListSchema,
        Type.Any({
          description:
            'An array of UserMatch objects that matched the input face along with the confidence in the match. Array will be empty if there are no matches.',
        }),
      ]),
    ),
    FaceModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version number of the face detection model associated with the input CollectionId.',
        }),
      ]),
    ),
    SearchedFace: Type.Optional(
      Type.Intersect([
        SearchedFaceSchema,
        Type.Any({
          description:
            'Contains the ID of a face that was used to search for matches in a collection.',
        }),
      ]),
    ),
    SearchedUser: Type.Optional(
      Type.Intersect([
        SearchedUserSchema,
        Type.Any({
          description:
            'Contains the ID of the UserID that was used to search for matches in a collection.',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchUsersResponse',
    examples: [
      {
        FaceModelVersion: '6',
        SearchedUser: { UserId: 'DemoUser' },
        UserMatches: [
          { Similarity: 99.88186645507812, User: { UserId: 'demoUser1', UserStatus: 'ACTIVE' } },
        ],
      },
    ],
  },
)

export type SearchUsersResponse = Static<typeof SearchUsersResponseSchema>

export const SearchUsersRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({
        description:
          'The ID of an existing collection containing the UserID, used with a UserId or FaceId. If a FaceId is provided, UserId isn’t required to be present in the Collection.',
      }),
    ]),
    UserId: Type.Optional(
      Type.Intersect([UserIdSchema, Type.Any({ description: 'ID for the existing User.' })]),
    ),
    FaceId: Type.Optional(
      Type.Intersect([FaceIdSchema, Type.Any({ description: 'ID for the existing face.' })]),
    ),
    UserMatchThreshold: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'Optional value that specifies the minimum confidence in the matched UserID to return. Default value of 80.',
        }),
      ]),
    ),
    MaxUsers: Type.Optional(
      Type.Intersect([
        MaxUserResultsSchema,
        Type.Any({ description: 'Maximum number of identities to return.' }),
      ]),
    ),
  },
  { ref: 'SearchUsersRequest' },
)

export type SearchUsersRequest = Static<typeof SearchUsersRequestSchema>

export const SearchedFaceDetailsSchema = Type.Object(
  { FaceDetail: Type.Optional(FaceDetailSchema) },
  {
    ref: 'SearchedFaceDetails',
    description: 'Contains data regarding the input face used for a search.',
  },
)

export type SearchedFaceDetails = Static<typeof SearchedFaceDetailsSchema>

export const UnsearchedFaceReasonSchema = Type.Union(
  [
    Type.Literal('FACE_NOT_LARGEST'),
    Type.Literal('EXCEEDS_MAX_FACES'),
    Type.Literal('EXTREME_POSE'),
    Type.Literal('LOW_BRIGHTNESS'),
    Type.Literal('LOW_SHARPNESS'),
    Type.Literal('LOW_CONFIDENCE'),
    Type.Literal('SMALL_BOUNDING_BOX'),
    Type.Literal('LOW_FACE_QUALITY'),
  ],
  { ref: 'UnsearchedFaceReason' },
)

export type UnsearchedFaceReason = Static<typeof UnsearchedFaceReasonSchema>

export const UnsearchedFaceReasonsSchema = Type.Array(UnsearchedFaceReasonSchema, {
  ref: 'UnsearchedFaceReasons',
})

export type UnsearchedFaceReasons = Static<typeof UnsearchedFaceReasonsSchema>

export const UnsearchedFaceSchema = Type.Object(
  {
    FaceDetails: Type.Optional(FaceDetailSchema),
    Reasons: Type.Optional(
      Type.Intersect([
        UnsearchedFaceReasonsSchema,
        Type.Any({ description: " Reasons why a face wasn't used for Search. " }),
      ]),
    ),
  },
  {
    ref: 'UnsearchedFace',
    description:
      "Face details inferred from the image but not used for search. The response attribute contains reasons for why a face wasn't used for Search. ",
  },
)

export type UnsearchedFace = Static<typeof UnsearchedFaceSchema>

export const UnsearchedFacesListSchema = Type.Array(UnsearchedFaceSchema, {
  ref: 'UnsearchedFacesList',
})

export type UnsearchedFacesList = Static<typeof UnsearchedFacesListSchema>

export const SearchUsersByImageResponseSchema = Type.Object(
  {
    UserMatches: Type.Optional(
      Type.Intersect([
        UserMatchListSchema,
        Type.Any({
          description:
            'An array of UserID objects that matched the input face, along with the confidence in the match. The returned structure will be empty if there are no matches. Returned if the SearchUsersByImageResponse action is successful.',
        }),
      ]),
    ),
    FaceModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Version number of the face detection model associated with the input collection CollectionId.',
        }),
      ]),
    ),
    SearchedFace: Type.Optional(
      Type.Intersect([
        SearchedFaceDetailsSchema,
        Type.Any({
          description:
            'A list of FaceDetail objects containing the BoundingBox for the largest face in image, as well as the confidence in the bounding box, that was searched for matches. If no valid face is detected in the image the response will contain no SearchedFace object.',
        }),
      ]),
    ),
    UnsearchedFaces: Type.Optional(
      Type.Intersect([
        UnsearchedFacesListSchema,
        Type.Any({
          description:
            "List of UnsearchedFace objects. Contains the face details infered from the specified image but not used for search. Contains reasons that describe why a face wasn't used for Search. ",
        }),
      ]),
    ),
  },
  {
    ref: 'SearchUsersByImageResponse',
    examples: [
      {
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
    ],
  },
)

export type SearchUsersByImageResponse = Static<typeof SearchUsersByImageResponseSchema>

export const SearchUsersByImageRequestSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({ description: 'The ID of an existing collection containing the UserID.' }),
    ]),
    Image: ImageSchema,
    UserMatchThreshold: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            'Specifies the minimum confidence in the UserID match to return. Default value is 80.',
        }),
      ]),
    ),
    MaxUsers: Type.Optional(
      Type.Intersect([
        MaxUserResultsSchema,
        Type.Any({ description: 'Maximum number of UserIDs to return.' }),
      ]),
    ),
    QualityFilter: Type.Optional(
      Type.Intersect([
        QualityFilterSchema,
        Type.Any({
          description:
            "A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't searched for in the collection. The default value is NONE.",
        }),
      ]),
    ),
  },
  { ref: 'SearchUsersByImageRequest' },
)

export type SearchUsersByImageRequest = Static<typeof SearchUsersByImageRequestSchema>

export const StartCelebrityRecognitionResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier for the celebrity recognition analysis job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetCelebrityRecognition</code>.',
        }),
      ]),
    ),
  },
  { ref: 'StartCelebrityRecognitionResponse' },
)

export type StartCelebrityRecognitionResponse = Static<
  typeof StartCelebrityRecognitionResponseSchema
>

export const NotificationChannelSchema = Type.Object(
  {
    SNSTopicArn: Type.Intersect([
      SNSTopicArnSchema,
      Type.Any({
        description:
          'The Amazon SNS topic to which Amazon Rekognition posts the completion status.',
      }),
    ]),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of an IAM role that gives Amazon Rekognition publishing permissions to the Amazon SNS topic. ',
      }),
    ]),
  },
  {
    ref: 'NotificationChannel',
    description:
      'The Amazon Simple Notification Service topic to which Amazon Rekognition publishes the completion status of a video analysis operation. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html">Calling Amazon Rekognition Video operations</a>. Note that the Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/api-video-roles.html#api-video-roles-all-topics">Giving access to multiple Amazon SNS topics</a>.',
  },
)

export type NotificationChannel = Static<typeof NotificationChannelSchema>

export const StartCelebrityRecognitionRequestSchema = Type.Object(
  {
    Video: Type.Intersect([
      VideoSchema,
      Type.Any({
        description:
          'The video in which you want to recognize celebrities. The video must be stored in an Amazon S3 bucket.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartCelebrityRecognition</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(
      Type.Intersect([
        NotificationChannelSchema,
        Type.Any({
          description:
            'The Amazon SNS topic ARN that you want Amazon Rekognition Video to publish the completion status of the celebrity recognition analysis to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
      ]),
    ),
  },
  { ref: 'StartCelebrityRecognitionRequest' },
)

export type StartCelebrityRecognitionRequest = Static<typeof StartCelebrityRecognitionRequestSchema>

export const VideoTooLargeExceptionSchema = Type.Any({ ref: 'VideoTooLargeException' })

export type VideoTooLargeException = Static<typeof VideoTooLargeExceptionSchema>

export const StartContentModerationResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier for the content analysis job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetContentModeration</code>.',
        }),
      ]),
    ),
  },
  { ref: 'StartContentModerationResponse' },
)

export type StartContentModerationResponse = Static<typeof StartContentModerationResponseSchema>

export const StartContentModerationRequestSchema = Type.Object(
  {
    Video: Type.Intersect([
      VideoSchema,
      Type.Any({
        description:
          'The video in which you want to detect inappropriate, unwanted, or offensive content. The video must be stored in an Amazon S3 bucket.',
      }),
    ]),
    MinConfidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            "Specifies the minimum confidence that Amazon Rekognition must have in order to return a moderated content label. Confidence represents how certain Amazon Rekognition is that the moderated content is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition doesn't return any moderated content labels with a confidence level lower than this specified value. If you don't specify <code>MinConfidence</code>, <code>GetContentModeration</code> returns labels with confidence values greater than or equal to 50 percent.",
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartContentModeration</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(
      Type.Intersect([
        NotificationChannelSchema,
        Type.Any({
          description:
            'The Amazon SNS topic ARN that you want Amazon Rekognition Video to publish the completion status of the content analysis to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
      ]),
    ),
  },
  { ref: 'StartContentModerationRequest' },
)

export type StartContentModerationRequest = Static<typeof StartContentModerationRequestSchema>

export const StartFaceDetectionResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier for the face detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetFaceDetection</code>.',
        }),
      ]),
    ),
  },
  { ref: 'StartFaceDetectionResponse' },
)

export type StartFaceDetectionResponse = Static<typeof StartFaceDetectionResponseSchema>

export const FaceAttributesSchema = Type.Union([Type.Literal('DEFAULT'), Type.Literal('ALL')], {
  ref: 'FaceAttributes',
})

export type FaceAttributes = Static<typeof FaceAttributesSchema>

export const StartFaceDetectionRequestSchema = Type.Object(
  {
    Video: Type.Intersect([
      VideoSchema,
      Type.Any({
        description:
          'The video in which you want to detect faces. The video must be stored in an Amazon S3 bucket.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartFaceDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(
      Type.Intersect([
        NotificationChannelSchema,
        Type.Any({
          description:
            'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the face detection operation. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
        }),
      ]),
    ),
    FaceAttributes: Type.Optional(
      Type.Intersect([
        FaceAttributesSchema,
        Type.Any({
          description:
            '<p>The face attributes you want returned.</p> <p> <code>DEFAULT</code> - The following subset of facial attributes are returned: BoundingBox, Confidence, Pose, Quality and Landmarks. </p> <p> <code>ALL</code> - All facial attributes are returned.</p>',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
      ]),
    ),
  },
  { ref: 'StartFaceDetectionRequest' },
)

export type StartFaceDetectionRequest = Static<typeof StartFaceDetectionRequestSchema>

export const StartFaceSearchResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier for the search job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetFaceSearch</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'StartFaceSearchResponse' },
)

export type StartFaceSearchResponse = Static<typeof StartFaceSearchResponseSchema>

export const StartFaceSearchRequestSchema = Type.Object(
  {
    Video: Type.Intersect([
      VideoSchema,
      Type.Any({
        description:
          'The video you want to search. The video must be stored in an Amazon S3 bucket. ',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartFaceSearch</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
      ]),
    ),
    FaceMatchThreshold: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            "The minimum confidence in the person match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%.",
        }),
      ]),
    ),
    CollectionId: Type.Intersect([
      CollectionIdSchema,
      Type.Any({
        description: 'ID of the collection that contains the faces you want to search for.',
      }),
    ]),
    NotificationChannel: Type.Optional(
      Type.Intersect([
        NotificationChannelSchema,
        Type.Any({
          description:
            'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the search. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
      ]),
    ),
  },
  { ref: 'StartFaceSearchRequest' },
)

export type StartFaceSearchRequest = Static<typeof StartFaceSearchRequestSchema>

export const StartLabelDetectionResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier for the label detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetLabelDetection</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'StartLabelDetectionResponse' },
)

export type StartLabelDetectionResponse = Static<typeof StartLabelDetectionResponseSchema>

export const LabelDetectionFeatureNameSchema = Type.Literal('GENERAL_LABELS', {
  ref: 'LabelDetectionFeatureName',
})

export type LabelDetectionFeatureName = Static<typeof LabelDetectionFeatureNameSchema>

export const LabelDetectionFeatureListSchema = Type.Array(LabelDetectionFeatureNameSchema, {
  ref: 'LabelDetectionFeatureList',
  minItems: 0,
  maxItems: 1,
})

export type LabelDetectionFeatureList = Static<typeof LabelDetectionFeatureListSchema>

export const LabelDetectionSettingsSchema = Type.Object(
  { GeneralLabels: Type.Optional(GeneralLabelsSettingsSchema) },
  {
    ref: 'LabelDetectionSettings',
    description:
      'Contains the specified filters that should be applied to a list of returned GENERAL_LABELS.',
  },
)

export type LabelDetectionSettings = Static<typeof LabelDetectionSettingsSchema>

export const StartLabelDetectionRequestSchema = Type.Object(
  {
    Video: Type.Intersect([
      VideoSchema,
      Type.Any({
        description:
          'The video in which you want to detect labels. The video must be stored in an Amazon S3 bucket.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartLabelDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
      ]),
    ),
    MinConfidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description:
            "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected label. Confidence represents how certain Amazon Rekognition is that a label is correctly identified.0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any labels with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinConfidence</code>, the operation returns labels and bounding boxes (if detected) with confidence values greater than or equal to 50 percent.</p>",
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(
      Type.Intersect([
        NotificationChannelSchema,
        Type.Any({
          description:
            'The Amazon SNS topic ARN you want Amazon Rekognition Video to publish the completion status of the label detection operation to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
      ]),
    ),
    Features: Type.Optional(
      Type.Intersect([
        LabelDetectionFeatureListSchema,
        Type.Any({
          description:
            'The features to return after video analysis. You can specify that GENERAL_LABELS are returned.',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        LabelDetectionSettingsSchema,
        Type.Any({
          description:
            'The settings for a StartLabelDetection request.Contains the specified parameters for the label detection request of an asynchronous label analysis operation. Settings can include filters for GENERAL_LABELS.',
        }),
      ]),
    ),
  },
  { ref: 'StartLabelDetectionRequest' },
)

export type StartLabelDetectionRequest = Static<typeof StartLabelDetectionRequestSchema>

export const StartPersonTrackingResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier for the person detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetPersonTracking</code>.',
        }),
      ]),
    ),
  },
  { ref: 'StartPersonTrackingResponse' },
)

export type StartPersonTrackingResponse = Static<typeof StartPersonTrackingResponseSchema>

export const StartPersonTrackingRequestSchema = Type.Object(
  {
    Video: Type.Intersect([
      VideoSchema,
      Type.Any({
        description:
          'The video in which you want to detect people. The video must be stored in an Amazon S3 bucket.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartPersonTracking</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(
      Type.Intersect([
        NotificationChannelSchema,
        Type.Any({
          description:
            'The Amazon SNS topic ARN you want Amazon Rekognition Video to publish the completion status of the people detection operation to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
      ]),
    ),
  },
  { ref: 'StartPersonTrackingRequest' },
)

export type StartPersonTrackingRequest = Static<typeof StartPersonTrackingRequestSchema>

export const StartProjectVersionResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ProjectVersionStatusSchema,
        Type.Any({ description: 'The current running status of the model. ' }),
      ]),
    ),
  },
  { ref: 'StartProjectVersionResponse', examples: [{ Status: 'STARTING' }] },
)

export type StartProjectVersionResponse = Static<typeof StartProjectVersionResponseSchema>

export const StartProjectVersionRequestSchema = Type.Object(
  {
    ProjectVersionArn: Type.Intersect([
      ProjectVersionArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name(ARN) of the model version that you want to start.',
      }),
    ]),
    MinInferenceUnits: Type.Intersect([
      InferenceUnitsSchema,
      Type.Any({
        description:
          '<p>The minimum number of inference units to use. A single inference unit represents 1 hour of processing. </p> <p>For information about the number of transactions per second (TPS) that an inference unit can support, see <i>Running a trained Amazon Rekognition Custom Labels model</i> in the Amazon Rekognition Custom Labels Guide. </p> <p>Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. </p>',
      }),
    ]),
    MaxInferenceUnits: Type.Optional(
      Type.Intersect([
        InferenceUnitsSchema,
        Type.Any({
          description:
            "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Rekognition Custom Labels doesn't auto-scale the model.",
        }),
      ]),
    ),
  },
  { ref: 'StartProjectVersionRequest' },
)

export type StartProjectVersionRequest = Static<typeof StartProjectVersionRequestSchema>

export const StartSegmentDetectionResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Unique identifier for the segment detection job. The <code>JobId</code> is returned from <code>StartSegmentDetection</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'StartSegmentDetectionResponse' },
)

export type StartSegmentDetectionResponse = Static<typeof StartSegmentDetectionResponseSchema>

export const MaxPixelThresholdSchema = Type.Number({
  ref: 'MaxPixelThreshold',
  minimum: 0,
  maximum: 1,
})

export type MaxPixelThreshold = Static<typeof MaxPixelThresholdSchema>

export const MinCoveragePercentageSchema = Type.Number({
  ref: 'MinCoveragePercentage',
  minimum: 0,
  maximum: 100,
})

export type MinCoveragePercentage = Static<typeof MinCoveragePercentageSchema>

export const BlackFrameSchema = Type.Object(
  {
    MaxPixelThreshold: Type.Optional(
      Type.Intersect([
        MaxPixelThresholdSchema,
        Type.Any({
          description:
            '<p> A threshold used to determine the maximum luminance value for a pixel to be considered black. In a full color range video, luminance values range from 0-255. A pixel value of 0 is pure black, and the most strict filter. The maximum black pixel value is computed as follows: max_black_pixel_value = minimum_luminance + MaxPixelThreshold *luminance_range. </p> <p>For example, for a full range video with BlackPixelThreshold = 0.1, max_black_pixel_value is 0 + 0.1 * (255-0) = 25.5.</p> <p>The default value of MaxPixelThreshold is 0.2, which maps to a max_black_pixel_value of 51 for a full range video. You can lower this threshold to be more strict on black levels.</p>',
        }),
      ]),
    ),
    MinCoveragePercentage: Type.Optional(
      Type.Intersect([
        MinCoveragePercentageSchema,
        Type.Any({
          description:
            '<p> The minimum percentage of pixels in a frame that need to have a luminance below the max_black_pixel_value for a frame to be considered a black frame. Luminance is calculated using the BT.709 matrix. </p> <p>The default value is 99, which means at least 99% of all pixels in the frame are black pixels as per the <code>MaxPixelThreshold</code> set. You can reduce this value to allow more noise on the black frame.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'BlackFrame',
    description:
      ' A filter that allows you to control the black frame detection by specifying the black levels and pixel coverage of black pixels in a frame. As videos can come from multiple sources, formats, and time periods, they may contain different standards and varying noise levels for black frames that need to be accounted for. For more information, see <a>StartSegmentDetection</a>. ',
  },
)

export type BlackFrame = Static<typeof BlackFrameSchema>

export const StartTechnicalCueDetectionFilterSchema = Type.Object(
  {
    MinSegmentConfidence: Type.Optional(
      Type.Intersect([
        SegmentConfidenceSchema,
        Type.Any({
          description:
            "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected segment. Confidence represents how certain Amazon Rekognition is that a segment is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any segments with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinSegmentConfidence</code>, <code>GetSegmentDetection</code> returns segments with confidence values greater than or equal to 50 percent.</p>",
        }),
      ]),
    ),
    BlackFrame: Type.Optional(
      Type.Intersect([
        BlackFrameSchema,
        Type.Any({
          description:
            ' A filter that allows you to control the black frame detection by specifying the black levels and pixel coverage of black pixels in a frame. Videos can come from multiple sources, formats, and time periods, with different standards and varying noise levels for black frames that need to be accounted for. ',
        }),
      ]),
    ),
  },
  {
    ref: 'StartTechnicalCueDetectionFilter',
    description:
      'Filters for the technical segments returned by <a>GetSegmentDetection</a>. For more information, see <a>StartSegmentDetectionFilters</a>.',
  },
)

export type StartTechnicalCueDetectionFilter = Static<typeof StartTechnicalCueDetectionFilterSchema>

export const StartShotDetectionFilterSchema = Type.Object(
  {
    MinSegmentConfidence: Type.Optional(
      Type.Intersect([
        SegmentConfidenceSchema,
        Type.Any({
          description:
            "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected segment. Confidence represents how certain Amazon Rekognition is that a segment is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any segments with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinSegmentConfidence</code>, the <code>GetSegmentDetection</code> returns segments with confidence values greater than or equal to 50 percent.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'StartShotDetectionFilter',
    description:
      'Filters for the shot detection segments returned by <code>GetSegmentDetection</code>. For more information, see <a>StartSegmentDetectionFilters</a>.',
  },
)

export type StartShotDetectionFilter = Static<typeof StartShotDetectionFilterSchema>

export const StartSegmentDetectionFiltersSchema = Type.Object(
  {
    TechnicalCueFilter: Type.Optional(
      Type.Intersect([
        StartTechnicalCueDetectionFilterSchema,
        Type.Any({ description: 'Filters that are specific to technical cues.' }),
      ]),
    ),
    ShotFilter: Type.Optional(
      Type.Intersect([
        StartShotDetectionFilterSchema,
        Type.Any({ description: 'Filters that are specific to shot detections.' }),
      ]),
    ),
  },
  {
    ref: 'StartSegmentDetectionFilters',
    description:
      'Filters applied to the technical cue or shot detection segments. For more information, see <a>StartSegmentDetection</a>. ',
  },
)

export type StartSegmentDetectionFilters = Static<typeof StartSegmentDetectionFiltersSchema>

export const SegmentTypesSchema = Type.Array(SegmentTypeSchema, {
  ref: 'SegmentTypes',
  minItems: 1,
})

export type SegmentTypes = Static<typeof SegmentTypesSchema>

export const StartSegmentDetectionRequestSchema = Type.Object(
  {
    Video: VideoSchema,
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartSegmentDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(
      Type.Intersect([
        NotificationChannelSchema,
        Type.Any({
          description:
            'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the segment detection operation. Note that the Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
        }),
      ]),
    ),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        StartSegmentDetectionFiltersSchema,
        Type.Any({ description: 'Filters for technical cue or shot detection.' }),
      ]),
    ),
    SegmentTypes: Type.Intersect([
      SegmentTypesSchema,
      Type.Any({
        description:
          'An array of segment types to detect in the video. Valid values are TECHNICAL_CUE and SHOT.',
      }),
    ]),
  },
  { ref: 'StartSegmentDetectionRequest' },
)

export type StartSegmentDetectionRequest = Static<typeof StartSegmentDetectionRequestSchema>

export const StartStreamProcessorSessionIdSchema = Type.String({
  ref: 'StartStreamProcessorSessionId',
})

export type StartStreamProcessorSessionId = Static<typeof StartStreamProcessorSessionIdSchema>

export const StartStreamProcessorResponseSchema = Type.Object(
  {
    SessionId: Type.Optional(
      Type.Intersect([
        StartStreamProcessorSessionIdSchema,
        Type.Any({ description: ' A unique identifier for the stream processing session. ' }),
      ]),
    ),
  },
  { ref: 'StartStreamProcessorResponse' },
)

export type StartStreamProcessorResponse = Static<typeof StartStreamProcessorResponseSchema>

export const KinesisVideoStreamFragmentNumberSchema = Type.String({
  ref: 'KinesisVideoStreamFragmentNumber',
  pattern: '^[0-9]+$',
  minLength: 1,
  maxLength: 128,
})

export type KinesisVideoStreamFragmentNumber = Static<typeof KinesisVideoStreamFragmentNumberSchema>

export const KinesisVideoStreamStartSelectorSchema = Type.Object(
  {
    ProducerTimestamp: Type.Optional(
      Type.Intersect([
        ULongSchema,
        Type.Any({
          description:
            ' The timestamp from the producer corresponding to the fragment, in milliseconds, expressed in unix time format. ',
        }),
      ]),
    ),
    FragmentNumber: Type.Optional(
      Type.Intersect([
        KinesisVideoStreamFragmentNumberSchema,
        Type.Any({
          description:
            ' The unique identifier of the fragment. This value monotonically increases based on the ingestion order. ',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisVideoStreamStartSelector',
    description:
      'Specifies the starting point in a Kinesis stream to start processing. You can use the producer timestamp or the fragment number. One of either producer timestamp or fragment number is required. If you use the producer timestamp, you must put the time in milliseconds. For more information about fragment numbers, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_reader_Fragment.html">Fragment</a>. ',
  },
)

export type KinesisVideoStreamStartSelector = Static<typeof KinesisVideoStreamStartSelectorSchema>

export const StreamProcessingStartSelectorSchema = Type.Object(
  {
    KVSStreamStartSelector: Type.Optional(
      Type.Intersect([
        KinesisVideoStreamStartSelectorSchema,
        Type.Any({
          description:
            ' Specifies the starting point in the stream to start processing. This can be done with a producer timestamp or a fragment number in a Kinesis stream. ',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamProcessingStartSelector',
    description:
      'This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.',
  },
)

export type StreamProcessingStartSelector = Static<typeof StreamProcessingStartSelectorSchema>

export const MaxDurationInSecondsULongSchema = Type.Integer({
  ref: 'MaxDurationInSecondsULong',
  minimum: 1,
  maximum: 120,
})

export type MaxDurationInSecondsULong = Static<typeof MaxDurationInSecondsULongSchema>

export const StreamProcessingStopSelectorSchema = Type.Object(
  {
    MaxDurationInSeconds: Type.Optional(
      Type.Intersect([
        MaxDurationInSecondsULongSchema,
        Type.Any({
          description:
            ' Specifies the maximum amount of time in seconds that you want the stream to be processed. The largest amount of time is 2 minutes. The default is 10 seconds. ',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamProcessingStopSelector',
    description:
      ' Specifies when to stop processing the stream. You can specify a maximum amount of time to process the video. ',
  },
)

export type StreamProcessingStopSelector = Static<typeof StreamProcessingStopSelectorSchema>

export const StartStreamProcessorRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StreamProcessorNameSchema,
      Type.Any({ description: 'The name of the stream processor to start processing.' }),
    ]),
    StartSelector: Type.Optional(
      Type.Intersect([
        StreamProcessingStartSelectorSchema,
        Type.Any({
          description:
            '<p> Specifies the starting point in the Kinesis stream to start processing. You can use the producer timestamp or the fragment number. If you use the producer timestamp, you must put the time in milliseconds. For more information about fragment numbers, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_reader_Fragment.html">Fragment</a>. </p> <p>This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.</p>',
        }),
      ]),
    ),
    StopSelector: Type.Optional(
      Type.Intersect([
        StreamProcessingStopSelectorSchema,
        Type.Any({
          description:
            '<p> Specifies when to stop processing the stream. You can specify a maximum amount of time to process the video. </p> <p>This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartStreamProcessorRequest' },
)

export type StartStreamProcessorRequest = Static<typeof StartStreamProcessorRequestSchema>

export const StartTextDetectionResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'Identifier for the text detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetTextDetection</code>.',
        }),
      ]),
    ),
  },
  { ref: 'StartTextDetectionResponse' },
)

export type StartTextDetectionResponse = Static<typeof StartTextDetectionResponseSchema>

export const StartTextDetectionFiltersSchema = Type.Object(
  {
    WordFilter: Type.Optional(
      Type.Intersect([
        DetectionFilterSchema,
        Type.Any({
          description: 'Filters focusing on qualities of the text, such as confidence or size.',
        }),
      ]),
    ),
    RegionsOfInterest: Type.Optional(
      Type.Intersect([
        RegionsOfInterestSchema,
        Type.Any({
          description:
            'Filter focusing on a certain area of the frame. Uses a <code>BoundingBox</code> object to set the region of the screen.',
        }),
      ]),
    ),
  },
  {
    ref: 'StartTextDetectionFilters',
    description:
      "Set of optional parameters that let you set the criteria text must meet to be included in your response. <code>WordFilter</code> looks at a word's height, width and minimum confidence. <code>RegionOfInterest</code> lets you set a specific region of the screen to look for text in.",
  },
)

export type StartTextDetectionFilters = Static<typeof StartTextDetectionFiltersSchema>

export const StartTextDetectionRequestSchema = Type.Object(
  {
    Video: VideoSchema,
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentaly started more than once.',
        }),
      ]),
    ),
    NotificationChannel: Type.Optional(NotificationChannelSchema),
    JobTag: Type.Optional(
      Type.Intersect([
        JobTagSchema,
        Type.Any({
          description:
            'An identifier returned in the completion status published by your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        StartTextDetectionFiltersSchema,
        Type.Any({
          description:
            'Optional parameters that let you set criteria the text must meet to be included in your response.',
        }),
      ]),
    ),
  },
  { ref: 'StartTextDetectionRequest' },
)

export type StartTextDetectionRequest = Static<typeof StartTextDetectionRequestSchema>

export const StopProjectVersionResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        ProjectVersionStatusSchema,
        Type.Any({ description: 'The current status of the stop operation. ' }),
      ]),
    ),
  },
  { ref: 'StopProjectVersionResponse', examples: [{ Status: 'STOPPING' }] },
)

export type StopProjectVersionResponse = Static<typeof StopProjectVersionResponseSchema>

export const StopProjectVersionRequestSchema = Type.Object(
  {
    ProjectVersionArn: Type.Intersect([
      ProjectVersionArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the model version that you want to delete.</p> <p>This operation requires permissions to perform the <code>rekognition:StopProjectVersion</code> action.</p>',
      }),
    ]),
  },
  { ref: 'StopProjectVersionRequest' },
)

export type StopProjectVersionRequest = Static<typeof StopProjectVersionRequestSchema>

export const StopStreamProcessorResponseSchema = Type.Object(
  {},
  { ref: 'StopStreamProcessorResponse' },
)

export type StopStreamProcessorResponse = Static<typeof StopStreamProcessorResponseSchema>

export const StopStreamProcessorRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StreamProcessorNameSchema,
      Type.Any({
        description: 'The name of a stream processor created by <a>CreateStreamProcessor</a>.',
      }),
    ]),
  },
  { ref: 'StopStreamProcessorRequest' },
)

export type StopStreamProcessorRequest = Static<typeof StopStreamProcessorRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          ' Amazon Resource Name (ARN) of the model, collection, or stream processor that you want to assign the tags to. ',
      }),
    ]),
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: ' The key-value tags to assign to the resource. ' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          ' Amazon Resource Name (ARN) of the model, collection, or stream processor that you want to remove the tags from. ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: ' A list of the tags that you want to remove. ' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDatasetEntriesResponseSchema = Type.Object(
  {},
  { ref: 'UpdateDatasetEntriesResponse', examples: [{}] },
)

export type UpdateDatasetEntriesResponse = Static<typeof UpdateDatasetEntriesResponseSchema>

export const GroundTruthBlobSchema = Type.String({
  ref: 'GroundTruthBlob',
  minLength: 1,
  maxLength: 5242880,
})

export type GroundTruthBlob = Static<typeof GroundTruthBlobSchema>

export const DatasetChangesSchema = Type.Object(
  {
    GroundTruth: Type.Intersect([
      GroundTruthBlobSchema,
      Type.Any({
        description:
          "<p>A Base64-encoded binary data object containing one or JSON lines that either update the dataset or are additions to the dataset. You change a dataset by calling <a>UpdateDatasetEntries</a>. If you are using an AWS SDK to call <code>UpdateDatasetEntries</code>, you don't need to encode <code>Changes</code> as the SDK encodes the data for you. </p> <p>For example JSON lines, see Image-Level labels in manifest files and and Object localization in manifest files in the <i>Amazon Rekognition Custom Labels Developer Guide</i>. </p>",
      }),
    ]),
  },
  {
    ref: 'DatasetChanges',
    description:
      " Describes updates or additions to a dataset. A Single update or addition is an entry (JSON Line) that provides information about a single image. To update an existing entry, you match the <code>source-ref</code> field of the update entry with the <code>source-ref</code> filed of the entry that you want to update. If the <code>source-ref</code> field doesn't match an existing entry, the entry is added to dataset as a new entry. ",
  },
)

export type DatasetChanges = Static<typeof DatasetChangesSchema>

export const UpdateDatasetEntriesRequestSchema = Type.Object(
  {
    DatasetArn: Type.Intersect([
      DatasetArnSchema,
      Type.Any({
        description: ' The Amazon Resource Name (ARN) of the dataset that you want to update. ',
      }),
    ]),
    Changes: Type.Intersect([
      DatasetChangesSchema,
      Type.Any({ description: ' The changes that you want to make to the dataset. ' }),
    ]),
  },
  { ref: 'UpdateDatasetEntriesRequest' },
)

export type UpdateDatasetEntriesRequest = Static<typeof UpdateDatasetEntriesRequestSchema>

export const UpdateStreamProcessorResponseSchema = Type.Object(
  {},
  { ref: 'UpdateStreamProcessorResponse' },
)

export type UpdateStreamProcessorResponse = Static<typeof UpdateStreamProcessorResponseSchema>

export const ConnectedHomeSettingsForUpdateSchema = Type.Object(
  {
    Labels: Type.Optional(
      Type.Intersect([
        ConnectedHomeLabelsSchema,
        Type.Any({
          description:
            ' Specifies what you want to detect in the video, such as people, packages, or pets. The current valid labels you can include in this list are: "PERSON", "PET", "PACKAGE", and "ALL". ',
        }),
      ]),
    ),
    MinConfidence: Type.Optional(
      Type.Intersect([
        PercentSchema,
        Type.Any({
          description: ' The minimum confidence required to label an object in the video. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectedHomeSettingsForUpdate',
    description:
      ' The label detection settings you want to use in your stream processor. This includes the labels you want the stream processor to detect and the minimum confidence level allowed to label objects. ',
  },
)

export type ConnectedHomeSettingsForUpdate = Static<typeof ConnectedHomeSettingsForUpdateSchema>

export const StreamProcessorSettingsForUpdateSchema = Type.Object(
  {
    ConnectedHomeForUpdate: Type.Optional(
      Type.Intersect([
        ConnectedHomeSettingsForUpdateSchema,
        Type.Any({
          description: ' The label detection settings you want to use for your stream processor. ',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamProcessorSettingsForUpdate',
    description:
      ' The stream processor settings that you want to update. <code>ConnectedHome</code> settings can be updated to detect different labels with a different minimum confidence. ',
  },
)

export type StreamProcessorSettingsForUpdate = Static<typeof StreamProcessorSettingsForUpdateSchema>

export const StreamProcessorParameterToDeleteSchema = Type.Union(
  [Type.Literal('ConnectedHomeMinConfidence'), Type.Literal('RegionsOfInterest')],
  { ref: 'StreamProcessorParameterToDelete' },
)

export type StreamProcessorParameterToDelete = Static<typeof StreamProcessorParameterToDeleteSchema>

export const StreamProcessorParametersToDeleteSchema = Type.Array(
  StreamProcessorParameterToDeleteSchema,
  { ref: 'StreamProcessorParametersToDelete' },
)

export type StreamProcessorParametersToDelete = Static<
  typeof StreamProcessorParametersToDeleteSchema
>

export const UpdateStreamProcessorRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StreamProcessorNameSchema,
      Type.Any({ description: ' Name of the stream processor that you want to update. ' }),
    ]),
    SettingsForUpdate: Type.Optional(
      Type.Intersect([
        StreamProcessorSettingsForUpdateSchema,
        Type.Any({
          description:
            ' The stream processor settings that you want to update. Label detection settings can be updated to detect different labels with a different minimum confidence. ',
        }),
      ]),
    ),
    RegionsOfInterestForUpdate: Type.Optional(
      Type.Intersect([
        RegionsOfInterestSchema,
        Type.Any({
          description:
            ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. This is an optional parameter for label detection stream processors. ',
        }),
      ]),
    ),
    DataSharingPreferenceForUpdate: Type.Optional(
      Type.Intersect([
        StreamProcessorDataSharingPreferenceSchema,
        Type.Any({
          description:
            ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
        }),
      ]),
    ),
    ParametersToDelete: Type.Optional(
      Type.Intersect([
        StreamProcessorParametersToDeleteSchema,
        Type.Any({
          description: ' A list of parameters you want to delete from the stream processor. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStreamProcessorRequest' },
)

export type UpdateStreamProcessorRequest = Static<typeof UpdateStreamProcessorRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
