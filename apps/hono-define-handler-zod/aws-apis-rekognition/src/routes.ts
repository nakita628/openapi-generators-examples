import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FaceIdSchema = z
  .string()
  .regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)

export type FaceId = z.infer<typeof FaceIdSchema>

export const AssociatedFaceSchema = z
  .object({
    FaceId: z
      .intersection(
        FaceIdSchema,
        z.any().meta({ description: 'Unique identifier assigned to the face.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides face metadata for the faces that are associated to a specific UserID.',
  })

export type AssociatedFace = z.infer<typeof AssociatedFaceSchema>

export const AssociatedFacesListSchema = z.array(AssociatedFaceSchema).min(0).max(100)

export type AssociatedFacesList = z.infer<typeof AssociatedFacesListSchema>

export const UserIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-:]+/)
  .min(1)
  .max(128)

export type UserId = z.infer<typeof UserIdSchema>

export const PercentSchema = z.float32().min(0).max(100)

export type Percent = z.infer<typeof PercentSchema>

export const UnsuccessfulFaceAssociationReasonSchema = z.enum([
  'FACE_NOT_FOUND',
  'ASSOCIATED_TO_A_DIFFERENT_USER',
  'LOW_MATCH_CONFIDENCE',
])

export type UnsuccessfulFaceAssociationReason = z.infer<
  typeof UnsuccessfulFaceAssociationReasonSchema
>

export const UnsuccessfulFaceAssociationReasonsSchema = z.array(
  UnsuccessfulFaceAssociationReasonSchema,
)

export type UnsuccessfulFaceAssociationReasons = z.infer<
  typeof UnsuccessfulFaceAssociationReasonsSchema
>

export const UnsuccessfulFaceAssociationSchema = z
  .object({
    FaceId: z
      .intersection(
        FaceIdSchema,
        z.any().meta({ description: 'A unique identifier assigned to the face. ' }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        UserIdSchema,
        z
          .any()
          .meta({ description: 'A provided ID for the UserID. Unique within the collection. ' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              "Match confidence with the UserID, provides information regarding if a face association was unsuccessful because it didn't meet UserMatchThreshold.",
          }),
      )
      .exactOptional(),
    Reasons: z
      .intersection(
        UnsuccessfulFaceAssociationReasonsSchema,
        z.any().meta({ description: ' The reason why the association was unsuccessful. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully associated.',
  })

export type UnsuccessfulFaceAssociation = z.infer<typeof UnsuccessfulFaceAssociationSchema>

export const UnsuccessfulFaceAssociationListSchema = z
  .array(UnsuccessfulFaceAssociationSchema)
  .min(0)
  .max(500)

export type UnsuccessfulFaceAssociationList = z.infer<typeof UnsuccessfulFaceAssociationListSchema>

export const UserStatusSchema = z.enum(['ACTIVE', 'UPDATING', 'CREATING', 'CREATED'])

export type UserStatus = z.infer<typeof UserStatusSchema>

export const AssociateFacesResponseSchema = z
  .object({
    AssociatedFaces: z
      .intersection(
        AssociatedFacesListSchema,
        z
          .any()
          .meta({
            description:
              'An array of AssociatedFace objects containing FaceIDs that are successfully associated with the UserID is returned. Returned if the AssociateFaces action is successful.',
          }),
      )
      .exactOptional(),
    UnsuccessfulFaceAssociations: z
      .intersection(
        UnsuccessfulFaceAssociationListSchema,
        z
          .any()
          .meta({
            description:
              'An array of UnsuccessfulAssociation objects containing FaceIDs that are not successfully associated along with the reasons. Returned if the AssociateFaces action is successful.',
          }),
      )
      .exactOptional(),
    UserStatus: z
      .intersection(
        UserStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of an update made to a UserID. Reflects if the UserID has been updated for every requested change.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type AssociateFacesResponse = z.infer<typeof AssociateFacesResponseSchema>

export const CollectionIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-]+/)
  .min(1)
  .max(255)

export type CollectionId = z.infer<typeof CollectionIdSchema>

export const UserFaceIdListSchema = z.array(FaceIdSchema).min(1).max(100)

export type UserFaceIdList = z.infer<typeof UserFaceIdListSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(64)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const AssociateFacesRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'The ID of an existing collection containing the UserID.' }),
  ),
  UserId: z.intersection(
    UserIdSchema,
    z.any().meta({ description: 'The ID for the existing UserID.' }),
  ),
  FaceIds: z.intersection(
    UserFaceIdListSchema,
    z.any().meta({ description: 'An array of FaceIDs to associate with the UserID.' }),
  ),
  UserMatchThreshold: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            'An optional value specifying the minimum confidence in the UserID match to return. The default value is 75.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the request to <code>AssociateFaces</code>. If you use the same token with multiple <code>AssociateFaces</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
        }),
    )
    .exactOptional(),
})

export type AssociateFacesRequest = z.infer<typeof AssociateFacesRequestSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ProvisionedThroughputExceededExceptionSchema = z.any()

export type ProvisionedThroughputExceededException = z.infer<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const IdempotentParameterMismatchExceptionSchema = z.any()

export type IdempotentParameterMismatchException = z.infer<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const FloatSchema = z.float32()

export type Float = z.infer<typeof FloatSchema>

export const BoundingBoxSchema = z
  .object({
    Width: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description: 'Width of the bounding box as a ratio of the overall image width.',
          }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description: 'Height of the bounding box as a ratio of the overall image height.',
          }),
      )
      .exactOptional(),
    Left: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description: 'Left coordinate of the bounding box as a ratio of overall image width.',
          }),
      )
      .exactOptional(),
    Top: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description: 'Top coordinate of the bounding box as a ratio of overall image height.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Identifies the bounding box around the label, face, text, object of interest, or personal protective equipment. The <code>left</code> (x-coordinate) and <code>top</code> (y-coordinate) are coordinates representing the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>The <code>top</code> and <code>left</code> values returned are ratios of the overall image size. For example, if the input image is 700x200 pixels, and the top-left coordinate of the bounding box is 350x50 pixels, the API returns a <code>left</code> value of 0.5 (350/700) and a <code>top</code> value of 0.25 (50/200).</p> <p>The <code>width</code> and <code>height</code> values represent the dimensions of the bounding box as a ratio of the overall image dimension. For example, if the input image is 700x200 pixels, and the bounding box width is 70 pixels, the width returned is 0.1. </p> <note> <p> The bounding box coordinates can have negative values. For example, if Amazon Rekognition is able to detect a face that is at the image edge and is only partially visible, the service can return coordinates that are outside the image bounds and, depending on the image edge, you might get negative values or values greater than 1 for the <code>left</code> or <code>top</code> values. </p> </note>',
  })

export type BoundingBox = z.infer<typeof BoundingBoxSchema>

export const ComparedSourceImageFaceSchema = z
  .object({
    BoundingBox: z
      .intersection(BoundingBoxSchema, z.any().meta({ description: 'Bounding box of the face.' }))
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description: 'Confidence level that the selected bounding box contains a face.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Type that describes the face Amazon Rekognition chose to compare with the faces in the target. This contains a bounding box for the selected face and confidence level that the bounding box contains a face. Note that Amazon Rekognition selects the largest face in the source image for this comparison. ',
  })

export type ComparedSourceImageFace = z.infer<typeof ComparedSourceImageFaceSchema>

export const LandmarkTypeSchema = z.enum([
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
])

export type LandmarkType = z.infer<typeof LandmarkTypeSchema>

export const LandmarkSchema = z
  .object({
    Type: z
      .intersection(LandmarkTypeSchema, z.any().meta({ description: 'Type of landmark.' }))
      .exactOptional(),
    X: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The x-coordinate of the landmark expressed as a ratio of the width of the image. The x-coordinate is measured from the left-side of the image. For example, if the image is 700 pixels wide and the x-coordinate of the landmark is at 350 pixels, this value is 0.5. ',
          }),
      )
      .exactOptional(),
    Y: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The y-coordinate of the landmark expressed as a ratio of the height of the image. The y-coordinate is measured from the top of the image. For example, if the image height is 200 pixels and the y-coordinate of the landmark is at 50 pixels, this value is 0.25.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Indicates the location of the landmark on the face.' })

export type Landmark = z.infer<typeof LandmarkSchema>

export const LandmarksSchema = z.array(LandmarkSchema)

export type Landmarks = z.infer<typeof LandmarksSchema>

export const DegreeSchema = z.float32().min(-180).max(180)

export type Degree = z.infer<typeof DegreeSchema>

export const PoseSchema = z
  .object({
    Roll: z
      .intersection(
        DegreeSchema,
        z.any().meta({ description: 'Value representing the face rotation on the roll axis.' }),
      )
      .exactOptional(),
    Yaw: z
      .intersection(
        DegreeSchema,
        z.any().meta({ description: 'Value representing the face rotation on the yaw axis.' }),
      )
      .exactOptional(),
    Pitch: z
      .intersection(
        DegreeSchema,
        z.any().meta({ description: 'Value representing the face rotation on the pitch axis.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Indicates the pose of the face as determined by its pitch, roll, and yaw.',
  })

export type Pose = z.infer<typeof PoseSchema>

export const ImageQualitySchema = z
  .object({
    Brightness: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'Value representing brightness of the face. The service returns a value between 0 and 100 (inclusive). A higher value indicates a brighter face image.',
          }),
      )
      .exactOptional(),
    Sharpness: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'Value representing sharpness of the face. The service returns a value between 0 and 100 (inclusive). A higher value indicates a sharper face image.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Identifies face image brightness and sharpness. ' })

export type ImageQuality = z.infer<typeof ImageQualitySchema>

export const EmotionNameSchema = z.enum([
  'HAPPY',
  'SAD',
  'ANGRY',
  'CONFUSED',
  'DISGUSTED',
  'SURPRISED',
  'CALM',
  'UNKNOWN',
  'FEAR',
])

export type EmotionName = z.infer<typeof EmotionNameSchema>

export const EmotionSchema = z
  .object({
    Type: z
      .intersection(EmotionNameSchema, z.any().meta({ description: 'Type of emotion detected.' }))
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Level of confidence in the determination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The emotions that appear to be expressed on the face, and the confidence level in the determination. The API is only making a determination of the physical appearance of a person's face. It is not a determination of the person’s internal emotional state and should not be used in such a way. For example, a person pretending to have a sad face might not be sad emotionally.",
  })

export type Emotion = z.infer<typeof EmotionSchema>

export const EmotionsSchema = z.array(EmotionSchema)

export type Emotions = z.infer<typeof EmotionsSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const SmileSchema = z
  .object({
    Value: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Boolean value that indicates whether the face is smiling or not.',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Level of confidence in the determination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether or not the face is smiling, and the confidence level in the determination.',
  })

export type Smile = z.infer<typeof SmileSchema>

export const ComparedFaceSchema = z
  .object({
    BoundingBox: z
      .intersection(BoundingBoxSchema, z.any().meta({ description: 'Bounding box of the face.' }))
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description: 'Level of confidence that what the bounding box contains is a face.',
          }),
      )
      .exactOptional(),
    Landmarks: z
      .intersection(LandmarksSchema, z.any().meta({ description: 'An array of facial landmarks.' }))
      .exactOptional(),
    Pose: z
      .intersection(
        PoseSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the pose of the face as determined by its pitch, roll, and yaw.',
          }),
      )
      .exactOptional(),
    Quality: z
      .intersection(
        ImageQualitySchema,
        z.any().meta({ description: 'Identifies face image brightness and sharpness. ' }),
      )
      .exactOptional(),
    Emotions: z
      .intersection(
        EmotionsSchema,
        z
          .any()
          .meta({
            description:
              ' The emotions that appear to be expressed on the face, and the confidence level in the determination. Valid values include "Happy", "Sad", "Angry", "Confused", "Disgusted", "Surprised", "Calm", "Unknown", and "Fear". ',
          }),
      )
      .exactOptional(),
    Smile: z
      .intersection(
        SmileSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates whether or not the face is smiling, and the confidence level in the determination. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides face metadata for target image faces that are analyzed by <code>CompareFaces</code> and <code>RecognizeCelebrities</code>.',
  })

export type ComparedFace = z.infer<typeof ComparedFaceSchema>

export const CompareFacesMatchSchema = z
  .object({
    Similarity: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Level of confidence that the faces match.' }),
      )
      .exactOptional(),
    Face: z
      .intersection(
        ComparedFaceSchema,
        z
          .any()
          .meta({
            description:
              'Provides face metadata (bounding box and confidence that the bounding box actually contains a face).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a face in a target image that matches the source image face analyzed by <code>CompareFaces</code>. The <code>Face</code> property contains the bounding box of the face in the target image. The <code>Similarity</code> property is the confidence that the source image face matches the face in the bounding box.',
  })

export type CompareFacesMatch = z.infer<typeof CompareFacesMatchSchema>

export const CompareFacesMatchListSchema = z.array(CompareFacesMatchSchema)

export type CompareFacesMatchList = z.infer<typeof CompareFacesMatchListSchema>

export const CompareFacesUnmatchListSchema = z.array(ComparedFaceSchema)

export type CompareFacesUnmatchList = z.infer<typeof CompareFacesUnmatchListSchema>

export const OrientationCorrectionSchema = z.enum([
  'ROTATE_0',
  'ROTATE_90',
  'ROTATE_180',
  'ROTATE_270',
])

export type OrientationCorrection = z.infer<typeof OrientationCorrectionSchema>

export const CompareFacesResponseSchema = z
  .object({
    SourceImageFace: z
      .intersection(
        ComparedSourceImageFaceSchema,
        z.any().meta({ description: 'The face in the source image that was used for comparison.' }),
      )
      .exactOptional(),
    FaceMatches: z
      .intersection(
        CompareFacesMatchListSchema,
        z
          .any()
          .meta({
            description:
              'An array of faces in the target image that match the source image face. Each <code>CompareFacesMatch</code> object provides the bounding box, the confidence level that the bounding box contains a face, and the similarity score for the face in the bounding box and the face in the source image.',
          }),
      )
      .exactOptional(),
    UnmatchedFaces: z
      .intersection(
        CompareFacesUnmatchListSchema,
        z
          .any()
          .meta({
            description:
              'An array of faces in the target image that did not match the source image face.',
          }),
      )
      .exactOptional(),
    SourceImageOrientationCorrection: z
      .intersection(
        OrientationCorrectionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The value of <code>SourceImageOrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
          }),
      )
      .exactOptional(),
    TargetImageOrientationCorrection: z
      .intersection(
        OrientationCorrectionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The value of <code>TargetImageOrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type CompareFacesResponse = z.infer<typeof CompareFacesResponseSchema>

export const ImageBlobSchema = z.string().min(1).max(5242880)

export type ImageBlob = z.infer<typeof ImageBlobSchema>

export const S3BucketSchema = z
  .string()
  .regex(/[0-9A-Za-z\.\-_]*/)
  .min(3)
  .max(255)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3ObjectNameSchema = z.string().min(1).max(1024)

export type S3ObjectName = z.infer<typeof S3ObjectNameSchema>

export const S3ObjectVersionSchema = z.string().min(1).max(1024)

export type S3ObjectVersion = z.infer<typeof S3ObjectVersionSchema>

export const S3ObjectSchema = z
  .object({
    Bucket: z
      .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
      .exactOptional(),
    Name: z
      .intersection(S3ObjectNameSchema, z.any().meta({ description: 'S3 object key name.' }))
      .exactOptional(),
    Version: z
      .intersection(
        S3ObjectVersionSchema,
        z
          .any()
          .meta({
            description:
              'If the bucket is versioning enabled, you can specify the object version. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides the S3 bucket name and object name.</p> <p>The region for the S3 bucket containing the S3 object must match the region you use for Amazon Rekognition operations.</p> <p>For Amazon Rekognition to process an S3 object, the user must have permission to access the S3 object. For more information, see How Amazon Rekognition works with IAM in the Amazon Rekognition Developer Guide. </p>',
  })

export type S3Object = z.infer<typeof S3ObjectSchema>

export const ImageSchema = z
  .object({
    Bytes: z
      .intersection(
        ImageBlobSchema,
        z
          .any()
          .meta({
            description:
              'Blob of image bytes up to 5 MBs. Note that the maximum image size you can pass to <code>DetectCustomLabels</code> is 4MB. ',
          }),
      )
      .exactOptional(),
    S3Object: z
      .intersection(
        S3ObjectSchema,
        z.any().meta({ description: 'Identifies an S3 object as the image source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides the input image either as bytes or an S3 object.</p> <p>You pass image bytes to an Amazon Rekognition API operation by using the <code>Bytes</code> property. For example, you would use the <code>Bytes</code> property to pass an image loaded from a local file system. Image bytes passed by using the <code>Bytes</code> property must be base64-encoded. Your code may not need to encode image bytes if you are using an AWS SDK to call Amazon Rekognition API operations. </p> <p>For more information, see Analyzing an Image Loaded from a Local File System in the Amazon Rekognition Developer Guide.</p> <p> You pass images stored in an S3 bucket to an Amazon Rekognition API operation by using the <code>S3Object</code> property. Images stored in an S3 bucket do not need to be base64-encoded.</p> <p>The region for the S3 bucket containing the S3 object must match the region you use for Amazon Rekognition operations.</p> <p>If you use the AWS CLI to call Amazon Rekognition operations, passing image bytes using the Bytes property is not supported. You must first upload the image to an Amazon S3 bucket and then call the operation using the S3Object property.</p> <p>For Amazon Rekognition to process an S3 object, the user must have permission to access the S3 object. For more information, see How Amazon Rekognition works with IAM in the Amazon Rekognition Developer Guide. </p>',
  })

export type Image = z.infer<typeof ImageSchema>

export const QualityFilterSchema = z.enum(['NONE', 'AUTO', 'LOW', 'MEDIUM', 'HIGH'])

export type QualityFilter = z.infer<typeof QualityFilterSchema>

export const CompareFacesRequestSchema = z.object({
  SourceImage: z.intersection(
    ImageSchema,
    z
      .any()
      .meta({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
  ),
  TargetImage: z.intersection(
    ImageSchema,
    z
      .any()
      .meta({
        description:
          '<p>The target image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
  ),
  SimilarityThreshold: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            'The minimum level of confidence in the face matches that a match must meet to be included in the <code>FaceMatches</code> array.',
        }),
    )
    .exactOptional(),
  QualityFilter: z
    .intersection(
      QualityFilterSchema,
      z
        .any()
        .meta({
          description:
            "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't compared. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. The default value is <code>NONE</code>. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
        }),
    )
    .exactOptional(),
})

export type CompareFacesRequest = z.infer<typeof CompareFacesRequestSchema>

export const InvalidS3ObjectExceptionSchema = z.any()

export type InvalidS3ObjectException = z.infer<typeof InvalidS3ObjectExceptionSchema>

export const ImageTooLargeExceptionSchema = z.any()

export type ImageTooLargeException = z.infer<typeof ImageTooLargeExceptionSchema>

export const InvalidImageFormatExceptionSchema = z.any()

export type InvalidImageFormatException = z.infer<typeof InvalidImageFormatExceptionSchema>

export const ProjectVersionArnSchema = z
  .string()
  .regex(
    /(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:project\/[a-zA-Z0-9_.\-]{1,255}\/version\/[a-zA-Z0-9_.\-]{1,255}\/[0-9]+$)/,
  )
  .min(20)
  .max(2048)

export type ProjectVersionArn = z.infer<typeof ProjectVersionArnSchema>

export const CopyProjectVersionResponseSchema = z
  .object({
    ProjectVersionArn: z
      .intersection(
        ProjectVersionArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the copied model version in the destination project. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ProjectVersionArn:
          'arn:aws:rekognition:us-east-1:555555555555:project/DestinationProject/version/DestinationVersionName_cross_account/16567050987651',
      },
    ],
  })

export type CopyProjectVersionResponse = z.infer<typeof CopyProjectVersionResponseSchema>

export const ProjectArnSchema = z
  .string()
  .regex(/(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:project\/[a-zA-Z0-9_.\-]{1,255}\/[0-9]+$)/)
  .min(20)
  .max(2048)

export type ProjectArn = z.infer<typeof ProjectArnSchema>

export const VersionNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-]+/)
  .min(1)
  .max(255)

export type VersionName = z.infer<typeof VersionNameSchema>

export const S3KeyPrefixSchema = z.string().max(1024)

export type S3KeyPrefix = z.infer<typeof S3KeyPrefixSchema>

export const OutputConfigSchema = z
  .object({
    S3Bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: 'The S3 bucket where training output is placed.' }),
      )
      .exactOptional(),
    S3KeyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z.any().meta({ description: 'The prefix applied to the training output files. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The S3 bucket and folder location where training output is placed.' })

export type OutputConfig = z.infer<typeof OutputConfigSchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const KmsKeyIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
  .min(1)
  .max(2048)

export type KmsKeyId = z.infer<typeof KmsKeyIdSchema>

export const CopyProjectVersionRequestSchema = z.object({
  SourceProjectArn: z.intersection(
    ProjectArnSchema,
    z.any().meta({ description: 'The ARN of the source project in the trusting AWS account.' }),
  ),
  SourceProjectVersionArn: z.intersection(
    ProjectVersionArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the model version in the source project that you want to copy to a destination project.',
      }),
  ),
  DestinationProjectArn: z.intersection(
    ProjectArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the project in the trusted AWS account that you want to copy the model version to. ',
      }),
  ),
  VersionName: z.intersection(
    VersionNameSchema,
    z
      .any()
      .meta({
        description:
          "A name for the version of the model that's copied to the destination project.",
      }),
  ),
  OutputConfig: z.intersection(
    OutputConfigSchema,
    z
      .any()
      .meta({
        description:
          'The S3 bucket and folder location where the training output for the source model version is placed.',
      }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The key-value tags to assign to the model version. ' }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier for your AWS Key Management Service key (AWS KMS key). You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt training results and manifest files written to the output Amazon S3 bucket (<code>OutputConfig</code>).</p> <p>If you choose to use your own KMS key, you need the following permissions on the KMS key.</p> <ul> <li> <p>kms:CreateGrant</p> </li> <li> <p>kms:DescribeKey</p> </li> <li> <p>kms:GenerateDataKey</p> </li> <li> <p>kms:Decrypt</p> </li> </ul> <p>If you don't specify a value for <code>KmsKeyId</code>, images copied into the service are encrypted using a key that AWS owns and manages.</p>",
        }),
    )
    .exactOptional(),
})

export type CopyProjectVersionRequest = z.infer<typeof CopyProjectVersionRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const UIntegerSchema = z.int().min(0)

export type UInteger = z.infer<typeof UIntegerSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const CreateCollectionResponseSchema = z
  .object({
    StatusCode: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: 'HTTP status code indicating the result of the operation.' }),
      )
      .exactOptional(),
    CollectionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the collection. You can use this to manage permissions on your resources. ',
          }),
      )
      .exactOptional(),
    FaceModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Version number of the face detection model associated with the collection you are creating.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        CollectionArn: 'aws:rekognition:us-west-2:123456789012:collection/myphotos',
        StatusCode: 200,
      },
    ],
  })

export type CreateCollectionResponse = z.infer<typeof CreateCollectionResponseSchema>

export const CreateCollectionRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'ID for the collection that you are creating.' }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            ' A set of tags (key-value pairs) that you want to attach to the collection. ',
        }),
    )
    .exactOptional(),
})

export type CreateCollectionRequest = z.infer<typeof CreateCollectionRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const DatasetArnSchema = z
  .string()
  .regex(
    /(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:project\/[a-zA-Z0-9_.\-]{1,255}\/dataset\/(train|test)\/[0-9]+$)/,
  )
  .min(20)
  .max(2048)

export type DatasetArn = z.infer<typeof DatasetArnSchema>

export const CreateDatasetResponseSchema = z
  .object({
    DatasetArn: z
      .intersection(
        DatasetArnSchema,
        z
          .any()
          .meta({
            description: ' The ARN of the created Amazon Rekognition Custom Labels dataset. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        DatasetArn:
          'arn:aws:rekognition:us-east-1:111122223333:project/my-project/dataset/train/1690476084535',
      },
    ],
  })

export type CreateDatasetResponse = z.infer<typeof CreateDatasetResponseSchema>

export const GroundTruthManifestSchema = z
  .object({ S3Object: S3ObjectSchema.exactOptional() })
  .meta({
    description:
      'The S3 bucket that contains an Amazon Sagemaker Ground Truth format manifest file. ',
  })

export type GroundTruthManifest = z.infer<typeof GroundTruthManifestSchema>

export const DatasetSourceSchema = z
  .object({
    GroundTruthManifest: GroundTruthManifestSchema.exactOptional(),
    DatasetArn: z
      .intersection(
        DatasetArnSchema,
        z
          .any()
          .meta({
            description:
              ' The ARN of an Amazon Rekognition Custom Labels dataset that you want to copy. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p> The source that Amazon Rekognition Custom Labels uses to create a dataset. To use an Amazon Sagemaker format manifest file, specify the S3 bucket location in the <code>GroundTruthManifest</code> field. The S3 bucket must be in your AWS account. To create a copy of an existing dataset, specify the Amazon Resource Name (ARN) of an existing dataset in <code>DatasetArn</code>.</p> <p>You need to specify a value for <code>DatasetArn</code> or <code>GroundTruthManifest</code>, but not both. if you supply both values, or if you don't specify any values, an InvalidParameterException exception occurs. </p> <p>For more information, see <a>CreateDataset</a>.</p>",
  })

export type DatasetSource = z.infer<typeof DatasetSourceSchema>

export const DatasetTypeSchema = z.enum(['TRAIN', 'TEST'])

export type DatasetType = z.infer<typeof DatasetTypeSchema>

export const CreateDatasetRequestSchema = z.object({
  DatasetSource: z
    .intersection(
      DatasetSourceSchema,
      z
        .any()
        .meta({
          description:
            " The source files for the dataset. You can specify the ARN of an existing dataset or specify the Amazon S3 bucket location of an Amazon Sagemaker format manifest file. If you don't specify <code>datasetSource</code>, an empty dataset is created. To add labeled images to the dataset, You can use the console or call <a>UpdateDatasetEntries</a>. ",
        }),
    )
    .exactOptional(),
  DatasetType: z.intersection(
    DatasetTypeSchema,
    z
      .any()
      .meta({
        description:
          ' The type of the dataset. Specify <code>TRAIN</code> to create a training dataset. Specify <code>TEST</code> to create a test dataset. ',
      }),
  ),
  ProjectArn: z.intersection(
    ProjectArnSchema,
    z
      .any()
      .meta({
        description:
          ' The ARN of the Amazon Rekognition Custom Labels project to which you want to asssign the dataset. ',
      }),
  ),
})

export type CreateDatasetRequest = z.infer<typeof CreateDatasetRequestSchema>

export const LivenessSessionIdSchema = z
  .string()
  .regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  .length(36)

export type LivenessSessionId = z.infer<typeof LivenessSessionIdSchema>

export const CreateFaceLivenessSessionResponseSchema = z.object({
  SessionId: z.intersection(
    LivenessSessionIdSchema,
    z.any().meta({ description: 'A unique 128-bit UUID identifying a Face Liveness session.' }),
  ),
})

export type CreateFaceLivenessSessionResponse = z.infer<
  typeof CreateFaceLivenessSessionResponseSchema
>

export const LivenessS3KeyPrefixSchema = z.string().regex(/\S*/).max(950)

export type LivenessS3KeyPrefix = z.infer<typeof LivenessS3KeyPrefixSchema>

export const LivenessOutputConfigSchema = z
  .object({
    S3Bucket: z.intersection(
      S3BucketSchema,
      z
        .any()
        .meta({
          description:
            'The path to an AWS Amazon S3 bucket used to store Face Liveness session results.',
        }),
    ),
    S3KeyPrefix: z
      .intersection(
        LivenessS3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              'The prefix prepended to the output files for the Face Liveness session results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contains settings that specify the location of an Amazon S3 bucket used to store the output of a Face Liveness session. Note that the S3 bucket must be located in the caller's AWS account and in the same region as the Face Liveness end-point. Additionally, the Amazon S3 object keys are auto-generated by the Face Liveness system. ",
  })

export type LivenessOutputConfig = z.infer<typeof LivenessOutputConfigSchema>

export const AuditImagesLimitSchema = z.int().min(0).max(4)

export type AuditImagesLimit = z.infer<typeof AuditImagesLimitSchema>

export const CreateFaceLivenessSessionRequestSettingsSchema = z
  .object({
    OutputConfig: z
      .intersection(
        LivenessOutputConfigSchema,
        z
          .any()
          .meta({
            description:
              "Can specify the location of an Amazon S3 bucket, where reference and audit images will be stored. Note that the Amazon S3 bucket must be located in the caller's AWS account and in the same region as the Face Liveness end-point. Additionally, the Amazon S3 object keys are auto-generated by the Face Liveness system. Requires that the caller has the <code>s3:PutObject</code> permission on the Amazon S3 bucket.",
          }),
      )
      .exactOptional(),
    AuditImagesLimit: z
      .intersection(
        AuditImagesLimitSchema,
        z
          .any()
          .meta({
            description:
              'Number of audit images to be returned back. Takes an integer between 0-4. Any integer less than 0 will return 0, any integer above 4 will return 4 images in the response. By default, it is set to 0. The limit is best effort and is based on the actual duration of the selfie-video.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A session settings object. It contains settings for the operation to be performed. It accepts arguments for OutputConfig and AuditImagesLimit.',
  })

export type CreateFaceLivenessSessionRequestSettings = z.infer<
  typeof CreateFaceLivenessSessionRequestSettingsSchema
>

export const CreateFaceLivenessSessionRequestSchema = z.object({
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            ' The identifier for your AWS Key Management Service key (AWS KMS key). Used to encrypt audit images and reference images.',
        }),
    )
    .exactOptional(),
  Settings: z
    .intersection(
      CreateFaceLivenessSessionRequestSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A session settings object. It contains settings for the operation to be performed. For Face Liveness, it accepts <code>OutputConfig</code> and <code>AuditImagesLimit</code>.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token is used to recognize the Face Liveness request. If the same token is used with multiple <code>CreateFaceLivenessSession</code> requests, the same session is returned. This token is employed to avoid unintentionally creating the same session multiple times.',
        }),
    )
    .exactOptional(),
})

export type CreateFaceLivenessSessionRequest = z.infer<
  typeof CreateFaceLivenessSessionRequestSchema
>

export const CreateProjectResponseSchema = z
  .object({
    ProjectArn: z
      .intersection(
        ProjectArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the new project. You can use the ARN to configure IAM access to the project. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      { ProjectArn: 'arn:aws:rekognition:us-east-1:111122223333:project/my-project/1690405809285' },
    ],
  })

export type CreateProjectResponse = z.infer<typeof CreateProjectResponseSchema>

export const ProjectNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-]+/)
  .min(1)
  .max(255)

export type ProjectName = z.infer<typeof ProjectNameSchema>

export const CreateProjectRequestSchema = z.object({
  ProjectName: z.intersection(
    ProjectNameSchema,
    z.any().meta({ description: 'The name of the project to create.' }),
  ),
})

export type CreateProjectRequest = z.infer<typeof CreateProjectRequestSchema>

export const CreateProjectVersionResponseSchema = z
  .object({
    ProjectVersionArn: z
      .intersection(
        ProjectVersionArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the model version that was created. Use <code>DescribeProjectVersion</code> to get the current status of the training operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ProjectVersionArn:
          'arn:aws:rekognition:us-east-1:111122223333:project/my-project/version/1/1690556751958',
      },
    ],
  })

export type CreateProjectVersionResponse = z.infer<typeof CreateProjectVersionResponseSchema>

export const AssetSchema = z
  .object({ GroundTruthManifest: GroundTruthManifestSchema.exactOptional() })
  .meta({
    description:
      'Assets are the images that you use to train and evaluate a model version. Assets can also contain validation information that you use to debug a failed model training. ',
  })

export type Asset = z.infer<typeof AssetSchema>

export const AssetsSchema = z.array(AssetSchema)

export type Assets = z.infer<typeof AssetsSchema>

export const TrainingDataSchema = z
  .object({
    Assets: z
      .intersection(
        AssetsSchema,
        z
          .any()
          .meta({
            description:
              'A Sagemaker GroundTruth manifest file that contains the training images (assets).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The dataset used for training.' })

export type TrainingData = z.infer<typeof TrainingDataSchema>

export const TestingDataSchema = z
  .object({
    Assets: z
      .intersection(AssetsSchema, z.any().meta({ description: 'The assets used for testing.' }))
      .exactOptional(),
    AutoCreate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If specified, Amazon Rekognition Custom Labels temporarily splits the training dataset (80%) to create a test dataset (20%) for the training job. After training completes, the test dataset is not stored and the training dataset reverts to its previous size.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The dataset used for testing. Optionally, if <code>AutoCreate</code> is set, Amazon Rekognition Custom Labels uses the training dataset to create a test dataset with a temporary split of the training dataset. ',
  })

export type TestingData = z.infer<typeof TestingDataSchema>

export const CreateProjectVersionRequestSchema = z.object({
  ProjectArn: z.intersection(
    ProjectArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the Amazon Rekognition Custom Labels project that manages the model that you want to train.',
      }),
  ),
  VersionName: z.intersection(
    VersionNameSchema,
    z
      .any()
      .meta({ description: 'A name for the version of the model. This value must be unique.' }),
  ),
  OutputConfig: z.intersection(
    OutputConfigSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon S3 bucket location to store the results of training. The S3 bucket can be in any AWS account as long as the caller has <code>s3:PutObject</code> permissions on the S3 bucket.',
      }),
  ),
  TrainingData: z
    .intersection(
      TrainingDataSchema,
      z
        .any()
        .meta({
          description:
            'Specifies an external manifest that the services uses to train the model. If you specify <code>TrainingData</code> you must also specify <code>TestingData</code>. The project must not have any associated datasets. ',
        }),
    )
    .exactOptional(),
  TestingData: z
    .intersection(
      TestingDataSchema,
      z
        .any()
        .meta({
          description:
            'Specifies an external manifest that the service uses to test the model. If you specify <code>TestingData</code> you must also specify <code>TrainingData</code>. The project must not have any associated datasets.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: ' A set of tags (key-value pairs) that you want to attach to the model. ',
        }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            "<p>The identifier for your AWS Key Management Service key (AWS KMS key). You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. The key is also used to encrypt training results and manifest files written to the output Amazon S3 bucket (<code>OutputConfig</code>).</p> <p>If you choose to use your own KMS key, you need the following permissions on the KMS key.</p> <ul> <li> <p>kms:CreateGrant</p> </li> <li> <p>kms:DescribeKey</p> </li> <li> <p>kms:GenerateDataKey</p> </li> <li> <p>kms:Decrypt</p> </li> </ul> <p>If you don't specify a value for <code>KmsKeyId</code>, images copied into the service are encrypted using a key that AWS owns and manages.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateProjectVersionRequest = z.infer<typeof CreateProjectVersionRequestSchema>

export const StreamProcessorArnSchema = z
  .string()
  .regex(/(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:streamprocessor\/.+$)/)

export type StreamProcessorArn = z.infer<typeof StreamProcessorArnSchema>

export const CreateStreamProcessorResponseSchema = z.object({
  StreamProcessorArn: z
    .intersection(
      StreamProcessorArnSchema,
      z
        .any()
        .meta({ description: 'Amazon Resource Number for the newly created stream processor.' }),
    )
    .exactOptional(),
})

export type CreateStreamProcessorResponse = z.infer<typeof CreateStreamProcessorResponseSchema>

export const KinesisVideoArnSchema = z
  .string()
  .regex(/(^arn:([a-z\d-]+):kinesisvideo:([a-z\d-]+):\d{12}:.+$)/)

export type KinesisVideoArn = z.infer<typeof KinesisVideoArnSchema>

export const KinesisVideoStreamSchema = z
  .object({
    Arn: z
      .intersection(
        KinesisVideoArnSchema,
        z
          .any()
          .meta({
            description: 'ARN of the Kinesis video stream stream that streams the source video.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Kinesis video stream stream that provides the source streaming video for a Amazon Rekognition Video stream processor. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
  })

export type KinesisVideoStream = z.infer<typeof KinesisVideoStreamSchema>

export const StreamProcessorInputSchema = z
  .object({
    KinesisVideoStream: z
      .intersection(
        KinesisVideoStreamSchema,
        z
          .any()
          .meta({
            description: 'The Kinesis video stream input stream for the source streaming video.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the source streaming video. ' })

export type StreamProcessorInput = z.infer<typeof StreamProcessorInputSchema>

export const KinesisDataArnSchema = z
  .string()
  .regex(/(^arn:([a-z\d-]+):kinesis:([a-z\d-]+):\d{12}:.+$)/)

export type KinesisDataArn = z.infer<typeof KinesisDataArnSchema>

export const KinesisDataStreamSchema = z
  .object({
    Arn: z
      .intersection(
        KinesisDataArnSchema,
        z.any().meta({ description: 'ARN of the output Amazon Kinesis Data Streams stream.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Kinesis data stream Amazon Rekognition to which the analysis results of a Amazon Rekognition stream processor are streamed. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
  })

export type KinesisDataStream = z.infer<typeof KinesisDataStreamSchema>

export const S3DestinationSchema = z
  .object({
    Bucket: z
      .intersection(
        S3BucketSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the Amazon S3 bucket you want to associate with the streaming video project. You must be the owner of the Amazon S3 bucket. ',
          }),
      )
      .exactOptional(),
    KeyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' The prefix value of the location within the bucket that you want the information to be published to. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Using prefixes</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The Amazon S3 bucket location to which Amazon Rekognition publishes the detailed inference results of a video analysis operation. These results include the name of the stream processor resource, the session ID of the stream processing session, and labeled timestamps and bounding boxes for detected labels. ',
  })

export type S3Destination = z.infer<typeof S3DestinationSchema>

export const StreamProcessorOutputSchema = z
  .object({
    KinesisDataStream: z
      .intersection(
        KinesisDataStreamSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Kinesis Data Streams stream to which the Amazon Rekognition stream processor streams the analysis results.',
          }),
      )
      .exactOptional(),
    S3Destination: z
      .intersection(
        S3DestinationSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon S3 bucket location to which Amazon Rekognition publishes the detailed inference results of a video analysis operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the Amazon Kinesis Data Streams stream to which a Amazon Rekognition Video stream processor streams the results of a video analysis. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
  })

export type StreamProcessorOutput = z.infer<typeof StreamProcessorOutputSchema>

export const StreamProcessorNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-]+/)
  .min(1)
  .max(128)

export type StreamProcessorName = z.infer<typeof StreamProcessorNameSchema>

export const FaceSearchSettingsSchema = z
  .object({
    CollectionId: z
      .intersection(
        CollectionIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of a collection that contains faces that you want to search for.',
          }),
      )
      .exactOptional(),
    FaceMatchThreshold: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'Minimum face match confidence score that must be met to return a result for a recognized face. The default is 80. 0 is the lowest confidence. 100 is the highest confidence. Values between 0 and 100 are accepted, and values lower than 80 are set to 80.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Input face recognition parameters for an Amazon Rekognition stream processor. Includes the collection to use for face recognition and the face attributes to detect. Defining the settings is required in the request parameter for <a>CreateStreamProcessor</a>.',
  })

export type FaceSearchSettings = z.infer<typeof FaceSearchSettingsSchema>

export const ConnectedHomeLabelSchema = z.string()

export type ConnectedHomeLabel = z.infer<typeof ConnectedHomeLabelSchema>

export const ConnectedHomeLabelsSchema = z.array(ConnectedHomeLabelSchema).min(1).max(128)

export type ConnectedHomeLabels = z.infer<typeof ConnectedHomeLabelsSchema>

export const ConnectedHomeSettingsSchema = z
  .object({
    Labels: z.intersection(
      ConnectedHomeLabelsSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies what you want to detect in the video, such as people, packages, or pets. The current valid labels you can include in this list are: "PERSON", "PET", "PACKAGE", and "ALL". ',
        }),
    ),
    MinConfidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description: ' The minimum confidence required to label an object in the video. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Label detection settings to use on a streaming video. Defining the settings is required in the request parameter for <a>CreateStreamProcessor</a>. Including this setting in the <code>CreateStreamProcessor</code> request enables you to use the stream processor for label detection. You can then select what you want the stream processor to detect, such as people or pets. When the stream processor has started, one notification is sent for each object class specified. For example, if packages and pets are selected, one SNS notification is published the first time a package is detected and one SNS notification is published the first time a pet is detected, as well as an end-of-session summary. ',
  })

export type ConnectedHomeSettings = z.infer<typeof ConnectedHomeSettingsSchema>

export const StreamProcessorSettingsSchema = z
  .object({
    FaceSearch: z
      .intersection(
        FaceSearchSettingsSchema,
        z.any().meta({ description: 'Face search settings to use on a streaming video. ' }),
      )
      .exactOptional(),
    ConnectedHome: ConnectedHomeSettingsSchema.exactOptional(),
  })
  .meta({
    description:
      'Input parameters used in a streaming video analyzed by a Amazon Rekognition stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels. ',
  })

export type StreamProcessorSettings = z.infer<typeof StreamProcessorSettingsSchema>

export const RoleArnSchema = z.string().regex(/arn:aws:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const SNSTopicArnSchema = z.string().regex(/(^arn:aws:sns:.*:\w{12}:.+$)/)

export type SNSTopicArn = z.infer<typeof SNSTopicArnSchema>

export const StreamProcessorNotificationChannelSchema = z
  .object({
    SNSTopicArn: z.intersection(
      SNSTopicArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Number (ARN) of the Amazon Amazon Simple Notification Service topic to which Amazon Rekognition posts the completion status. ',
        }),
    ),
  })
  .meta({
    description:
      '<p>The Amazon Simple Notification Service topic to which Amazon Rekognition publishes the object detection results and completion status of a video analysis operation.</p> <p>Amazon Rekognition publishes a notification the first time an object of interest or a person is detected in the video stream. For example, if Amazon Rekognition detects a person at second 2, a pet at second 4, and a person again at second 5, Amazon Rekognition sends 2 object class detected notifications, one for a person at second 2 and one for a pet at second 4.</p> <p>Amazon Rekognition also publishes an an end-of-session notification with a summary when the stream processing session is complete.</p>',
  })

export type StreamProcessorNotificationChannel = z.infer<
  typeof StreamProcessorNotificationChannelSchema
>

export const PointSchema = z
  .object({
    X: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description: 'The value of the X coordinate for a point on a <code>Polygon</code>.',
          }),
      )
      .exactOptional(),
    Y: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description: 'The value of the Y coordinate for a point on a <code>Polygon</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The X and Y coordinates of a point on an image or video frame. The X and Y values are ratios of the overall image size or video resolution. For example, if an input image is 700x200 and the values are X=0.5 and Y=0.25, then the point is at the (350,50) pixel coordinate on the image.</p> <p>An array of <code>Point</code> objects makes up a <code>Polygon</code>. A <code>Polygon</code> is returned by <a>DetectText</a> and by <a>DetectCustomLabels</a> <code>Polygon</code> represents a fine-grained polygon around a detected item. For more information, see Geometry in the Amazon Rekognition Developer Guide. </p>',
  })

export type Point = z.infer<typeof PointSchema>

export const PolygonSchema = z.array(PointSchema)

export type Polygon = z.infer<typeof PolygonSchema>

export const RegionOfInterestSchema = z
  .object({
    BoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z.any().meta({ description: 'The box representing a region of interest on screen.' }),
      )
      .exactOptional(),
    Polygon: z
      .intersection(
        PolygonSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies a shape made up of up to 10 <code>Point</code> objects to define a region of interest. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies a location within the frame that Rekognition checks for objects of interest such as text, labels, or faces. It uses a <code>BoundingBox</code> or <code>Polygon</code> to set a region of the screen.</p> <p>A word, face, or label is included in the region if it is more than half in that region. If there is more than one region, the word, face, or label is compared with all regions of the screen. Any object of interest that is more than half in a region is kept in the results.</p>',
  })

export type RegionOfInterest = z.infer<typeof RegionOfInterestSchema>

export const RegionsOfInterestSchema = z.array(RegionOfInterestSchema).min(0).max(10)

export type RegionsOfInterest = z.infer<typeof RegionsOfInterestSchema>

export const StreamProcessorDataSharingPreferenceSchema = z
  .object({
    OptIn: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' If this option is set to true, you choose to share data with Rekognition to improve model performance. ',
        }),
    ),
  })
  .meta({
    description:
      ' Allows you to opt in or opt out to share data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
  })

export type StreamProcessorDataSharingPreference = z.infer<
  typeof StreamProcessorDataSharingPreferenceSchema
>

export const CreateStreamProcessorRequestSchema = z.object({
  Input: z.intersection(
    StreamProcessorInputSchema,
    z
      .any()
      .meta({
        description:
          'Kinesis video stream stream that provides the source streaming video. If you are using the AWS CLI, the parameter name is <code>StreamProcessorInput</code>. This is required for both face search and label detection stream processors.',
      }),
  ),
  Output: z.intersection(
    StreamProcessorOutputSchema,
    z
      .any()
      .meta({
        description:
          'Kinesis data stream stream or Amazon S3 bucket location to which Amazon Rekognition Video puts the analysis results. If you are using the AWS CLI, the parameter name is <code>StreamProcessorOutput</code>. This must be a <a>S3Destination</a> of an Amazon S3 bucket that you own for a label detection stream processor or a Kinesis data stream ARN for a face search stream processor.',
      }),
  ),
  Name: z.intersection(
    StreamProcessorNameSchema,
    z
      .any()
      .meta({
        description:
          'An identifier you assign to the stream processor. You can use <code>Name</code> to manage the stream processor. For example, you can get the current status of the stream processor by calling <a>DescribeStreamProcessor</a>. <code>Name</code> is idempotent. This is required for both face search and label detection stream processors. ',
      }),
  ),
  Settings: z.intersection(
    StreamProcessorSettingsSchema,
    z
      .any()
      .meta({
        description:
          'Input parameters used in a streaming video analyzed by a stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels.',
      }),
  ),
  RoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Number (ARN) of the IAM role that allows access to the stream processor. The IAM role provides Rekognition read permissions for a Kinesis stream. It also provides write permissions to an Amazon S3 bucket and Amazon Simple Notification Service topic for a label detection stream processor. This is required for both face search and label detection stream processors.',
      }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            ' A set of tags (key-value pairs) that you want to attach to the stream processor. ',
        }),
    )
    .exactOptional(),
  NotificationChannel: StreamProcessorNotificationChannelSchema.exactOptional(),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p> The identifier for your AWS Key Management Service key (AWS KMS key). This is an optional parameter for label detection stream processors and should not be used to create a face search stream processor. You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt results and data published to your Amazon S3 bucket, which includes image frames and hero images. Your source images are unaffected. </p> <p> </p>',
        }),
    )
    .exactOptional(),
  RegionsOfInterest: z
    .intersection(
      RegionsOfInterestSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. You can specify up to 10 regions of interest, and each region has either a polygon or a bounding box. This is an optional parameter for label detection stream processors and should not be used to create a face search stream processor. ',
        }),
    )
    .exactOptional(),
  DataSharingPreference: z
    .intersection(
      StreamProcessorDataSharingPreferenceSchema,
      z
        .any()
        .meta({
          description:
            ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
        }),
    )
    .exactOptional(),
})

export type CreateStreamProcessorRequest = z.infer<typeof CreateStreamProcessorRequestSchema>

export const CreateUserResponseSchema = z.object({})

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const CreateUserRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of an existing collection to which the new UserID needs to be created.',
      }),
  ),
  UserId: z.intersection(
    UserIdSchema,
    z
      .any()
      .meta({
        description:
          'ID for the UserID to be created. This ID needs to be unique within the collection.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the request to <code>CreateUser</code>. If you use the same token with multiple <code>CreateUser</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
        }),
    )
    .exactOptional(),
})

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const DeleteCollectionResponseSchema = z
  .object({
    StatusCode: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({ description: 'HTTP status code that indicates the result of the operation.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ StatusCode: 200 }] })

export type DeleteCollectionResponse = z.infer<typeof DeleteCollectionResponseSchema>

export const DeleteCollectionRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'ID of the collection to delete.' }),
  ),
})

export type DeleteCollectionRequest = z.infer<typeof DeleteCollectionRequestSchema>

export const DeleteDatasetResponseSchema = z.object({}).meta({ examples: [{}] })

export type DeleteDatasetResponse = z.infer<typeof DeleteDatasetResponseSchema>

export const DeleteDatasetRequestSchema = z.object({
  DatasetArn: z.intersection(
    DatasetArnSchema,
    z
      .any()
      .meta({
        description:
          ' The ARN of the Amazon Rekognition Custom Labels dataset that you want to delete. ',
      }),
  ),
})

export type DeleteDatasetRequest = z.infer<typeof DeleteDatasetRequestSchema>

export const FaceIdListSchema = z.array(FaceIdSchema).min(1).max(4096)

export type FaceIdList = z.infer<typeof FaceIdListSchema>

export const UnsuccessfulFaceDeletionReasonSchema = z.enum([
  'ASSOCIATED_TO_AN_EXISTING_USER',
  'FACE_NOT_FOUND',
])

export type UnsuccessfulFaceDeletionReason = z.infer<typeof UnsuccessfulFaceDeletionReasonSchema>

export const UnsuccessfulFaceDeletionReasonsSchema = z.array(UnsuccessfulFaceDeletionReasonSchema)

export type UnsuccessfulFaceDeletionReasons = z.infer<typeof UnsuccessfulFaceDeletionReasonsSchema>

export const UnsuccessfulFaceDeletionSchema = z
  .object({
    FaceId: z
      .intersection(
        FaceIdSchema,
        z.any().meta({ description: ' A unique identifier assigned to the face.' }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        UserIdSchema,
        z
          .any()
          .meta({ description: ' A provided ID for the UserID. Unique within the collection. ' }),
      )
      .exactOptional(),
    Reasons: z
      .intersection(
        UnsuccessfulFaceDeletionReasonsSchema,
        z.any().meta({ description: 'The reason why the deletion was unsuccessful. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully deleted.',
  })

export type UnsuccessfulFaceDeletion = z.infer<typeof UnsuccessfulFaceDeletionSchema>

export const UnsuccessfulFaceDeletionsListSchema = z
  .array(UnsuccessfulFaceDeletionSchema)
  .min(0)
  .max(4096)

export type UnsuccessfulFaceDeletionsList = z.infer<typeof UnsuccessfulFaceDeletionsListSchema>

export const DeleteFacesResponseSchema = z
  .object({
    DeletedFaces: z
      .intersection(
        FaceIdListSchema,
        z
          .any()
          .meta({ description: 'An array of strings (face IDs) of the faces that were deleted.' }),
      )
      .exactOptional(),
    UnsuccessfulFaceDeletions: z
      .intersection(
        UnsuccessfulFaceDeletionsListSchema,
        z.any().meta({ description: "An array of any faces that weren't deleted." }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ DeletedFaces: ['ff43d742-0c13-5d16-a3e8-03d3f58e980b'] }] })

export type DeleteFacesResponse = z.infer<typeof DeleteFacesResponseSchema>

export const DeleteFacesRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'Collection from which to remove the specific faces.' }),
  ),
  FaceIds: z.intersection(
    FaceIdListSchema,
    z.any().meta({ description: 'An array of face IDs to delete.' }),
  ),
})

export type DeleteFacesRequest = z.infer<typeof DeleteFacesRequestSchema>

export const ProjectStatusSchema = z.enum(['CREATING', 'CREATED', 'DELETING'])

export type ProjectStatus = z.infer<typeof ProjectStatusSchema>

export const DeleteProjectResponseSchema = z
  .object({
    Status: z
      .intersection(
        ProjectStatusSchema,
        z.any().meta({ description: 'The current status of the delete project operation.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Status: 'DELETING' }] })

export type DeleteProjectResponse = z.infer<typeof DeleteProjectResponseSchema>

export const DeleteProjectRequestSchema = z.object({
  ProjectArn: z.intersection(
    ProjectArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the project that you want to delete.',
      }),
  ),
})

export type DeleteProjectRequest = z.infer<typeof DeleteProjectRequestSchema>

export const DeleteProjectPolicyResponseSchema = z.object({}).meta({ examples: [{}] })

export type DeleteProjectPolicyResponse = z.infer<typeof DeleteProjectPolicyResponseSchema>

export const ProjectPolicyNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-]+/)
  .min(1)
  .max(128)

export type ProjectPolicyName = z.infer<typeof ProjectPolicyNameSchema>

export const ProjectPolicyRevisionIdSchema = z
  .string()
  .regex(/[0-9A-Fa-f]+/)
  .max(64)

export type ProjectPolicyRevisionId = z.infer<typeof ProjectPolicyRevisionIdSchema>

export const DeleteProjectPolicyRequestSchema = z.object({
  ProjectArn: z.intersection(
    ProjectArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the project that the project policy you want to delete is attached to.',
      }),
  ),
  PolicyName: z.intersection(
    ProjectPolicyNameSchema,
    z.any().meta({ description: 'The name of the policy that you want to delete.' }),
  ),
  PolicyRevisionId: z
    .intersection(
      ProjectPolicyRevisionIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the project policy revision that you want to delete.' }),
    )
    .exactOptional(),
})

export type DeleteProjectPolicyRequest = z.infer<typeof DeleteProjectPolicyRequestSchema>

export const InvalidPolicyRevisionIdExceptionSchema = z.any()

export type InvalidPolicyRevisionIdException = z.infer<
  typeof InvalidPolicyRevisionIdExceptionSchema
>

export const ProjectVersionStatusSchema = z.enum([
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
])

export type ProjectVersionStatus = z.infer<typeof ProjectVersionStatusSchema>

export const DeleteProjectVersionResponseSchema = z
  .object({
    Status: z
      .intersection(
        ProjectVersionStatusSchema,
        z.any().meta({ description: 'The status of the deletion operation.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Status: 'DELETING' }] })

export type DeleteProjectVersionResponse = z.infer<typeof DeleteProjectVersionResponseSchema>

export const DeleteProjectVersionRequestSchema = z.object({
  ProjectVersionArn: z.intersection(
    ProjectVersionArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the model version that you want to delete.',
      }),
  ),
})

export type DeleteProjectVersionRequest = z.infer<typeof DeleteProjectVersionRequestSchema>

export const DeleteStreamProcessorResponseSchema = z.object({})

export type DeleteStreamProcessorResponse = z.infer<typeof DeleteStreamProcessorResponseSchema>

export const DeleteStreamProcessorRequestSchema = z.object({
  Name: z.intersection(
    StreamProcessorNameSchema,
    z.any().meta({ description: 'The name of the stream processor you want to delete.' }),
  ),
})

export type DeleteStreamProcessorRequest = z.infer<typeof DeleteStreamProcessorRequestSchema>

export const DeleteUserResponseSchema = z.object({})

export type DeleteUserResponse = z.infer<typeof DeleteUserResponseSchema>

export const DeleteUserRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of an existing collection from which the UserID needs to be deleted. ',
      }),
  ),
  UserId: z.intersection(
    UserIdSchema,
    z.any().meta({ description: 'ID for the UserID to be deleted. ' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the request to <code>DeleteUser</code>. If you use the same token with multiple <code>DeleteUser </code>requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
        }),
    )
    .exactOptional(),
})

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>

export const ULongSchema = z.int().min(0)

export type ULong = z.infer<typeof ULongSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTime = z.infer<typeof DateTimeSchema>

export const DescribeCollectionResponseSchema = z.object({
  FaceCount: z
    .intersection(
      ULongSchema,
      z
        .any()
        .meta({
          description:
            'The number of faces that are indexed into the collection. To index faces into a collection, use <a>IndexFaces</a>.',
        }),
    )
    .exactOptional(),
  FaceModelVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The version of the face model that's used by the collection for face detection.</p> <p>For more information, see Model versioning in the Amazon Rekognition Developer Guide.</p>",
        }),
    )
    .exactOptional(),
  CollectionARN: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the collection.' }),
    )
    .exactOptional(),
  CreationTimestamp: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The number of milliseconds since the Unix epoch time until the creation of the collection. The Unix epoch time is 00:00:00 Coordinated Universal Time (UTC), Thursday, 1 January 1970.',
        }),
    )
    .exactOptional(),
  UserCount: z
    .intersection(
      ULongSchema,
      z.any().meta({ description: 'The number of UserIDs assigned to the specified colleciton.' }),
    )
    .exactOptional(),
})

export type DescribeCollectionResponse = z.infer<typeof DescribeCollectionResponseSchema>

export const DescribeCollectionRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'The ID of the collection to describe.' }),
  ),
})

export type DescribeCollectionRequest = z.infer<typeof DescribeCollectionRequestSchema>

export const DatasetStatusSchema = z.enum([
  'CREATE_IN_PROGRESS',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
  'UPDATE_IN_PROGRESS',
  'UPDATE_COMPLETE',
  'UPDATE_FAILED',
  'DELETE_IN_PROGRESS',
])

export type DatasetStatus = z.infer<typeof DatasetStatusSchema>

export const StatusMessageSchema = z.string()

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const DatasetStatusMessageCodeSchema = z.enum(['SUCCESS', 'SERVICE_ERROR', 'CLIENT_ERROR'])

export type DatasetStatusMessageCode = z.infer<typeof DatasetStatusMessageCodeSchema>

export const DatasetStatsSchema = z
  .object({
    LabeledEntries: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({ description: ' The total number of images in the dataset that have labels. ' }),
      )
      .exactOptional(),
    TotalEntries: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: ' The total number of images in the dataset. ' }),
      )
      .exactOptional(),
    TotalLabels: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: ' The total number of labels declared in the dataset. ' }),
      )
      .exactOptional(),
    ErrorEntries: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({ description: ' The total number of entries that contain at least one error. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Provides statistics about a dataset. For more information, see <a>DescribeDataset</a>. ',
  })

export type DatasetStats = z.infer<typeof DatasetStatsSchema>

export const DatasetDescriptionSchema = z
  .object({
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: ' The Unix timestamp for the time and date that the dataset was created. ',
          }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              ' The Unix timestamp for the date and time that the dataset was last updated. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DatasetStatusSchema,
        z.any().meta({ description: ' The status of the dataset. ' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: ' The status message for the dataset. ' }),
      )
      .exactOptional(),
    StatusMessageCode: z
      .intersection(
        DatasetStatusMessageCodeSchema,
        z
          .any()
          .meta({
            description:
              ' The status message code for the dataset operation. If a service error occurs, try the API call again later. If a client error occurs, check the input parameters to the dataset API call that failed. ',
          }),
      )
      .exactOptional(),
    DatasetStats: z
      .intersection(
        DatasetStatsSchema,
        z.any().meta({ description: ' The status message code for the dataset. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> A description for a dataset. For more information, see <a>DescribeDataset</a>.</p> <p>The status fields <code>Status</code>, <code>StatusMessage</code>, and <code>StatusMessageCode</code> reflect the last operation on the dataset. </p>',
  })

export type DatasetDescription = z.infer<typeof DatasetDescriptionSchema>

export const DescribeDatasetResponseSchema = z
  .object({
    DatasetDescription: z
      .intersection(
        DatasetDescriptionSchema,
        z.any().meta({ description: ' The description for the dataset. ' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeDatasetResponse = z.infer<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = z.object({
  DatasetArn: z.intersection(
    DatasetArnSchema,
    z
      .any()
      .meta({
        description: ' The Amazon Resource Name (ARN) of the dataset that you want to describe. ',
      }),
  ),
})

export type DescribeDatasetRequest = z.infer<typeof DescribeDatasetRequestSchema>

export const InferenceUnitsSchema = z.int().min(1)

export type InferenceUnits = z.infer<typeof InferenceUnitsSchema>

export const ValidationDataSchema = z
  .object({
    Assets: z
      .intersection(
        AssetsSchema,
        z.any().meta({ description: 'The assets that comprise the validation data. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the Amazon S3 bucket location of the validation data for a model training job. </p> <p>The validation data includes error information for individual JSON Lines in the dataset. For more information, see <i>Debugging a Failed Model Training</i> in the Amazon Rekognition Custom Labels Developer Guide. </p> <p>You get the <code>ValidationData</code> object for the training dataset (<a>TrainingDataResult</a>) and the test dataset (<a>TestingDataResult</a>) by calling <a>DescribeProjectVersions</a>. </p> <p>The assets array contains a single <a>Asset</a> object. The <a>GroundTruthManifest</a> field of the Asset object contains the S3 bucket location of the validation data. </p>',
  })

export type ValidationData = z.infer<typeof ValidationDataSchema>

export const TrainingDataResultSchema = z
  .object({
    Input: z
      .intersection(
        TrainingDataSchema,
        z.any().meta({ description: 'The training assets that you supplied for training.' }),
      )
      .exactOptional(),
    Output: z
      .intersection(
        TrainingDataSchema,
        z
          .any()
          .meta({
            description:
              'The images (assets) that were actually trained by Amazon Rekognition Custom Labels. ',
          }),
      )
      .exactOptional(),
    Validation: z
      .intersection(
        ValidationDataSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data validation manifest. The data validation manifest is created for the training dataset during model training.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sagemaker Groundtruth format manifest files for the input, output and validation datasets that are used and created during testing.',
  })

export type TrainingDataResult = z.infer<typeof TrainingDataResultSchema>

export const TestingDataResultSchema = z
  .object({
    Input: z
      .intersection(
        TestingDataSchema,
        z.any().meta({ description: 'The testing dataset that was supplied for training.' }),
      )
      .exactOptional(),
    Output: z
      .intersection(
        TestingDataSchema,
        z
          .any()
          .meta({
            description:
              'The subset of the dataset that was actually tested. Some images (assets) might not be tested due to file formatting and other issues. ',
          }),
      )
      .exactOptional(),
    Validation: z
      .intersection(
        ValidationDataSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data validation manifest. The data validation manifest is created for the test dataset during model training.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sagemaker Groundtruth format manifest files for the input, output and validation datasets that are used and created during testing.',
  })

export type TestingDataResult = z.infer<typeof TestingDataResultSchema>

export const SummarySchema = z
  .object({ S3Object: S3ObjectSchema.exactOptional() })
  .meta({
    description:
      '<p>The S3 bucket that contains the training summary. The training summary includes aggregated evaluation metrics for the entire testing dataset and metrics for each individual label. </p> <p>You get the training summary S3 bucket location by calling <a>DescribeProjectVersions</a>. </p>',
  })

export type Summary = z.infer<typeof SummarySchema>

export const EvaluationResultSchema = z
  .object({
    F1Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The F1 score for the evaluation of all labels. The F1 score metric evaluates the overall precision and recall performance of the model as a single value. A higher value indicates better precision and recall performance. A lower score indicates that precision, recall, or both are performing poorly. ',
          }),
      )
      .exactOptional(),
    Summary: z
      .intersection(
        SummarySchema,
        z.any().meta({ description: 'The S3 bucket that contains the training summary.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The evaluation results for the training of a model.' })

export type EvaluationResult = z.infer<typeof EvaluationResultSchema>

export const ProjectVersionDescriptionSchema = z
  .object({
    ProjectVersionArn: z
      .intersection(
        ProjectVersionArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the model version. ' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The Unix datetime for the date and time that training started.' }),
      )
      .exactOptional(),
    MinInferenceUnits: z
      .intersection(
        InferenceUnitsSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of inference units used by the model. For more information, see <a>StartProjectVersion</a>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ProjectVersionStatusSchema,
        z.any().meta({ description: 'The current status of the model version.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({ description: 'A descriptive message for an error or warning that occurred.' }),
      )
      .exactOptional(),
    BillableTrainingTimeInSeconds: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description:
              'The duration, in seconds, that you were billed for a successful training of the model version. This value is only returned if the model version has been successfully trained.',
          }),
      )
      .exactOptional(),
    TrainingEndTimestamp: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The Unix date and time that training of the model ended.' }),
      )
      .exactOptional(),
    OutputConfig: z
      .intersection(
        OutputConfigSchema,
        z.any().meta({ description: 'The location where training results are saved.' }),
      )
      .exactOptional(),
    TrainingDataResult: z
      .intersection(
        TrainingDataResultSchema,
        z.any().meta({ description: 'Contains information about the training results.' }),
      )
      .exactOptional(),
    TestingDataResult: z
      .intersection(
        TestingDataResultSchema,
        z.any().meta({ description: 'Contains information about the testing results.' }),
      )
      .exactOptional(),
    EvaluationResult: z
      .intersection(
        EvaluationResultSchema,
        z
          .any()
          .meta({
            description:
              'The training results. <code>EvaluationResult</code> is only returned if training is successful.',
          }),
      )
      .exactOptional(),
    ManifestSummary: z
      .intersection(
        GroundTruthManifestSchema,
        z
          .any()
          .meta({
            description:
              'The location of the summary manifest. The summary manifest provides aggregate data validation results for the training and test datasets.',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifer for the AWS Key Management Service key (AWS KMS key) that was used to encrypt the model during training. ',
          }),
      )
      .exactOptional(),
    MaxInferenceUnits: z
      .intersection(
        InferenceUnitsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of inference units Amazon Rekognition Custom Labels uses to auto-scale the model. For more information, see <a>StartProjectVersion</a>.',
          }),
      )
      .exactOptional(),
    SourceProjectVersionArn: z
      .intersection(
        ProjectVersionArnSchema,
        z
          .any()
          .meta({
            description:
              'If the model version was copied from a different project, <code>SourceProjectVersionArn</code> contains the ARN of the source model version. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A description of a version of an Amazon Rekognition Custom Labels model.' })

export type ProjectVersionDescription = z.infer<typeof ProjectVersionDescriptionSchema>

export const ProjectVersionDescriptionsSchema = z.array(ProjectVersionDescriptionSchema)

export type ProjectVersionDescriptions = z.infer<typeof ProjectVersionDescriptionsSchema>

export const ExtendedPaginationTokenSchema = z.string().max(1024)

export type ExtendedPaginationToken = z.infer<typeof ExtendedPaginationTokenSchema>

export const DescribeProjectVersionsResponseSchema = z
  .object({
    ProjectVersionDescriptions: z
      .intersection(
        ProjectVersionDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of model descriptions. The list is sorted by the creation date and time of the model versions, latest to earliest.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        ExtendedPaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeProjectVersionsResponse = z.infer<typeof DescribeProjectVersionsResponseSchema>

export const VersionNamesSchema = z.array(VersionNameSchema).min(1).max(10)

export type VersionNames = z.infer<typeof VersionNamesSchema>

export const ProjectVersionsPageSizeSchema = z.int().min(1).max(100)

export type ProjectVersionsPageSize = z.infer<typeof ProjectVersionsPageSizeSchema>

export const DescribeProjectVersionsRequestSchema = z.object({
  ProjectArn: z.intersection(
    ProjectArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the project that contains the models you want to describe.',
      }),
  ),
  VersionNames: z
    .intersection(
      VersionNamesSchema,
      z
        .any()
        .meta({
          description:
            "A list of model version names that you want to describe. You can add up to 10 model version names to the list. If you don't specify a value, all model descriptions are returned. A version name is part of a model (ProjectVersion) ARN. For example, <code>my-model.2020-01-21T09.10.15</code> is the version name in the following ARN. <code>arn:aws:rekognition:us-east-1:123456789012:project/getting-started/version/<i>my-model.2020-01-21T09.10.15</i>/1234567890123</code>.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      ExtendedPaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ProjectVersionsPageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
        }),
    )
    .exactOptional(),
})

export type DescribeProjectVersionsRequest = z.infer<typeof DescribeProjectVersionsRequestSchema>

export const InvalidPaginationTokenExceptionSchema = z.any()

export type InvalidPaginationTokenException = z.infer<typeof InvalidPaginationTokenExceptionSchema>

export const DatasetMetadataSchema = z
  .object({
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: ' The Unix timestamp for the date and time that the dataset was created. ',
          }),
      )
      .exactOptional(),
    DatasetType: z
      .intersection(DatasetTypeSchema, z.any().meta({ description: ' The type of the dataset. ' }))
      .exactOptional(),
    DatasetArn: z
      .intersection(
        DatasetArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) for the dataset. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DatasetStatusSchema,
        z.any().meta({ description: ' The status for the dataset. ' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: ' The status message for the dataset. ' }),
      )
      .exactOptional(),
    StatusMessageCode: z
      .intersection(
        DatasetStatusMessageCodeSchema,
        z
          .any()
          .meta({
            description:
              ' The status message code for the dataset operation. If a service error occurs, try the API call again later. If a client error occurs, check the input parameters to the dataset API call that failed. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Summary information for an Amazon Rekognition Custom Labels dataset. For more information, see <a>ProjectDescription</a>. ',
  })

export type DatasetMetadata = z.infer<typeof DatasetMetadataSchema>

export const DatasetMetadataListSchema = z.array(DatasetMetadataSchema)

export type DatasetMetadataList = z.infer<typeof DatasetMetadataListSchema>

export const ProjectDescriptionSchema = z
  .object({
    ProjectArn: z
      .intersection(
        ProjectArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The Unix timestamp for the date and time that the project was created.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ProjectStatusSchema,
        z.any().meta({ description: 'The current status of the project.' }),
      )
      .exactOptional(),
    Datasets: z
      .intersection(
        DatasetMetadataListSchema,
        z
          .any()
          .meta({
            description: ' Information about the training and test datasets in the project. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A description of an Amazon Rekognition Custom Labels project. For more information, see <a>DescribeProjects</a>.',
  })

export type ProjectDescription = z.infer<typeof ProjectDescriptionSchema>

export const ProjectDescriptionsSchema = z.array(ProjectDescriptionSchema)

export type ProjectDescriptions = z.infer<typeof ProjectDescriptionsSchema>

export const DescribeProjectsResponseSchema = z
  .object({
    ProjectDescriptions: z
      .intersection(
        ProjectDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of project descriptions. The list is sorted by the date and time the projects are created.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        ExtendedPaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeProjectsResponse = z.infer<typeof DescribeProjectsResponseSchema>

export const ProjectsPageSizeSchema = z.int().min(1).max(100)

export type ProjectsPageSize = z.infer<typeof ProjectsPageSizeSchema>

export const ProjectNamesSchema = z.array(ProjectNameSchema).min(1).max(10)

export type ProjectNames = z.infer<typeof ProjectNamesSchema>

export const DescribeProjectsRequestSchema = z.object({
  NextToken: z
    .intersection(
      ExtendedPaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ProjectsPageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
        }),
    )
    .exactOptional(),
  ProjectNames: z
    .intersection(
      ProjectNamesSchema,
      z
        .any()
        .meta({
          description:
            "A list of the projects that you want Amazon Rekognition Custom Labels to describe. If you don't specify a value, the response includes descriptions for all the projects in your AWS account.",
        }),
    )
    .exactOptional(),
})

export type DescribeProjectsRequest = z.infer<typeof DescribeProjectsRequestSchema>

export const StreamProcessorStatusSchema = z.enum([
  'STOPPED',
  'STARTING',
  'RUNNING',
  'FAILED',
  'STOPPING',
  'UPDATING',
])

export type StreamProcessorStatus = z.infer<typeof StreamProcessorStatusSchema>

export const DescribeStreamProcessorResponseSchema = z.object({
  Name: z
    .intersection(
      StreamProcessorNameSchema,
      z.any().meta({ description: 'Name of the stream processor. ' }),
    )
    .exactOptional(),
  StreamProcessorArn: z
    .intersection(
      StreamProcessorArnSchema,
      z.any().meta({ description: 'ARN of the stream processor.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StreamProcessorStatusSchema,
      z.any().meta({ description: 'Current status of the stream processor.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Detailed status message about the stream processor.' }),
    )
    .exactOptional(),
  CreationTimestamp: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'Date and time the stream processor was created' }),
    )
    .exactOptional(),
  LastUpdateTimestamp: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time, in Unix format, the stream processor was last updated. For example, when the stream processor moves from a running state to a failed state, or when the user starts or stops the stream processor.',
        }),
    )
    .exactOptional(),
  Input: z
    .intersection(
      StreamProcessorInputSchema,
      z
        .any()
        .meta({ description: 'Kinesis video stream that provides the source streaming video.' }),
    )
    .exactOptional(),
  Output: z
    .intersection(
      StreamProcessorOutputSchema,
      z
        .any()
        .meta({
          description:
            'Kinesis data stream to which Amazon Rekognition Video puts the analysis results.',
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({ description: 'ARN of the IAM role that allows access to the stream processor.' }),
    )
    .exactOptional(),
  Settings: z
    .intersection(
      StreamProcessorSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Input parameters used in a streaming video analyzed by a stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels.',
        }),
    )
    .exactOptional(),
  NotificationChannel: StreamProcessorNotificationChannelSchema.exactOptional(),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            ' The identifier for your AWS Key Management Service key (AWS KMS key). This is an optional parameter for label detection stream processors. ',
        }),
    )
    .exactOptional(),
  RegionsOfInterest: z
    .intersection(
      RegionsOfInterestSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. This is an optional parameter for label detection stream processors. ',
        }),
    )
    .exactOptional(),
  DataSharingPreference: z
    .intersection(
      StreamProcessorDataSharingPreferenceSchema,
      z
        .any()
        .meta({
          description:
            ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
        }),
    )
    .exactOptional(),
})

export type DescribeStreamProcessorResponse = z.infer<typeof DescribeStreamProcessorResponseSchema>

export const DescribeStreamProcessorRequestSchema = z.object({
  Name: z.intersection(
    StreamProcessorNameSchema,
    z.any().meta({ description: 'Name of the stream processor for which you want information.' }),
  ),
})

export type DescribeStreamProcessorRequest = z.infer<typeof DescribeStreamProcessorRequestSchema>

export const GeometrySchema = z
  .object({
    BoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z
          .any()
          .meta({
            description:
              "An axis-aligned coarse representation of the detected item's location on the image.",
          }),
      )
      .exactOptional(),
    Polygon: z
      .intersection(
        PolygonSchema,
        z
          .any()
          .meta({
            description:
              'Within the bounding box, a fine-grained polygon around the detected item.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about where an object (<a>DetectCustomLabels</a>) or text (<a>DetectText</a>) is located on an image.',
  })

export type Geometry = z.infer<typeof GeometrySchema>

export const CustomLabelSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the custom label.' }))
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that the model has in the detection of the custom label. The range is 0-100. A higher value indicates a higher confidence.',
          }),
      )
      .exactOptional(),
    Geometry: z
      .intersection(
        GeometrySchema,
        z
          .any()
          .meta({
            description:
              'The location of the detected object on the image that corresponds to the custom label. Includes an axis aligned coarse bounding box surrounding the object and a finer grain polygon for more accurate spatial information.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A custom label detected in an image by a call to <a>DetectCustomLabels</a>.',
  })

export type CustomLabel = z.infer<typeof CustomLabelSchema>

export const CustomLabelsSchema = z.array(CustomLabelSchema)

export type CustomLabels = z.infer<typeof CustomLabelsSchema>

export const DetectCustomLabelsResponseSchema = z
  .object({
    CustomLabels: z
      .intersection(
        CustomLabelsSchema,
        z.any().meta({ description: 'An array of custom labels detected in the input image.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        CustomLabels: [
          { Confidence: 67.56399536132812, Name: 'with_leaves' },
          { Confidence: 50.65699768066406, Name: 'without_leaves' },
        ],
      },
    ],
  })

export type DetectCustomLabelsResponse = z.infer<typeof DetectCustomLabelsResponseSchema>

export const DetectCustomLabelsRequestSchema = z.object({
  ProjectVersionArn: z.intersection(
    ProjectVersionArnSchema,
    z.any().meta({ description: 'The ARN of the model version that you want to use.' }),
  ),
  Image: ImageSchema,
  MaxResults: z
    .intersection(
      UIntegerSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results you want the service to return in the response. The service returns the specified number of highest confidence labels ranked from highest confidence to lowest.',
        }),
    )
    .exactOptional(),
  MinConfidence: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the minimum confidence level for the labels to return. <code>DetectCustomLabels</code> doesn't return any labels with a confidence value that's lower than this specified value. If you specify a value of 0, <code>DetectCustomLabels</code> returns all labels, regardless of the assumed threshold applied to each label. If you don't specify a value for <code>MinConfidence</code>, <code>DetectCustomLabels</code> returns labels based on the assumed threshold of each label.",
        }),
    )
    .exactOptional(),
})

export type DetectCustomLabelsRequest = z.infer<typeof DetectCustomLabelsRequestSchema>

export const ResourceNotReadyExceptionSchema = z.any()

export type ResourceNotReadyException = z.infer<typeof ResourceNotReadyExceptionSchema>

export const AgeRangeSchema = z
  .object({
    Low: z
      .intersection(UIntegerSchema, z.any().meta({ description: 'The lowest estimated age.' }))
      .exactOptional(),
    High: z
      .intersection(UIntegerSchema, z.any().meta({ description: 'The highest estimated age.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Structure containing the estimated age range, in years, for a face.</p> <p>Amazon Rekognition estimates an age range for faces detected in the input image. Estimated age ranges can overlap. A face of a 5-year-old might have an estimated range of 4-6, while the face of a 6-year-old might have an estimated range of 4-8.</p>',
  })

export type AgeRange = z.infer<typeof AgeRangeSchema>

export const EyeglassesSchema = z
  .object({
    Value: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean value that indicates whether the face is wearing eye glasses or not.',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Level of confidence in the determination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether or not the face is wearing eye glasses, and the confidence level in the determination.',
  })

export type Eyeglasses = z.infer<typeof EyeglassesSchema>

export const SunglassesSchema = z
  .object({
    Value: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean value that indicates whether the face is wearing sunglasses or not.',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Level of confidence in the determination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether or not the face is wearing sunglasses, and the confidence level in the determination.',
  })

export type Sunglasses = z.infer<typeof SunglassesSchema>

export const GenderTypeSchema = z.enum(['Male', 'Female'])

export type GenderType = z.infer<typeof GenderTypeSchema>

export const GenderSchema = z
  .object({
    Value: z
      .intersection(
        GenderTypeSchema,
        z.any().meta({ description: 'The predicted gender of the face.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Level of confidence in the prediction.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The predicted gender of a detected face. </p> <p>Amazon Rekognition makes gender binary (male/female) predictions based on the physical appearance of a face in a particular image. This kind of prediction is not designed to categorize a person’s gender identity, and you shouldn't use Amazon Rekognition to make such a determination. For example, a male actor wearing a long-haired wig and earrings for a role might be predicted as female.</p> <p>Using Amazon Rekognition to make gender binary predictions is best suited for use cases where aggregate gender distribution statistics need to be analyzed without identifying specific users. For example, the percentage of female users compared to male users on a social media platform. </p> <p>We don't recommend using gender binary predictions to make decisions that impact an individual's rights, privacy, or access to services.</p>",
  })

export type Gender = z.infer<typeof GenderSchema>

export const BeardSchema = z
  .object({
    Value: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Boolean value that indicates whether the face has beard or not.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Level of confidence in the determination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether or not the face has a beard, and the confidence level in the determination.',
  })

export type Beard = z.infer<typeof BeardSchema>

export const MustacheSchema = z
  .object({
    Value: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Boolean value that indicates whether the face has mustache or not.',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Level of confidence in the determination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether or not the face has a mustache, and the confidence level in the determination.',
  })

export type Mustache = z.infer<typeof MustacheSchema>

export const EyeOpenSchema = z
  .object({
    Value: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Boolean value that indicates whether the eyes on the face are open.',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Level of confidence in the determination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether or not the eyes on the face are open, and the confidence level in the determination.',
  })

export type EyeOpen = z.infer<typeof EyeOpenSchema>

export const MouthOpenSchema = z
  .object({
    Value: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Boolean value that indicates whether the mouth on the face is open or not.',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Level of confidence in the determination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates whether or not the mouth on the face is open, and the confidence level in the determination.',
  })

export type MouthOpen = z.infer<typeof MouthOpenSchema>

export const FaceOccludedSchema = z
  .object({
    Value: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. False if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others.',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that the service has detected the presence of a face occlusion.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <code>FaceOccluded</code> should return "true" with a high confidence score if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. <code>FaceOccluded</code> should return "false" with a high confidence score if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others. </p> <p>You can use <code>FaceOccluded</code> to determine if an obstruction on a face negatively impacts using the image for face matching.</p>',
  })

export type FaceOccluded = z.infer<typeof FaceOccludedSchema>

export const EyeDirectionSchema = z
  .object({
    Yaw: z
      .intersection(
        DegreeSchema,
        z.any().meta({ description: 'Value representing eye direction on the yaw axis.' }),
      )
      .exactOptional(),
    Pitch: z
      .intersection(
        DegreeSchema,
        z.any().meta({ description: 'Value representing eye direction on the pitch axis.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description: 'The confidence that the service has in its predicted eye direction.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates the direction the eyes are gazing in (independent of the head pose) as determined by its pitch and yaw. ',
  })

export type EyeDirection = z.infer<typeof EyeDirectionSchema>

export const FaceDetailSchema = z
  .object({
    BoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z.any().meta({ description: 'Bounding box of the face. Default attribute.' }),
      )
      .exactOptional(),
    AgeRange: z
      .intersection(
        AgeRangeSchema,
        z
          .any()
          .meta({
            description:
              'The estimated age range, in years, for the face. Low represents the lowest estimated age and High represents the highest estimated age.',
          }),
      )
      .exactOptional(),
    Smile: z
      .intersection(
        SmileSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the face is smiling, and the confidence level in the determination.',
          }),
      )
      .exactOptional(),
    Eyeglasses: z
      .intersection(
        EyeglassesSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the face is wearing eye glasses, and the confidence level in the determination.',
          }),
      )
      .exactOptional(),
    Sunglasses: z
      .intersection(
        SunglassesSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the face is wearing sunglasses, and the confidence level in the determination.',
          }),
      )
      .exactOptional(),
    Gender: z
      .intersection(
        GenderSchema,
        z.any().meta({ description: 'The predicted gender of a detected face. ' }),
      )
      .exactOptional(),
    Beard: z
      .intersection(
        BeardSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the face has a beard, and the confidence level in the determination.',
          }),
      )
      .exactOptional(),
    Mustache: z
      .intersection(
        MustacheSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the face has a mustache, and the confidence level in the determination.',
          }),
      )
      .exactOptional(),
    EyesOpen: z
      .intersection(
        EyeOpenSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the eyes on the face are open, and the confidence level in the determination.',
          }),
      )
      .exactOptional(),
    MouthOpen: z
      .intersection(
        MouthOpenSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not the mouth on the face is open, and the confidence level in the determination.',
          }),
      )
      .exactOptional(),
    Emotions: z
      .intersection(
        EmotionsSchema,
        z
          .any()
          .meta({
            description:
              "The emotions that appear to be expressed on the face, and the confidence level in the determination. The API is only making a determination of the physical appearance of a person's face. It is not a determination of the person’s internal emotional state and should not be used in such a way. For example, a person pretending to have a sad face might not be sad emotionally.",
          }),
      )
      .exactOptional(),
    Landmarks: z
      .intersection(
        LandmarksSchema,
        z
          .any()
          .meta({
            description: 'Indicates the location of landmarks on the face. Default attribute.',
          }),
      )
      .exactOptional(),
    Pose: z
      .intersection(
        PoseSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the pose of the face as determined by its pitch, roll, and yaw. Default attribute.',
          }),
      )
      .exactOptional(),
    Quality: z
      .intersection(
        ImageQualitySchema,
        z
          .any()
          .meta({ description: 'Identifies image brightness and sharpness. Default attribute.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'Confidence level that the bounding box contains a face (and not a different object such as a tree). Default attribute.',
          }),
      )
      .exactOptional(),
    FaceOccluded: z
      .intersection(
        FaceOccludedSchema,
        z
          .any()
          .meta({
            description:
              ' <code>FaceOccluded</code> should return "true" with a high confidence score if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. <code>FaceOccluded</code> should return "false" with a high confidence score if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others. ',
          }),
      )
      .exactOptional(),
    EyeDirection: z
      .intersection(
        EyeDirectionSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the direction the eyes are gazing in, as defined by pitch and yaw.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Structure containing attributes of the face that the algorithm detected.</p> <p>A <code>FaceDetail</code> object contains either the default facial attributes or all facial attributes. The default attributes are <code>BoundingBox</code>, <code>Confidence</code>, <code>Landmarks</code>, <code>Pose</code>, and <code>Quality</code>.</p> <p> <a>GetFaceDetection</a> is the only Amazon Rekognition Video stored video operation that can return a <code>FaceDetail</code> object with all attributes. To specify which attributes to return, use the <code>FaceAttributes</code> input parameter for <a>StartFaceDetection</a>. The following Amazon Rekognition Video operations return only the default attributes. The corresponding Start operations don't have a <code>FaceAttributes</code> input parameter:</p> <ul> <li> <p>GetCelebrityRecognition</p> </li> <li> <p>GetPersonTracking</p> </li> <li> <p>GetFaceSearch</p> </li> </ul> <p>The Amazon Rekognition Image <a>DetectFaces</a> and <a>IndexFaces</a> operations can return all facial attributes. To specify which attributes to return, use the <code>Attributes</code> input parameter for <code>DetectFaces</code>. For <code>IndexFaces</code>, use the <code>DetectAttributes</code> input parameter.</p>",
  })

export type FaceDetail = z.infer<typeof FaceDetailSchema>

export const FaceDetailListSchema = z.array(FaceDetailSchema)

export type FaceDetailList = z.infer<typeof FaceDetailListSchema>

export const DetectFacesResponseSchema = z
  .object({
    FaceDetails: z
      .intersection(
        FaceDetailListSchema,
        z.any().meta({ description: 'Details of each face found in the image. ' }),
      )
      .exactOptional(),
    OrientationCorrection: z
      .intersection(
        OrientationCorrectionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The value of <code>OrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DetectFacesResponse = z.infer<typeof DetectFacesResponseSchema>

export const AttributeSchema = z.enum([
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
])

export type Attribute = z.infer<typeof AttributeSchema>

export const AttributesSchema = z.array(AttributeSchema)

export type Attributes = z.infer<typeof AttributesSchema>

export const DetectFacesRequestSchema = z.object({
  Image: z.intersection(
    ImageSchema,
    z
      .any()
      .meta({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
  ),
  Attributes: z
    .intersection(
      AttributesSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of facial attributes you want to be returned. A <code>DEFAULT</code> subset of facial attributes - <code>BoundingBox</code>, <code>Confidence</code>, <code>Pose</code>, <code>Quality</code>, and <code>Landmarks</code> - will always be returned. You can request for specific facial attributes (in addition to the default list) - by using [<code>"DEFAULT", "FACE_OCCLUDED"</code>] or just [<code>"FACE_OCCLUDED"</code>]. You can request for all facial attributes by using [<code>"ALL"]</code>. Requesting more attributes may increase response time.</p> <p>If you provide both, <code>["ALL", "DEFAULT"]</code>, the service uses a logical "AND" operator to determine which attributes to return (in this case, all attributes). </p> <p>Note that while the FaceOccluded and EyeDirection attributes are supported when using <code>DetectFaces</code>, they aren\'t supported when analyzing videos with <code>StartFaceDetection</code> and <code>GetFaceDetection</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type DetectFacesRequest = z.infer<typeof DetectFacesRequestSchema>

export const DominantColorSchema = z
  .object({
    Red: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: 'The Red RGB value for a dominant color.' }),
      )
      .exactOptional(),
    Blue: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: 'The Blue RGB value for a dominant color.' }),
      )
      .exactOptional(),
    Green: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: 'The Green RGB value for a dominant color.' }),
      )
      .exactOptional(),
    HexCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Hex code equivalent of the RGB values for a dominant color.' }),
      )
      .exactOptional(),
    CSSColor: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The CSS color name of a dominant color.' }),
      )
      .exactOptional(),
    SimplifiedColor: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'One of 12 simplified color names applied to a dominant color.' }),
      )
      .exactOptional(),
    PixelPercent: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description: 'The percentage of image pixels that have a given dominant color.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A description of the dominant colors in an image.' })

export type DominantColor = z.infer<typeof DominantColorSchema>

export const DominantColorsSchema = z.array(DominantColorSchema)

export type DominantColors = z.infer<typeof DominantColorsSchema>

export const InstanceSchema = z
  .object({
    BoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z.any().meta({ description: 'The position of the label instance on the image.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that Amazon Rekognition has in the accuracy of the bounding box.',
          }),
      )
      .exactOptional(),
    DominantColors: z
      .intersection(
        DominantColorsSchema,
        z
          .any()
          .meta({ description: 'The dominant colors found in an individual instance of a label.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An instance of a label returned by Amazon Rekognition Image (<a>DetectLabels</a>) or by Amazon Rekognition Video (<a>GetLabelDetection</a>).',
  })

export type Instance = z.infer<typeof InstanceSchema>

export const InstancesSchema = z.array(InstanceSchema)

export type Instances = z.infer<typeof InstancesSchema>

export const ParentSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the parent label.' }))
      .exactOptional(),
  })
  .meta({ description: 'A parent label for a label. A label can have 0, 1, or more parents. ' })

export type Parent = z.infer<typeof ParentSchema>

export const ParentsSchema = z.array(ParentSchema)

export type Parents = z.infer<typeof ParentsSchema>

export const LabelAliasSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of an alias for a given label.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A potential alias of for a given label.' })

export type LabelAlias = z.infer<typeof LabelAliasSchema>

export const LabelAliasesSchema = z.array(LabelAliasSchema)

export type LabelAliases = z.infer<typeof LabelAliasesSchema>

export const LabelCategorySchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of a category that applies to a given label.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The category that applies to a given label.' })

export type LabelCategory = z.infer<typeof LabelCategorySchema>

export const LabelCategoriesSchema = z.array(LabelCategorySchema)

export type LabelCategories = z.infer<typeof LabelCategoriesSchema>

export const LabelSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name (label) of the object or scene.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(PercentSchema, z.any().meta({ description: 'Level of confidence.' }))
      .exactOptional(),
    Instances: z
      .intersection(
        InstancesSchema,
        z
          .any()
          .meta({
            description:
              'If <code>Label</code> represents an object, <code>Instances</code> contains the bounding boxes for each instance of the detected object. Bounding boxes are returned for common object labels such as people, cars, furniture, apparel or pets.',
          }),
      )
      .exactOptional(),
    Parents: z
      .intersection(
        ParentsSchema,
        z
          .any()
          .meta({
            description:
              'The parent labels for a label. The response includes all ancestor labels.',
          }),
      )
      .exactOptional(),
    Aliases: z
      .intersection(
        LabelAliasesSchema,
        z.any().meta({ description: 'A list of potential aliases for a given label.' }),
      )
      .exactOptional(),
    Categories: z
      .intersection(
        LabelCategoriesSchema,
        z.any().meta({ description: 'A list of the categories associated with a given label.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Structure containing details about the detected label, including the name, detected instances, parent labels, and level of confidence.</p> <p> </p>',
  })

export type Label = z.infer<typeof LabelSchema>

export const LabelsSchema = z.array(LabelSchema)

export type Labels = z.infer<typeof LabelsSchema>

export const DetectLabelsImageQualitySchema = z
  .object({
    Brightness: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The brightness of an image provided for label detection.' }),
      )
      .exactOptional(),
    Sharpness: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The sharpness of an image provided for label detection.' }),
      )
      .exactOptional(),
    Contrast: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The contrast of an image provided for label detection.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The quality of an image provided for label detection, with regard to brightness, sharpness, and contrast.',
  })

export type DetectLabelsImageQuality = z.infer<typeof DetectLabelsImageQualitySchema>

export const DetectLabelsImageForegroundSchema = z
  .object({
    Quality: z
      .intersection(
        DetectLabelsImageQualitySchema,
        z
          .any()
          .meta({
            description:
              'The quality of the image foreground as defined by brightness and sharpness.',
          }),
      )
      .exactOptional(),
    DominantColors: z
      .intersection(
        DominantColorsSchema,
        z
          .any()
          .meta({
            description:
              'The dominant colors found in the foreground of an image, defined with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The foreground of the image with regard to image quality and dominant colors.',
  })

export type DetectLabelsImageForeground = z.infer<typeof DetectLabelsImageForegroundSchema>

export const DetectLabelsImageBackgroundSchema = z
  .object({
    Quality: z
      .intersection(
        DetectLabelsImageQualitySchema,
        z
          .any()
          .meta({
            description:
              'The quality of the image background as defined by brightness and sharpness.',
          }),
      )
      .exactOptional(),
    DominantColors: z
      .intersection(
        DominantColorsSchema,
        z
          .any()
          .meta({
            description:
              'The dominant colors found in the background of an image, defined with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The background of the image with regard to image quality and dominant colors.',
  })

export type DetectLabelsImageBackground = z.infer<typeof DetectLabelsImageBackgroundSchema>

export const DetectLabelsImagePropertiesSchema = z
  .object({
    Quality: z
      .intersection(
        DetectLabelsImageQualitySchema,
        z
          .any()
          .meta({
            description:
              'Information about the quality of the image foreground as defined by brightness, sharpness, and contrast. The higher the value the greater the brightness, sharpness, and contrast respectively.',
          }),
      )
      .exactOptional(),
    DominantColors: z
      .intersection(
        DominantColorsSchema,
        z
          .any()
          .meta({
            description:
              'Information about the dominant colors found in an image, described with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
          }),
      )
      .exactOptional(),
    Foreground: z
      .intersection(
        DetectLabelsImageForegroundSchema,
        z
          .any()
          .meta({
            description:
              'Information about the properties of an image’s foreground, including the foreground’s quality and dominant colors, including the quality and dominant colors of the image.',
          }),
      )
      .exactOptional(),
    Background: z
      .intersection(
        DetectLabelsImageBackgroundSchema,
        z
          .any()
          .meta({
            description:
              'Information about the properties of an image’s background, including the background’s quality and dominant colors, including the quality and dominant colors of the image.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the quality and dominant colors of an input image. Quality and color information is returned for the entire image, foreground, and background.',
  })

export type DetectLabelsImageProperties = z.infer<typeof DetectLabelsImagePropertiesSchema>

export const DetectLabelsResponseSchema = z
  .object({
    Labels: z
      .intersection(
        LabelsSchema,
        z.any().meta({ description: 'An array of labels for the real-world objects detected. ' }),
      )
      .exactOptional(),
    OrientationCorrection: z
      .intersection(
        OrientationCorrectionSchema,
        z
          .any()
          .meta({
            description:
              "<p>The value of <code>OrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
          }),
      )
      .exactOptional(),
    LabelModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Version number of the label detection model that was used to detect labels.',
          }),
      )
      .exactOptional(),
    ImageProperties: z
      .intersection(
        DetectLabelsImagePropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Information about the properties of the input image, such as brightness, sharpness, contrast, and dominant colors.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Labels: [
          { Confidence: 99.25072479248047, Name: 'People' },
          { Confidence: 99.25074005126953, Name: 'Person' },
        ],
      },
    ],
  })

export type DetectLabelsResponse = z.infer<typeof DetectLabelsResponseSchema>

export const DetectLabelsFeatureNameSchema = z.enum(['GENERAL_LABELS', 'IMAGE_PROPERTIES'])

export type DetectLabelsFeatureName = z.infer<typeof DetectLabelsFeatureNameSchema>

export const DetectLabelsFeatureListSchema = z.array(DetectLabelsFeatureNameSchema).min(0).max(2)

export type DetectLabelsFeatureList = z.infer<typeof DetectLabelsFeatureListSchema>

export const GeneralLabelsFilterValueSchema = z
  .string()
  .regex(/[A-Za-z0-9àâèçñó'-_(). ]*/)
  .min(0)
  .max(50)

export type GeneralLabelsFilterValue = z.infer<typeof GeneralLabelsFilterValueSchema>

export const GeneralLabelsFilterListSchema = z.array(GeneralLabelsFilterValueSchema).min(0).max(100)

export type GeneralLabelsFilterList = z.infer<typeof GeneralLabelsFilterListSchema>

export const GeneralLabelsSettingsSchema = z
  .object({
    LabelInclusionFilters: z
      .intersection(
        GeneralLabelsFilterListSchema,
        z
          .any()
          .meta({
            description: 'The labels that should be included in the return from DetectLabels.',
          }),
      )
      .exactOptional(),
    LabelExclusionFilters: z
      .intersection(
        GeneralLabelsFilterListSchema,
        z
          .any()
          .meta({
            description: 'The labels that should be excluded from the return from DetectLabels.',
          }),
      )
      .exactOptional(),
    LabelCategoryInclusionFilters: z
      .intersection(
        GeneralLabelsFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The label categories that should be included in the return from DetectLabels.',
          }),
      )
      .exactOptional(),
    LabelCategoryExclusionFilters: z
      .intersection(
        GeneralLabelsFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The label categories that should be excluded from the return from DetectLabels.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains filters for the object labels returned by DetectLabels. Filters can be inclusive, exclusive, or a combination of both and can be applied to individual labels or entire label categories. To see a list of label categories, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/labels.html">Detecting Labels</a>.',
  })

export type GeneralLabelsSettings = z.infer<typeof GeneralLabelsSettingsSchema>

export const DetectLabelsMaxDominantColorsSchema = z.int().min(0).max(20)

export type DetectLabelsMaxDominantColors = z.infer<typeof DetectLabelsMaxDominantColorsSchema>

export const DetectLabelsImagePropertiesSettingsSchema = z
  .object({
    MaxDominantColors: z
      .intersection(
        DetectLabelsMaxDominantColorsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of dominant colors to return when detecting labels in an image. The default value is 10.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for the IMAGE_PROPERTIES feature type.' })

export type DetectLabelsImagePropertiesSettings = z.infer<
  typeof DetectLabelsImagePropertiesSettingsSchema
>

export const DetectLabelsSettingsSchema = z
  .object({
    GeneralLabels: z
      .intersection(
        GeneralLabelsSettingsSchema,
        z.any().meta({ description: 'Contains the specified filters for GENERAL_LABELS.' }),
      )
      .exactOptional(),
    ImageProperties: z
      .intersection(
        DetectLabelsImagePropertiesSettingsSchema,
        z
          .any()
          .meta({
            description: 'Contains the chosen number of maximum dominant colors in an image.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for the DetectLabels request. Settings can include filters for both GENERAL_LABELS and IMAGE_PROPERTIES. GENERAL_LABELS filters can be inclusive or exclusive and applied to individual labels or label categories. IMAGE_PROPERTIES filters allow specification of a maximum number of dominant colors.',
  })

export type DetectLabelsSettings = z.infer<typeof DetectLabelsSettingsSchema>

export const DetectLabelsRequestSchema = z.object({
  Image: z.intersection(
    ImageSchema,
    z
      .any()
      .meta({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing image bytes is not supported. Images stored in an S3 Bucket do not need to be base64-encoded.</p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
  ),
  MaxLabels: z
    .intersection(
      UIntegerSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of labels you want the service to return in the response. The service returns the specified number of highest confidence labels. Only valid when GENERAL_LABELS is specified as a feature type in the Feature input parameter.',
        }),
    )
    .exactOptional(),
  MinConfidence: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the minimum confidence level for the labels to return. Amazon Rekognition doesn't return any labels with confidence lower than this specified value.</p> <p>If <code>MinConfidence</code> is not specified, the operation returns labels with a confidence values greater than or equal to 55 percent. Only valid when GENERAL_LABELS is specified as a feature type in the Feature input parameter.</p>",
        }),
    )
    .exactOptional(),
  Features: z
    .intersection(
      DetectLabelsFeatureListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the types of analysis to perform. Specifying GENERAL_LABELS uses the label detection feature, while specifying IMAGE_PROPERTIES returns information regarding image color and quality. If no option is specified GENERAL_LABELS is used by default.',
        }),
    )
    .exactOptional(),
  Settings: z
    .intersection(
      DetectLabelsSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A list of the filters to be applied to returned detected labels and image properties. Specified filters can be inclusive, exclusive, or a combination of both. Filters can be used for individual labels or label categories. The exact label names or label categories must be supplied. For a full list of labels and label categories, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/labels.html">Detecting labels</a>.',
        }),
    )
    .exactOptional(),
})

export type DetectLabelsRequest = z.infer<typeof DetectLabelsRequestSchema>

export const ModerationLabelSchema = z
  .object({
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the confidence that Amazon Rekognition has that the label has been correctly identified.</p> <p>If you don't specify the <code>MinConfidence</code> parameter in the call to <code>DetectModerationLabels</code>, the operation returns labels with a confidence value greater than or equal to 50 percent.</p>",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The label name for the type of unsafe content detected in the image.',
          }),
      )
      .exactOptional(),
    ParentName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name for the parent label. Labels at the top level of the hierarchy have the parent label <code>""</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a single type of inappropriate, unwanted, or offensive content found in an image or video. Each type of moderated content has a label within a hierarchical taxonomy. For more information, see Content moderation in the Amazon Rekognition Developer Guide.',
  })

export type ModerationLabel = z.infer<typeof ModerationLabelSchema>

export const ModerationLabelsSchema = z.array(ModerationLabelSchema)

export type ModerationLabels = z.infer<typeof ModerationLabelsSchema>

export const HumanLoopArnSchema = z.string().max(256)

export type HumanLoopArn = z.infer<typeof HumanLoopArnSchema>

export const HumanLoopActivationReasonSchema = z.string()

export type HumanLoopActivationReason = z.infer<typeof HumanLoopActivationReasonSchema>

export const HumanLoopActivationReasonsSchema = z.array(HumanLoopActivationReasonSchema).min(1)

export type HumanLoopActivationReasons = z.infer<typeof HumanLoopActivationReasonsSchema>

export const HumanLoopActivationConditionsEvaluationResultsSchema = z.string().max(10240)

export type HumanLoopActivationConditionsEvaluationResults = z.infer<
  typeof HumanLoopActivationConditionsEvaluationResultsSchema
>

export const HumanLoopActivationOutputSchema = z
  .object({
    HumanLoopArn: z
      .intersection(
        HumanLoopArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the HumanLoop created.' }),
      )
      .exactOptional(),
    HumanLoopActivationReasons: z
      .intersection(
        HumanLoopActivationReasonsSchema,
        z.any().meta({ description: 'Shows if and why human review was needed.' }),
      )
      .exactOptional(),
    HumanLoopActivationConditionsEvaluationResults: z
      .intersection(
        HumanLoopActivationConditionsEvaluationResultsSchema,
        z
          .any()
          .meta({
            description:
              'Shows the result of condition evaluations, including those conditions which activated a human review.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Shows the results of the human in the loop evaluation. If there is no HumanLoopArn, the input did not trigger human review.',
  })

export type HumanLoopActivationOutput = z.infer<typeof HumanLoopActivationOutputSchema>

export const DetectModerationLabelsResponseSchema = z.object({
  ModerationLabels: z
    .intersection(
      ModerationLabelsSchema,
      z
        .any()
        .meta({
          description:
            'Array of detected Moderation labels and the time, in milliseconds from the start of the video, they were detected.',
        }),
    )
    .exactOptional(),
  ModerationModelVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Version number of the moderation detection model that was used to detect unsafe content.',
        }),
    )
    .exactOptional(),
  HumanLoopActivationOutput: z
    .intersection(
      HumanLoopActivationOutputSchema,
      z.any().meta({ description: 'Shows the results of the human in the loop evaluation.' }),
    )
    .exactOptional(),
})

export type DetectModerationLabelsResponse = z.infer<typeof DetectModerationLabelsResponseSchema>

export const HumanLoopNameSchema = z
  .string()
  .regex(/^[a-z0-9](-*[a-z0-9])*/)
  .min(1)
  .max(63)

export type HumanLoopName = z.infer<typeof HumanLoopNameSchema>

export const FlowDefinitionArnSchema = z.string().max(256)

export type FlowDefinitionArn = z.infer<typeof FlowDefinitionArnSchema>

export const ContentClassifierSchema = z.enum([
  'FreeOfPersonallyIdentifiableInformation',
  'FreeOfAdultContent',
])

export type ContentClassifier = z.infer<typeof ContentClassifierSchema>

export const ContentClassifiersSchema = z.array(ContentClassifierSchema).max(256)

export type ContentClassifiers = z.infer<typeof ContentClassifiersSchema>

export const HumanLoopDataAttributesSchema = z
  .object({
    ContentClassifiers: z
      .intersection(
        ContentClassifiersSchema,
        z
          .any()
          .meta({
            description:
              'Sets whether the input image is free of personally identifiable information.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Allows you to set attributes of the image. Currently, you can declare an image as free of personally identifiable information.',
  })

export type HumanLoopDataAttributes = z.infer<typeof HumanLoopDataAttributesSchema>

export const HumanLoopConfigSchema = z
  .object({
    HumanLoopName: z.intersection(
      HumanLoopNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the human review used for this image. This should be kept unique within a region.',
        }),
    ),
    FlowDefinitionArn: z.intersection(
      FlowDefinitionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the flow definition. You can create a flow definition by using the Amazon Sagemaker <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/API_CreateFlowDefinition.html">CreateFlowDefinition</a> Operation. ',
        }),
    ),
    DataAttributes: z
      .intersection(
        HumanLoopDataAttributesSchema,
        z.any().meta({ description: 'Sets attributes of the input data.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sets up the flow definition the image will be sent to if one of the conditions is met. You can also set certain attributes of the image before review.',
  })

export type HumanLoopConfig = z.infer<typeof HumanLoopConfigSchema>

export const DetectModerationLabelsRequestSchema = z.object({
  Image: z.intersection(
    ImageSchema,
    z
      .any()
      .meta({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
  ),
  MinConfidence: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the minimum confidence level for the labels to return. Amazon Rekognition doesn't return any labels with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinConfidence</code>, the operation returns labels with confidence values greater than or equal to 50 percent.</p>",
        }),
    )
    .exactOptional(),
  HumanLoopConfig: z
    .intersection(
      HumanLoopConfigSchema,
      z
        .any()
        .meta({
          description:
            'Sets up the configuration for human evaluation, including the FlowDefinition the image will be sent to.',
        }),
    )
    .exactOptional(),
})

export type DetectModerationLabelsRequest = z.infer<typeof DetectModerationLabelsRequestSchema>

export const HumanLoopQuotaExceededExceptionSchema = z.any()

export type HumanLoopQuotaExceededException = z.infer<typeof HumanLoopQuotaExceededExceptionSchema>

export const BodyPartSchema = z.enum(['FACE', 'HEAD', 'LEFT_HAND', 'RIGHT_HAND'])

export type BodyPart = z.infer<typeof BodyPartSchema>

export const ProtectiveEquipmentTypeSchema = z.enum(['FACE_COVER', 'HAND_COVER', 'HEAD_COVER'])

export type ProtectiveEquipmentType = z.infer<typeof ProtectiveEquipmentTypeSchema>

export const CoversBodyPartSchema = z
  .object({
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that Amazon Rekognition has in the value of <code>Value</code>.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'True if the PPE covers the corresponding body part, otherwise false.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an item of Personal Protective Equipment covering a corresponding body part. For more information, see <a>DetectProtectiveEquipment</a>.',
  })

export type CoversBodyPart = z.infer<typeof CoversBodyPartSchema>

export const EquipmentDetectionSchema = z
  .object({
    BoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z.any().meta({ description: 'A bounding box surrounding the item of detected PPE.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that Amazon Rekognition has that the bounding box (<code>BoundingBox</code>) contains an item of PPE.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ProtectiveEquipmentTypeSchema,
        z.any().meta({ description: 'The type of detected PPE.' }),
      )
      .exactOptional(),
    CoversBodyPart: z
      .intersection(
        CoversBodyPartSchema,
        z
          .any()
          .meta({ description: 'Information about the body part covered by the detected PPE.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an item of Personal Protective Equipment (PPE) detected by <a>DetectProtectiveEquipment</a>. For more information, see <a>DetectProtectiveEquipment</a>.',
  })

export type EquipmentDetection = z.infer<typeof EquipmentDetectionSchema>

export const EquipmentDetectionsSchema = z.array(EquipmentDetectionSchema)

export type EquipmentDetections = z.infer<typeof EquipmentDetectionsSchema>

export const ProtectiveEquipmentBodyPartSchema = z
  .object({
    Name: z
      .intersection(BodyPartSchema, z.any().meta({ description: 'The detected body part.' }))
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that Amazon Rekognition has in the detection accuracy of the detected body part. ',
          }),
      )
      .exactOptional(),
    EquipmentDetections: z
      .intersection(
        EquipmentDetectionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of Personal Protective Equipment items detected around a body part.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a body part detected by <a>DetectProtectiveEquipment</a> that contains PPE. An array of <code>ProtectiveEquipmentBodyPart</code> objects is returned for each person detected by <code>DetectProtectiveEquipment</code>. ',
  })

export type ProtectiveEquipmentBodyPart = z.infer<typeof ProtectiveEquipmentBodyPartSchema>

export const BodyPartsSchema = z.array(ProtectiveEquipmentBodyPartSchema)

export type BodyParts = z.infer<typeof BodyPartsSchema>

export const ProtectiveEquipmentPersonSchema = z
  .object({
    BodyParts: z
      .intersection(
        BodyPartsSchema,
        z
          .any()
          .meta({
            description:
              "An array of body parts detected on a person's body (including body parts without PPE). ",
          }),
      )
      .exactOptional(),
    BoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z.any().meta({ description: 'A bounding box around the detected person.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that Amazon Rekognition has that the bounding box contains a person.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the detected person. The identifier is only unique for a single call to <code>DetectProtectiveEquipment</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A person detected by a call to <a>DetectProtectiveEquipment</a>. The API returns all persons detected in the input image in an array of <code>ProtectiveEquipmentPerson</code> objects.',
  })

export type ProtectiveEquipmentPerson = z.infer<typeof ProtectiveEquipmentPersonSchema>

export const ProtectiveEquipmentPersonsSchema = z.array(ProtectiveEquipmentPersonSchema)

export type ProtectiveEquipmentPersons = z.infer<typeof ProtectiveEquipmentPersonsSchema>

export const ProtectiveEquipmentPersonIdsSchema = z.array(UIntegerSchema)

export type ProtectiveEquipmentPersonIds = z.infer<typeof ProtectiveEquipmentPersonIdsSchema>

export const ProtectiveEquipmentSummarySchema = z
  .object({
    PersonsWithRequiredEquipment: z
      .intersection(
        ProtectiveEquipmentPersonIdsSchema,
        z
          .any()
          .meta({
            description:
              'An array of IDs for persons who are wearing detected personal protective equipment. ',
          }),
      )
      .exactOptional(),
    PersonsWithoutRequiredEquipment: z
      .intersection(
        ProtectiveEquipmentPersonIdsSchema,
        z
          .any()
          .meta({
            description:
              'An array of IDs for persons who are not wearing all of the types of PPE specified in the <code>RequiredEquipmentTypes</code> field of the detected personal protective equipment. ',
          }),
      )
      .exactOptional(),
    PersonsIndeterminate: z
      .intersection(
        ProtectiveEquipmentPersonIdsSchema,
        z
          .any()
          .meta({
            description:
              'An array of IDs for persons where it was not possible to determine if they are wearing personal protective equipment. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Summary information for required items of personal protective equipment (PPE) detected on persons by a call to <a>DetectProtectiveEquipment</a>. You specify the required type of PPE in the <code>SummarizationAttributes</code> (<a>ProtectiveEquipmentSummarizationAttributes</a>) input parameter. The summary includes which persons were detected wearing the required personal protective equipment (<code>PersonsWithRequiredEquipment</code>), which persons were detected as not wearing the required PPE (<code>PersonsWithoutRequiredEquipment</code>), and the persons in which a determination could not be made (<code>PersonsIndeterminate</code>).</p> <p>To get a total for each category, use the size of the field array. For example, to find out how many people were detected as wearing the specified PPE, use the size of the <code>PersonsWithRequiredEquipment</code> array. If you want to find out more about a person, such as the location (<a>BoundingBox</a>) of the person on the image, use the person ID in each array element. Each person ID matches the ID field of a <a>ProtectiveEquipmentPerson</a> object returned in the <code>Persons</code> array by <code>DetectProtectiveEquipment</code>.</p>',
  })

export type ProtectiveEquipmentSummary = z.infer<typeof ProtectiveEquipmentSummarySchema>

export const DetectProtectiveEquipmentResponseSchema = z.object({
  ProtectiveEquipmentModelVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the PPE detection model used to detect PPE in the image.',
        }),
    )
    .exactOptional(),
  Persons: z
    .intersection(
      ProtectiveEquipmentPersonsSchema,
      z
        .any()
        .meta({
          description:
            'An array of persons detected in the image (including persons not wearing PPE).',
        }),
    )
    .exactOptional(),
  Summary: z
    .intersection(
      ProtectiveEquipmentSummarySchema,
      z
        .any()
        .meta({
          description:
            'Summary information for the types of PPE specified in the <code>SummarizationAttributes</code> input parameter.',
        }),
    )
    .exactOptional(),
})

export type DetectProtectiveEquipmentResponse = z.infer<
  typeof DetectProtectiveEquipmentResponseSchema
>

export const ProtectiveEquipmentTypesSchema = z.array(ProtectiveEquipmentTypeSchema)

export type ProtectiveEquipmentTypes = z.infer<typeof ProtectiveEquipmentTypesSchema>

export const ProtectiveEquipmentSummarizationAttributesSchema = z
  .object({
    MinConfidence: z.intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            "<p>The minimum confidence level for which you want summary information. The confidence level applies to person detection, body part detection, equipment detection, and body part coverage. Amazon Rekognition doesn't return summary information with a confidence than this specified value. There isn't a default value.</p> <p>Specify a <code>MinConfidence</code> value that is between 50-100% as <code>DetectProtectiveEquipment</code> returns predictions only where the detection confidence is between 50% - 100%. If you specify a value that is less than 50%, the results are the same specifying a value of 50%.</p> <p> </p>",
        }),
    ),
    RequiredEquipmentTypes: z.intersection(
      ProtectiveEquipmentTypesSchema,
      z
        .any()
        .meta({
          description:
            "An array of personal protective equipment types for which you want summary information. If a person is detected wearing a required requipment type, the person's ID is added to the <code>PersonsWithRequiredEquipment</code> array field returned in <a>ProtectiveEquipmentSummary</a> by <code>DetectProtectiveEquipment</code>. ",
        }),
    ),
  })
  .meta({
    description:
      'Specifies summary attributes to return from a call to <a>DetectProtectiveEquipment</a>. You can specify which types of PPE to summarize. You can also specify a minimum confidence value for detections. Summary information is returned in the <code>Summary</code> (<a>ProtectiveEquipmentSummary</a>) field of the response from <code>DetectProtectiveEquipment</code>. The summary includes which persons in an image were detected wearing the requested types of person protective equipment (PPE), which persons were detected as not wearing PPE, and the persons in which a determination could not be made. For more information, see <a>ProtectiveEquipmentSummary</a>.',
  })

export type ProtectiveEquipmentSummarizationAttributes = z.infer<
  typeof ProtectiveEquipmentSummarizationAttributesSchema
>

export const DetectProtectiveEquipmentRequestSchema = z.object({
  Image: z.intersection(
    ImageSchema,
    z
      .any()
      .meta({
        description:
          'The image in which you want to detect PPE on detected persons. The image can be passed as image bytes or you can reference an image stored in an Amazon S3 bucket. ',
      }),
  ),
  SummarizationAttributes: z
    .intersection(
      ProtectiveEquipmentSummarizationAttributesSchema,
      z.any().meta({ description: 'An array of PPE types that you want to summarize.' }),
    )
    .exactOptional(),
})

export type DetectProtectiveEquipmentRequest = z.infer<
  typeof DetectProtectiveEquipmentRequestSchema
>

export const TextTypesSchema = z.enum(['LINE', 'WORD'])

export type TextTypes = z.infer<typeof TextTypesSchema>

export const TextDetectionSchema = z
  .object({
    DetectedText: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The word or line of text recognized by Amazon Rekognition. ' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        TextTypesSchema,
        z.any().meta({ description: 'The type of text that was detected.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the detected text. The identifier is only unique for a single call to <code>DetectText</code>. ',
          }),
      )
      .exactOptional(),
    ParentId: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The Parent identifier for the detected text identified by the value of <code>ID</code>. If the type of detected text is <code>LINE</code>, the value of <code>ParentId</code> is <code>Null</code>. ',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that Amazon Rekognition has in the accuracy of the detected text and the accuracy of the geometry points around the detected text.',
          }),
      )
      .exactOptional(),
    Geometry: z
      .intersection(
        GeometrySchema,
        z
          .any()
          .meta({
            description:
              'The location of the detected text on the image. Includes an axis aligned coarse bounding box surrounding the text and a finer grain polygon for more accurate spatial information.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about a word or line of text detected by <a>DetectText</a>.</p> <p>The <code>DetectedText</code> field contains the text that Amazon Rekognition detected in the image. </p> <p>Every word and line has an identifier (<code>Id</code>). Each word belongs to a line and has a parent identifier (<code>ParentId</code>) that identifies the line of text in which the word appears. The word <code>Id</code> is also an index for the word within a line of words. </p> <p>For more information, see Detecting text in the Amazon Rekognition Developer Guide.</p>',
  })

export type TextDetection = z.infer<typeof TextDetectionSchema>

export const TextDetectionListSchema = z.array(TextDetectionSchema)

export type TextDetectionList = z.infer<typeof TextDetectionListSchema>

export const DetectTextResponseSchema = z.object({
  TextDetections: z
    .intersection(
      TextDetectionListSchema,
      z.any().meta({ description: 'An array of text that was detected in the input image.' }),
    )
    .exactOptional(),
  TextModelVersion: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The model version used to detect text.' }),
    )
    .exactOptional(),
})

export type DetectTextResponse = z.infer<typeof DetectTextResponseSchema>

export const BoundingBoxHeightSchema = z.float32().min(0).max(1)

export type BoundingBoxHeight = z.infer<typeof BoundingBoxHeightSchema>

export const BoundingBoxWidthSchema = z.float32().min(0).max(1)

export type BoundingBoxWidth = z.infer<typeof BoundingBoxWidthSchema>

export const DetectionFilterSchema = z
  .object({
    MinConfidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'Sets the confidence of word detection. Words with detection confidence below this will be excluded from the result. Values should be between 0 and 100. The default MinConfidence is 80.',
          }),
      )
      .exactOptional(),
    MinBoundingBoxHeight: z
      .intersection(
        BoundingBoxHeightSchema,
        z
          .any()
          .meta({
            description:
              'Sets the minimum height of the word bounding box. Words with bounding box heights lesser than this value will be excluded from the result. Value is relative to the video frame height.',
          }),
      )
      .exactOptional(),
    MinBoundingBoxWidth: z
      .intersection(
        BoundingBoxWidthSchema,
        z
          .any()
          .meta({
            description:
              'Sets the minimum width of the word bounding box. Words with bounding boxes widths lesser than this value will be excluded from the result. Value is relative to the video frame width.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A set of parameters that allow you to filter out certain results from your returned results.',
  })

export type DetectionFilter = z.infer<typeof DetectionFilterSchema>

export const DetectTextFiltersSchema = z
  .object({
    WordFilter: DetectionFilterSchema.exactOptional(),
    RegionsOfInterest: z
      .intersection(
        RegionsOfInterestSchema,
        z
          .any()
          .meta({
            description:
              ' A Filter focusing on a certain area of the image. Uses a <code>BoundingBox</code> object to set the region of the image.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A set of optional parameters that you can use to set the criteria that the text must meet to be included in your response. <code>WordFilter</code> looks at a word’s height, width, and minimum confidence. <code>RegionOfInterest</code> lets you set a specific region of the image to look for text in. ',
  })

export type DetectTextFilters = z.infer<typeof DetectTextFiltersSchema>

export const DetectTextRequestSchema = z.object({
  Image: z.intersection(
    ImageSchema,
    z
      .any()
      .meta({
        description:
          "<p>The input image as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Rekognition operations, you can't pass image bytes. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>",
      }),
  ),
  Filters: z
    .intersection(
      DetectTextFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Optional parameters that let you set the criteria that the text must meet to be included in your response.',
        }),
    )
    .exactOptional(),
})

export type DetectTextRequest = z.infer<typeof DetectTextRequestSchema>

export const DisassociatedFaceSchema = z
  .object({
    FaceId: z
      .intersection(
        FaceIdSchema,
        z.any().meta({ description: 'Unique identifier assigned to the face.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides face metadata for the faces that are disassociated from a specific UserID.',
  })

export type DisassociatedFace = z.infer<typeof DisassociatedFaceSchema>

export const DisassociatedFacesListSchema = z.array(DisassociatedFaceSchema).min(0).max(100)

export type DisassociatedFacesList = z.infer<typeof DisassociatedFacesListSchema>

export const UnsuccessfulFaceDisassociationReasonSchema = z.enum([
  'FACE_NOT_FOUND',
  'ASSOCIATED_TO_A_DIFFERENT_USER',
])

export type UnsuccessfulFaceDisassociationReason = z.infer<
  typeof UnsuccessfulFaceDisassociationReasonSchema
>

export const UnsuccessfulFaceDisassociationReasonsSchema = z.array(
  UnsuccessfulFaceDisassociationReasonSchema,
)

export type UnsuccessfulFaceDisassociationReasons = z.infer<
  typeof UnsuccessfulFaceDisassociationReasonsSchema
>

export const UnsuccessfulFaceDisassociationSchema = z
  .object({
    FaceId: z
      .intersection(
        FaceIdSchema,
        z.any().meta({ description: 'A unique identifier assigned to the face. ' }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        UserIdSchema,
        z
          .any()
          .meta({ description: 'A provided ID for the UserID. Unique within the collection. ' }),
      )
      .exactOptional(),
    Reasons: z
      .intersection(
        UnsuccessfulFaceDisassociationReasonsSchema,
        z.any().meta({ description: 'The reason why the deletion was unsuccessful. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully disassociated.',
  })

export type UnsuccessfulFaceDisassociation = z.infer<typeof UnsuccessfulFaceDisassociationSchema>

export const UnsuccessfulFaceDisassociationListSchema = z
  .array(UnsuccessfulFaceDisassociationSchema)
  .min(0)
  .max(500)

export type UnsuccessfulFaceDisassociationList = z.infer<
  typeof UnsuccessfulFaceDisassociationListSchema
>

export const DisassociateFacesResponseSchema = z
  .object({
    DisassociatedFaces: z
      .intersection(
        DisassociatedFacesListSchema,
        z
          .any()
          .meta({
            description:
              'An array of DissociatedFace objects containing FaceIds that are successfully disassociated with the UserID is returned. Returned if the DisassociatedFaces action is successful.',
          }),
      )
      .exactOptional(),
    UnsuccessfulFaceDisassociations: z
      .intersection(
        UnsuccessfulFaceDisassociationListSchema,
        z
          .any()
          .meta({
            description:
              'An array of UnsuccessfulDisassociation objects containing FaceIds that are not successfully associated, along with the reasons for the failure to associate. Returned if the DisassociateFaces action is successful.',
          }),
      )
      .exactOptional(),
    UserStatus: z
      .intersection(
        UserStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of an update made to a User. Reflects if the User has been updated for every requested change.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DisassociateFacesResponse = z.infer<typeof DisassociateFacesResponseSchema>

export const DisassociateFacesRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'The ID of an existing collection containing the UserID.' }),
  ),
  UserId: z.intersection(
    UserIdSchema,
    z.any().meta({ description: 'ID for the existing UserID.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the request to <code>DisassociateFaces</code>. If you use the same token with multiple <code>DisassociateFaces</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
        }),
    )
    .exactOptional(),
  FaceIds: z.intersection(
    UserFaceIdListSchema,
    z.any().meta({ description: 'An array of face IDs to disassociate from the UserID. ' }),
  ),
})

export type DisassociateFacesRequest = z.infer<typeof DisassociateFacesRequestSchema>

export const DistributeDatasetEntriesResponseSchema = z.object({}).meta({ examples: [{}] })

export type DistributeDatasetEntriesResponse = z.infer<
  typeof DistributeDatasetEntriesResponseSchema
>

export const DistributeDatasetSchema = z
  .object({
    Arn: z.intersection(
      DatasetArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the dataset that you want to use. ',
        }),
    ),
  })
  .meta({
    description:
      ' A training dataset or a test dataset used in a dataset distribution operation. For more information, see <a>DistributeDatasetEntries</a>. ',
  })

export type DistributeDataset = z.infer<typeof DistributeDatasetSchema>

export const DistributeDatasetMetadataListSchema = z.array(DistributeDatasetSchema).length(2)

export type DistributeDatasetMetadataList = z.infer<typeof DistributeDatasetMetadataListSchema>

export const DistributeDatasetEntriesRequestSchema = z.object({
  Datasets: z.intersection(
    DistributeDatasetMetadataListSchema,
    z
      .any()
      .meta({
        description:
          'The ARNS for the training dataset and test dataset that you want to use. The datasets must belong to the same project. The test dataset must be empty. ',
      }),
  ),
})

export type DistributeDatasetEntriesRequest = z.infer<typeof DistributeDatasetEntriesRequestSchema>

export const UrlSchema = z.string()

export type Url = z.infer<typeof UrlSchema>

export const UrlsSchema = z.array(UrlSchema).min(0).max(255)

export type Urls = z.infer<typeof UrlsSchema>

export const KnownGenderTypeSchema = z
  .enum(['Male', 'Female', 'Nonbinary', 'Unlisted'])
  .meta({ description: 'A list of enum string of possible gender values that Celebrity returns.' })

export type KnownGenderType = z.infer<typeof KnownGenderTypeSchema>

export const KnownGenderSchema = z
  .object({
    Type: z
      .intersection(
        KnownGenderTypeSchema,
        z
          .any()
          .meta({ description: 'A string value of the KnownGender info about the Celebrity.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The known gender identity for the celebrity that matches the provided ID. The known gender identity can be Male, Female, Nonbinary, or Unlisted.',
  })

export type KnownGender = z.infer<typeof KnownGenderSchema>

export const GetCelebrityInfoResponseSchema = z.object({
  Urls: z
    .intersection(
      UrlsSchema,
      z
        .any()
        .meta({ description: 'An array of URLs pointing to additional celebrity information. ' }),
    )
    .exactOptional(),
  Name: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the celebrity.' }))
    .exactOptional(),
  KnownGender: z
    .intersection(
      KnownGenderSchema,
      z.any().meta({ description: 'Retrieves the known gender for the celebrity.' }),
    )
    .exactOptional(),
})

export type GetCelebrityInfoResponse = z.infer<typeof GetCelebrityInfoResponseSchema>

export const RekognitionUniqueIdSchema = z.string().regex(/[0-9A-Za-z]*/)

export type RekognitionUniqueId = z.infer<typeof RekognitionUniqueIdSchema>

export const GetCelebrityInfoRequestSchema = z.object({
  Id: z.intersection(
    RekognitionUniqueIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID for the celebrity. You get the celebrity ID from a call to the <a>RecognizeCelebrities</a> operation, which recognizes celebrities in an image. ',
      }),
  ),
})

export type GetCelebrityInfoRequest = z.infer<typeof GetCelebrityInfoRequestSchema>

export const VideoJobStatusSchema = z.enum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'])

export type VideoJobStatus = z.infer<typeof VideoJobStatusSchema>

export const VideoColorRangeSchema = z.enum(['FULL', 'LIMITED'])

export type VideoColorRange = z.infer<typeof VideoColorRangeSchema>

export const VideoMetadataSchema = z
  .object({
    Codec: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Type of compression used in the analyzed video. ' }),
      )
      .exactOptional(),
    DurationMillis: z
      .intersection(
        ULongSchema,
        z.any().meta({ description: 'Length of the video in milliseconds.' }),
      )
      .exactOptional(),
    Format: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Format of the analyzed video. Possible values are MP4, MOV and AVI. ',
          }),
      )
      .exactOptional(),
    FrameRate: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'Number of frames per second in the video.' }),
      )
      .exactOptional(),
    FrameHeight: z
      .intersection(
        ULongSchema,
        z.any().meta({ description: 'Vertical pixel dimension of the video.' }),
      )
      .exactOptional(),
    FrameWidth: z
      .intersection(
        ULongSchema,
        z.any().meta({ description: 'Horizontal pixel dimension of the video.' }),
      )
      .exactOptional(),
    ColorRange: z
      .intersection(
        VideoColorRangeSchema,
        z
          .any()
          .meta({
            description:
              ' A description of the range of luminance values in a video, either LIMITED (16 to 235) or FULL (0 to 255). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
  })

export type VideoMetadata = z.infer<typeof VideoMetadataSchema>

export const PaginationTokenSchema = z.string().max(255)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const TimestampSchema = z.int()

export type Timestamp = z.infer<typeof TimestampSchema>

export const CelebrityDetailSchema = z
  .object({
    Urls: z
      .intersection(
        UrlsSchema,
        z
          .any()
          .meta({ description: 'An array of URLs pointing to additional celebrity information. ' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the celebrity.' }))
      .exactOptional(),
    Id: z
      .intersection(
        RekognitionUniqueIdSchema,
        z.any().meta({ description: 'The unique identifier for the celebrity. ' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence, in percentage, that Amazon Rekognition has that the recognized face is the celebrity. ',
          }),
      )
      .exactOptional(),
    BoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z.any().meta({ description: 'Bounding box around the body of a celebrity.' }),
      )
      .exactOptional(),
    Face: z
      .intersection(
        FaceDetailSchema,
        z.any().meta({ description: 'Face details for the recognized celebrity.' }),
      )
      .exactOptional(),
    KnownGender: z
      .intersection(
        KnownGenderSchema,
        z.any().meta({ description: 'Retrieves the known gender for the celebrity.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a recognized celebrity.' })

export type CelebrityDetail = z.infer<typeof CelebrityDetailSchema>

export const CelebrityRecognitionSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds from the start of the video, that the celebrity was recognized. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the celebrity first appears.',
          }),
      )
      .exactOptional(),
    Celebrity: z
      .intersection(
        CelebrityDetailSchema,
        z.any().meta({ description: 'Information about a recognized celebrity.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a detected celebrity and the time the celebrity was detected in a stored video. For more information, see GetCelebrityRecognition in the Amazon Rekognition Developer Guide.',
  })

export type CelebrityRecognition = z.infer<typeof CelebrityRecognitionSchema>

export const CelebrityRecognitionsSchema = z.array(CelebrityRecognitionSchema)

export type CelebrityRecognitions = z.infer<typeof CelebrityRecognitionsSchema>

export const JobIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(64)

export type JobId = z.infer<typeof JobIdSchema>

export const VideoSchema = z
  .object({
    S3Object: z
      .intersection(
        S3ObjectSchema,
        z.any().meta({ description: 'The Amazon S3 bucket name and file name for the video.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Video file stored in an Amazon S3 bucket. Amazon Rekognition video start operations such as <a>StartLabelDetection</a> use <code>Video</code> to specify a video for analysis. The supported file formats are .mp4, .mov and .avi.',
  })

export type Video = z.infer<typeof VideoSchema>

export const JobTagSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-:+=\/]+/)
  .min(1)
  .max(1024)

export type JobTag = z.infer<typeof JobTagSchema>

export const GetCelebrityRecognitionResponseSchema = z.object({
  JobStatus: z
    .intersection(
      VideoJobStatusSchema,
      z.any().meta({ description: 'The current status of the celebrity recognition job.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
    )
    .exactOptional(),
  VideoMetadata: z
    .intersection(
      VideoMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of celebrities.',
        }),
    )
    .exactOptional(),
  Celebrities: z
    .intersection(
      CelebrityRecognitionsSchema,
      z.any().meta({ description: 'Array of celebrities recognized in the video.' }),
    )
    .exactOptional(),
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Job identifier for the celebrity recognition operation for which you want to obtain results. The job identifer is returned by an initial call to StartCelebrityRecognition.',
        }),
    )
    .exactOptional(),
  Video: VideoSchema.exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            'A job identifier specified in the call to StartCelebrityRecognition and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
    )
    .exactOptional(),
})

export type GetCelebrityRecognitionResponse = z.infer<typeof GetCelebrityRecognitionResponseSchema>

export const MaxResultsSchema = z.int().min(1)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const CelebrityRecognitionSortBySchema = z.enum(['ID', 'TIMESTAMP'])

export type CelebrityRecognitionSortBy = z.infer<typeof CelebrityRecognitionSortBySchema>

export const GetCelebrityRecognitionRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'Job identifier for the required celebrity recognition analysis. You can get the job identifer from a call to <code>StartCelebrityRecognition</code>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more recognized celebrities to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of celebrities. ',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      CelebrityRecognitionSortBySchema,
      z
        .any()
        .meta({
          description:
            'Sort to use for celebrities returned in <code>Celebrities</code> field. Specify <code>ID</code> to sort by the celebrity identifier, specify <code>TIMESTAMP</code> to sort by the time the celebrity was recognized.',
        }),
    )
    .exactOptional(),
})

export type GetCelebrityRecognitionRequest = z.infer<typeof GetCelebrityRecognitionRequestSchema>

export const ContentModerationDetectionSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time, in milliseconds from the beginning of the video, that the content moderation label was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the moderated content first appears.',
          }),
      )
      .exactOptional(),
    ModerationLabel: z
      .intersection(
        ModerationLabelSchema,
        z
          .any()
          .meta({ description: 'The content moderation label detected by in the stored video.' }),
      )
      .exactOptional(),
    StartTimestampMillis: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description:
              'The time in milliseconds defining the start of the timeline segment containing a continuously detected moderation label.',
          }),
      )
      .exactOptional(),
    EndTimestampMillis: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description:
              ' The time in milliseconds defining the end of the timeline segment containing a continuously detected moderation label. ',
          }),
      )
      .exactOptional(),
    DurationMillis: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description:
              ' The time duration of a segment in milliseconds, I.e. time elapsed from StartTimestampMillis to EndTimestampMillis. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an inappropriate, unwanted, or offensive content label detection in a stored video.',
  })

export type ContentModerationDetection = z.infer<typeof ContentModerationDetectionSchema>

export const ContentModerationDetectionsSchema = z.array(ContentModerationDetectionSchema)

export type ContentModerationDetections = z.infer<typeof ContentModerationDetectionsSchema>

export const ContentModerationSortBySchema = z.enum(['NAME', 'TIMESTAMP'])

export type ContentModerationSortBy = z.infer<typeof ContentModerationSortBySchema>

export const ContentModerationAggregateBySchema = z.enum(['TIMESTAMPS', 'SEGMENTS'])

export type ContentModerationAggregateBy = z.infer<typeof ContentModerationAggregateBySchema>

export const GetContentModerationRequestMetadataSchema = z
  .object({
    SortBy: z
      .intersection(
        ContentModerationSortBySchema,
        z
          .any()
          .meta({ description: 'The sorting method chosen for a GetContentModeration request.' }),
      )
      .exactOptional(),
    AggregateBy: z
      .intersection(
        ContentModerationAggregateBySchema,
        z
          .any()
          .meta({
            description: 'The aggregation method chosen for a GetContentModeration request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata about a content moderation request, including the SortBy and AggregateBy options.',
  })

export type GetContentModerationRequestMetadata = z.infer<
  typeof GetContentModerationRequestMetadataSchema
>

export const GetContentModerationResponseSchema = z.object({
  JobStatus: z
    .intersection(
      VideoJobStatusSchema,
      z.any().meta({ description: 'The current status of the content moderation analysis job.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
    )
    .exactOptional(),
  VideoMetadata: z
    .intersection(
      VideoMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from <code>GetContentModeration</code>. ',
        }),
    )
    .exactOptional(),
  ModerationLabels: z
    .intersection(
      ContentModerationDetectionsSchema,
      z
        .any()
        .meta({
          description:
            'The detected inappropriate, unwanted, or offensive content moderation labels and the time(s) they were detected.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of content moderation labels. ',
        }),
    )
    .exactOptional(),
  ModerationModelVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Version number of the moderation detection model that was used to detect inappropriate, unwanted, or offensive content.',
        }),
    )
    .exactOptional(),
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Job identifier for the content moderation operation for which you want to obtain results. The job identifer is returned by an initial call to StartContentModeration.',
        }),
    )
    .exactOptional(),
  Video: VideoSchema.exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            'A job identifier specified in the call to StartContentModeration and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
    )
    .exactOptional(),
  GetRequestMetadata: z
    .intersection(
      GetContentModerationRequestMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about the paramters used when getting a response. Includes information on aggregation and sorting methods.',
        }),
    )
    .exactOptional(),
})

export type GetContentModerationResponse = z.infer<typeof GetContentModerationResponseSchema>

export const GetContentModerationRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier for the inappropriate, unwanted, or offensive content moderation job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetContentModeration</code>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Rekognition returns a pagination token in the response. You can use this pagination token to retrieve the next set of content moderation labels.',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      ContentModerationSortBySchema,
      z
        .any()
        .meta({
          description:
            'Sort to use for elements in the <code>ModerationLabelDetections</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time labels are detected. Use <code>NAME</code> to alphabetically group elements for a label together. Within each label group, the array element are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
        }),
    )
    .exactOptional(),
  AggregateBy: z
    .intersection(
      ContentModerationAggregateBySchema,
      z
        .any()
        .meta({
          description:
            'Defines how to aggregate results of the StartContentModeration request. Default aggregation option is TIMESTAMPS. SEGMENTS mode aggregates moderation labels over time.',
        }),
    )
    .exactOptional(),
})

export type GetContentModerationRequest = z.infer<typeof GetContentModerationRequestSchema>

export const FaceDetectionSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time, in milliseconds from the start of the video, that the face was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the face first appears.',
          }),
      )
      .exactOptional(),
    Face: z
      .intersection(
        FaceDetailSchema,
        z.any().meta({ description: 'The face properties for the detected face.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a face detected in a video analysis request and the time the face was detected in the video. ',
  })

export type FaceDetection = z.infer<typeof FaceDetectionSchema>

export const FaceDetectionsSchema = z.array(FaceDetectionSchema)

export type FaceDetections = z.infer<typeof FaceDetectionsSchema>

export const GetFaceDetectionResponseSchema = z.object({
  JobStatus: z
    .intersection(
      VideoJobStatusSchema,
      z.any().meta({ description: 'The current status of the face detection job.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
    )
    .exactOptional(),
  VideoMetadata: z
    .intersection(
      VideoMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of faces. ',
        }),
    )
    .exactOptional(),
  Faces: z
    .intersection(
      FaceDetectionsSchema,
      z
        .any()
        .meta({
          description:
            "An array of faces detected in the video. Each element contains a detected face's details and the time, in milliseconds from the start of the video, the face was detected. ",
        }),
    )
    .exactOptional(),
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Job identifier for the face detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartFaceDetection.',
        }),
    )
    .exactOptional(),
  Video: VideoSchema.exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            'A job identifier specified in the call to StartFaceDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
    )
    .exactOptional(),
})

export type GetFaceDetectionResponse = z.infer<typeof GetFaceDetectionResponseSchema>

export const GetFaceDetectionRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'Unique identifier for the face detection job. The <code>JobId</code> is returned from <code>StartFaceDetection</code>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there are more faces to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of faces.',
        }),
    )
    .exactOptional(),
})

export type GetFaceDetectionRequest = z.infer<typeof GetFaceDetectionRequestSchema>

export const LivenessSessionStatusSchema = z.enum([
  'CREATED',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
  'EXPIRED',
])

export type LivenessSessionStatus = z.infer<typeof LivenessSessionStatusSchema>

export const LivenessImageBlobSchema = z.string().min(1).max(204800)

export type LivenessImageBlob = z.infer<typeof LivenessImageBlobSchema>

export const AuditImageSchema = z
  .object({
    Bytes: z
      .intersection(
        LivenessImageBlobSchema,
        z
          .any()
          .meta({
            description:
              'The Base64-encoded bytes representing an image selected from the Face Liveness video and returned for audit purposes.',
          }),
      )
      .exactOptional(),
    S3Object: S3ObjectSchema.exactOptional(),
    BoundingBox: BoundingBoxSchema.exactOptional(),
  })
  .meta({
    description:
      'An image that is picked from the Face Liveness video and returned for audit trail purposes, returned as Base64-encoded bytes.',
  })

export type AuditImage = z.infer<typeof AuditImageSchema>

export const AuditImagesSchema = z.array(AuditImageSchema)

export type AuditImages = z.infer<typeof AuditImagesSchema>

export const GetFaceLivenessSessionResultsResponseSchema = z.object({
  SessionId: z.intersection(
    LivenessSessionIdSchema,
    z.any().meta({ description: 'The sessionId for which this request was called.' }),
  ),
  Status: z.intersection(
    LivenessSessionStatusSchema,
    z
      .any()
      .meta({
        description:
          'Represents a status corresponding to the state of the session. Possible statuses are: CREATED, IN_PROGRESS, SUCCEEDED, FAILED, EXPIRED.',
      }),
  ),
  Confidence: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            'Probabalistic confidence score for if the person in the given video was live, represented as a float value between 0 to 100.',
        }),
    )
    .exactOptional(),
  ReferenceImage: z
    .intersection(
      AuditImageSchema,
      z
        .any()
        .meta({
          description:
            "A high-quality image from the Face Liveness video that can be used for face comparison or search. It includes a bounding box of the face and the Base64-encoded bytes that return an image. If the CreateFaceLivenessSession request included an OutputConfig argument, the image will be uploaded to an S3Object specified in the output configuration. In case the reference image is not returned, it's recommended to retry the Liveness check.",
        }),
    )
    .exactOptional(),
  AuditImages: z
    .intersection(
      AuditImagesSchema,
      z
        .any()
        .meta({
          description:
            'A set of images from the Face Liveness video that can be used for audit purposes. It includes a bounding box of the face and the Base64-encoded bytes that return an image. If the CreateFaceLivenessSession request included an OutputConfig argument, the image will be uploaded to an S3Object specified in the output configuration. If no Amazon S3 bucket is defined, raw bytes are sent instead.',
        }),
    )
    .exactOptional(),
})

export type GetFaceLivenessSessionResultsResponse = z.infer<
  typeof GetFaceLivenessSessionResultsResponseSchema
>

export const GetFaceLivenessSessionResultsRequestSchema = z.object({
  SessionId: z.intersection(
    LivenessSessionIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique 128-bit UUID. This is used to uniquely identify the session and also acts as an idempotency token for all operations associated with the session.',
      }),
  ),
})

export type GetFaceLivenessSessionResultsRequest = z.infer<
  typeof GetFaceLivenessSessionResultsRequestSchema
>

export const SessionNotFoundExceptionSchema = z.any()

export type SessionNotFoundException = z.infer<typeof SessionNotFoundExceptionSchema>

export const PersonIndexSchema = z.int()

export type PersonIndex = z.infer<typeof PersonIndexSchema>

export const PersonDetailSchema = z
  .object({
    Index: z
      .intersection(
        PersonIndexSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for the person detected person within a video. Use to keep track of the person throughout the video. The identifier is not stored by Amazon Rekognition.',
          }),
      )
      .exactOptional(),
    BoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z.any().meta({ description: 'Bounding box around the detected person.' }),
      )
      .exactOptional(),
    Face: z
      .intersection(
        FaceDetailSchema,
        z.any().meta({ description: 'Face details for the detected person.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a person detected in a video analysis request.' })

export type PersonDetail = z.infer<typeof PersonDetailSchema>

export const ImageIdSchema = z
  .string()
  .regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)

export type ImageId = z.infer<typeof ImageIdSchema>

export const ExternalImageIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.\-:]+/)
  .min(1)
  .max(255)

export type ExternalImageId = z.infer<typeof ExternalImageIdSchema>

export const IndexFacesModelVersionSchema = z.string().regex(/[0-9\.]+/)

export type IndexFacesModelVersion = z.infer<typeof IndexFacesModelVersionSchema>

export const FaceSchema = z
  .object({
    FaceId: z
      .intersection(
        FaceIdSchema,
        z
          .any()
          .meta({ description: 'Unique identifier that Amazon Rekognition assigns to the face.' }),
      )
      .exactOptional(),
    BoundingBox: z
      .intersection(BoundingBoxSchema, z.any().meta({ description: 'Bounding box of the face.' }))
      .exactOptional(),
    ImageId: z
      .intersection(
        ImageIdSchema,
        z
          .any()
          .meta({
            description: 'Unique identifier that Amazon Rekognition assigns to the input image.',
          }),
      )
      .exactOptional(),
    ExternalImageId: z
      .intersection(
        ExternalImageIdSchema,
        z
          .any()
          .meta({ description: 'Identifier that you assign to all the faces in the input image.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'Confidence level that the bounding box contains a face (and not a different object such as a tree).',
          }),
      )
      .exactOptional(),
    IndexFacesModelVersion: z
      .intersection(
        IndexFacesModelVersionSchema,
        z
          .any()
          .meta({
            description:
              ' The version of the face detect and storage model that was used when indexing the face vector. ',
          }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        UserIdSchema,
        z.any().meta({ description: 'Unique identifier assigned to the user.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the face properties such as the bounding box, face ID, image ID of the input image, and external image ID that you assigned. ',
  })

export type Face = z.infer<typeof FaceSchema>

export const FaceMatchSchema = z
  .object({
    Similarity: z
      .intersection(
        PercentSchema,
        z.any().meta({ description: 'Confidence in the match of this face with the input face.' }),
      )
      .exactOptional(),
    Face: z
      .intersection(
        FaceSchema,
        z
          .any()
          .meta({
            description:
              'Describes the face properties such as the bounding box, face ID, image ID of the source image, and external image ID that you assigned.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides face metadata. In addition, it also provides the confidence in the match of this face with the input face.',
  })

export type FaceMatch = z.infer<typeof FaceMatchSchema>

export const FaceMatchListSchema = z.array(FaceMatchSchema)

export type FaceMatchList = z.infer<typeof FaceMatchListSchema>

export const PersonMatchSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds from the beginning of the video, that the person was matched in the video.',
          }),
      )
      .exactOptional(),
    Person: z
      .intersection(
        PersonDetailSchema,
        z.any().meta({ description: 'Information about the matched person.' }),
      )
      .exactOptional(),
    FaceMatches: z
      .intersection(
        FaceMatchListSchema,
        z
          .any()
          .meta({
            description:
              'Information about the faces in the input collection that match the face of a person in the video.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a person whose face matches a face(s) in an Amazon Rekognition collection. Includes information about the faces in the Amazon Rekognition collection (<a>FaceMatch</a>), information about the person (<a>PersonDetail</a>), and the time stamp for when the person was detected in a video. An array of <code>PersonMatch</code> objects is returned by <a>GetFaceSearch</a>. ',
  })

export type PersonMatch = z.infer<typeof PersonMatchSchema>

export const PersonMatchesSchema = z.array(PersonMatchSchema)

export type PersonMatches = z.infer<typeof PersonMatchesSchema>

export const GetFaceSearchResponseSchema = z.object({
  JobStatus: z
    .intersection(
      VideoJobStatusSchema,
      z.any().meta({ description: 'The current status of the face search job.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of search results. ',
        }),
    )
    .exactOptional(),
  VideoMetadata: z
    .intersection(
      VideoMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation. ',
        }),
    )
    .exactOptional(),
  Persons: z
    .intersection(
      PersonMatchesSchema,
      z
        .any()
        .meta({
          description:
            'An array of persons, <a>PersonMatch</a>, in the video whose face(s) match the face(s) in an Amazon Rekognition collection. It also includes time information for when persons are matched in the video. You specify the input collection in an initial call to <code>StartFaceSearch</code>. Each <code>Persons</code> element includes a time the person was matched, face match details (<code>FaceMatches</code>) for matching faces in the collection, and person information (<code>Person</code>) for the matched person. ',
        }),
    )
    .exactOptional(),
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Job identifier for the face search operation for which you want to obtain results. The job identifer is returned by an initial call to StartFaceSearch.',
        }),
    )
    .exactOptional(),
  Video: VideoSchema.exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            'A job identifier specified in the call to StartFaceSearch and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
    )
    .exactOptional(),
})

export type GetFaceSearchResponse = z.infer<typeof GetFaceSearchResponseSchema>

export const FaceSearchSortBySchema = z.enum(['INDEX', 'TIMESTAMP'])

export type FaceSearchSortBy = z.infer<typeof FaceSearchSortBySchema>

export const GetFaceSearchRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The job identifer for the search request. You get the job identifier from an initial call to <code>StartFaceSearch</code>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more search results to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of search results. ',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      FaceSearchSortBySchema,
      z
        .any()
        .meta({
          description:
            'Sort to use for grouping faces in the response. Use <code>TIMESTAMP</code> to group faces by the time that they are recognized. Use <code>INDEX</code> to sort by recognized faces. ',
        }),
    )
    .exactOptional(),
})

export type GetFaceSearchRequest = z.infer<typeof GetFaceSearchRequestSchema>

export const LabelDetectionSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time, in milliseconds from the start of the video, that the label was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the label first appears.',
          }),
      )
      .exactOptional(),
    Label: z
      .intersection(LabelSchema, z.any().meta({ description: 'Details about the detected label.' }))
      .exactOptional(),
    StartTimestampMillis: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description:
              'The time in milliseconds defining the start of the timeline segment containing a continuously detected label.',
          }),
      )
      .exactOptional(),
    EndTimestampMillis: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description:
              'The time in milliseconds defining the end of the timeline segment containing a continuously detected label.',
          }),
      )
      .exactOptional(),
    DurationMillis: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description:
              'The time duration of a segment in milliseconds, I.e. time elapsed from StartTimestampMillis to EndTimestampMillis.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a label detected in a video analysis request and the time the label was detected in the video. ',
  })

export type LabelDetection = z.infer<typeof LabelDetectionSchema>

export const LabelDetectionsSchema = z.array(LabelDetectionSchema)

export type LabelDetections = z.infer<typeof LabelDetectionsSchema>

export const LabelDetectionSortBySchema = z.enum(['NAME', 'TIMESTAMP'])

export type LabelDetectionSortBy = z.infer<typeof LabelDetectionSortBySchema>

export const LabelDetectionAggregateBySchema = z.enum(['TIMESTAMPS', 'SEGMENTS'])

export type LabelDetectionAggregateBy = z.infer<typeof LabelDetectionAggregateBySchema>

export const GetLabelDetectionRequestMetadataSchema = z
  .object({
    SortBy: z
      .intersection(
        LabelDetectionSortBySchema,
        z.any().meta({ description: 'The sorting method chosen for a GetLabelDetection request.' }),
      )
      .exactOptional(),
    AggregateBy: z
      .intersection(
        LabelDetectionAggregateBySchema,
        z
          .any()
          .meta({ description: 'The aggregation method chosen for a GetLabelDetection request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata about a label detection request, including the SortBy and AggregateBy options.',
  })

export type GetLabelDetectionRequestMetadata = z.infer<
  typeof GetLabelDetectionRequestMetadataSchema
>

export const GetLabelDetectionResponseSchema = z.object({
  JobStatus: z
    .intersection(
      VideoJobStatusSchema,
      z.any().meta({ description: 'The current status of the label detection job.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
    )
    .exactOptional(),
  VideoMetadata: z
    .intersection(
      VideoMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of labels.',
        }),
    )
    .exactOptional(),
  Labels: z
    .intersection(
      LabelDetectionsSchema,
      z
        .any()
        .meta({
          description:
            'An array of labels detected in the video. Each element contains the detected label and the time, in milliseconds from the start of the video, that the label was detected. ',
        }),
    )
    .exactOptional(),
  LabelModelVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Version number of the label detection model that was used to detect labels.',
        }),
    )
    .exactOptional(),
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Job identifier for the label detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartLabelDetection.',
        }),
    )
    .exactOptional(),
  Video: VideoSchema.exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            'A job identifier specified in the call to StartLabelDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
    )
    .exactOptional(),
  GetRequestMetadata: z
    .intersection(
      GetLabelDetectionRequestMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about the paramters used when getting a response. Includes information on aggregation and sorting methods.',
        }),
    )
    .exactOptional(),
})

export type GetLabelDetectionResponse = z.infer<typeof GetLabelDetectionResponseSchema>

export const GetLabelDetectionRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'Job identifier for the label detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartlabelDetection</code>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of labels. ',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      LabelDetectionSortBySchema,
      z
        .any()
        .meta({
          description:
            'Sort to use for elements in the <code>Labels</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time labels are detected. Use <code>NAME</code> to alphabetically group elements for a label together. Within each label group, the array element are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
        }),
    )
    .exactOptional(),
  AggregateBy: z
    .intersection(
      LabelDetectionAggregateBySchema,
      z
        .any()
        .meta({
          description:
            'Defines how to aggregate the returned results. Results can be aggregated by timestamps or segments.',
        }),
    )
    .exactOptional(),
})

export type GetLabelDetectionRequest = z.infer<typeof GetLabelDetectionRequestSchema>

export const PersonDetectionSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time, in milliseconds from the start of the video, that the person's path was tracked. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the person's path first appears.",
          }),
      )
      .exactOptional(),
    Person: z
      .intersection(
        PersonDetailSchema,
        z.any().meta({ description: 'Details about a person whose path was tracked in a video.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Details and path tracking information for a single time a person's path is tracked in a video. Amazon Rekognition operations that track people's paths return an array of <code>PersonDetection</code> objects with elements for each time a person's path is tracked in a video. </p> <p>For more information, see GetPersonTracking in the Amazon Rekognition Developer Guide. </p>",
  })

export type PersonDetection = z.infer<typeof PersonDetectionSchema>

export const PersonDetectionsSchema = z.array(PersonDetectionSchema)

export type PersonDetections = z.infer<typeof PersonDetectionsSchema>

export const GetPersonTrackingResponseSchema = z.object({
  JobStatus: z
    .intersection(
      VideoJobStatusSchema,
      z.any().meta({ description: 'The current status of the person tracking job.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
    )
    .exactOptional(),
  VideoMetadata: z
    .intersection(
      VideoMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of persons. ',
        }),
    )
    .exactOptional(),
  Persons: z
    .intersection(
      PersonDetectionsSchema,
      z
        .any()
        .meta({
          description:
            "An array of the persons detected in the video and the time(s) their path was tracked throughout the video. An array element will exist for each time a person's path is tracked. ",
        }),
    )
    .exactOptional(),
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Job identifier for the person tracking operation for which you want to obtain results. The job identifer is returned by an initial call to StartPersonTracking.',
        }),
    )
    .exactOptional(),
  Video: VideoSchema.exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            'A job identifier specified in the call to StartCelebrityRecognition and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
    )
    .exactOptional(),
})

export type GetPersonTrackingResponse = z.infer<typeof GetPersonTrackingResponseSchema>

export const PersonTrackingSortBySchema = z.enum(['INDEX', 'TIMESTAMP'])

export type PersonTrackingSortBy = z.infer<typeof PersonTrackingSortBySchema>

export const GetPersonTrackingRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier for a job that tracks persons in a video. You get the <code>JobId</code> from a call to <code>StartPersonTracking</code>. ',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there are more persons to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of persons. ',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      PersonTrackingSortBySchema,
      z
        .any()
        .meta({
          description:
            'Sort to use for elements in the <code>Persons</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time persons are detected. Use <code>INDEX</code> to sort by the tracked persons. If you sort by <code>INDEX</code>, the array elements for each person are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
        }),
    )
    .exactOptional(),
})

export type GetPersonTrackingRequest = z.infer<typeof GetPersonTrackingRequestSchema>

export const VideoMetadataListSchema = z.array(VideoMetadataSchema)

export type VideoMetadataList = z.infer<typeof VideoMetadataListSchema>

export const AudioMetadataSchema = z
  .object({
    Codec: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The audio codec used to encode or decode the audio stream. ' }),
      )
      .exactOptional(),
    DurationMillis: z
      .intersection(
        ULongSchema,
        z.any().meta({ description: 'The duration of the audio stream in milliseconds.' }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        ULongSchema,
        z.any().meta({ description: 'The sample rate for the audio stream.' }),
      )
      .exactOptional(),
    NumberOfChannels: z
      .intersection(
        ULongSchema,
        z.any().meta({ description: 'The number of audio channels in the segment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata information about an audio stream. An array of <code>AudioMetadata</code> objects for the audio streams found in a stored video is returned by <a>GetSegmentDetection</a>. ',
  })

export type AudioMetadata = z.infer<typeof AudioMetadataSchema>

export const AudioMetadataListSchema = z.array(AudioMetadataSchema)

export type AudioMetadataList = z.infer<typeof AudioMetadataListSchema>

export const SegmentTypeSchema = z.enum(['TECHNICAL_CUE', 'SHOT'])

export type SegmentType = z.infer<typeof SegmentTypeSchema>

export const TimecodeSchema = z.string()

export type Timecode = z.infer<typeof TimecodeSchema>

export const TechnicalCueTypeSchema = z.enum([
  'ColorBars',
  'EndCredits',
  'BlackFrames',
  'OpeningCredits',
  'StudioLogo',
  'Slate',
  'Content',
])

export type TechnicalCueType = z.infer<typeof TechnicalCueTypeSchema>

export const SegmentConfidenceSchema = z.float32().min(50).max(100)

export type SegmentConfidence = z.infer<typeof SegmentConfidenceSchema>

export const TechnicalCueSegmentSchema = z
  .object({
    Type: z
      .intersection(
        TechnicalCueTypeSchema,
        z.any().meta({ description: 'The type of the technical cue.' }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        SegmentConfidenceSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that Amazon Rekognition Video has in the accuracy of the detected segment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a technical cue segment. For more information, see <a>SegmentDetection</a>.',
  })

export type TechnicalCueSegment = z.infer<typeof TechnicalCueSegmentSchema>

export const ShotSegmentSchema = z
  .object({
    Index: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description: 'An Identifier for a shot detection segment detected in a video. ',
          }),
      )
      .exactOptional(),
    Confidence: z
      .intersection(
        SegmentConfidenceSchema,
        z
          .any()
          .meta({
            description:
              'The confidence that Amazon Rekognition Video has in the accuracy of the detected segment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a shot detection segment detected in a video. For more information, see <a>SegmentDetection</a>.',
  })

export type ShotSegment = z.infer<typeof ShotSegmentSchema>

export const SegmentDetectionSchema = z
  .object({
    Type: z
      .intersection(
        SegmentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the segment. Valid values are <code>TECHNICAL_CUE</code> and <code>SHOT</code>.',
          }),
      )
      .exactOptional(),
    StartTimestampMillis: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The start time of the detected segment in milliseconds from the start of the video. This value is rounded down. For example, if the actual timestamp is 100.6667 milliseconds, Amazon Rekognition Video returns a value of 100 millis.',
          }),
      )
      .exactOptional(),
    EndTimestampMillis: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The end time of the detected segment, in milliseconds, from the start of the video. This value is rounded down.',
          }),
      )
      .exactOptional(),
    DurationMillis: z
      .intersection(
        ULongSchema,
        z.any().meta({ description: 'The duration of the detected segment in milliseconds. ' }),
      )
      .exactOptional(),
    StartTimecodeSMPTE: z
      .intersection(
        TimecodeSchema,
        z
          .any()
          .meta({
            description:
              'The frame-accurate SMPTE timecode, from the start of a video, for the start of a detected segment. <code>StartTimecode</code> is in <i>HH:MM:SS:fr</i> format (and <i>;fr</i> for drop frame-rates). ',
          }),
      )
      .exactOptional(),
    EndTimecodeSMPTE: z
      .intersection(
        TimecodeSchema,
        z
          .any()
          .meta({
            description:
              'The frame-accurate SMPTE timecode, from the start of a video, for the end of a detected segment. <code>EndTimecode</code> is in <i>HH:MM:SS:fr</i> format (and <i>;fr</i> for drop frame-rates).',
          }),
      )
      .exactOptional(),
    DurationSMPTE: z
      .intersection(
        TimecodeSchema,
        z
          .any()
          .meta({
            description: 'The duration of the timecode for the detected segment in SMPTE format.',
          }),
      )
      .exactOptional(),
    TechnicalCueSegment: z
      .intersection(
        TechnicalCueSegmentSchema,
        z
          .any()
          .meta({
            description:
              'If the segment is a technical cue, contains information about the technical cue.',
          }),
      )
      .exactOptional(),
    ShotSegment: z
      .intersection(
        ShotSegmentSchema,
        z
          .any()
          .meta({
            description:
              'If the segment is a shot detection, contains information about the shot detection.',
          }),
      )
      .exactOptional(),
    StartFrameNumber: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description:
              ' The frame number of the start of a video segment, using a frame index that starts with 0. ',
          }),
      )
      .exactOptional(),
    EndFrameNumber: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description:
              ' The frame number at the end of a video segment, using a frame index that starts with 0. ',
          }),
      )
      .exactOptional(),
    DurationFrames: z
      .intersection(
        ULongSchema,
        z.any().meta({ description: ' The duration of a video segment, expressed in frames. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A technical cue or shot detection segment detected in a video. An array of <code>SegmentDetection</code> objects containing all segments detected in a stored video is returned by <a>GetSegmentDetection</a>. ',
  })

export type SegmentDetection = z.infer<typeof SegmentDetectionSchema>

export const SegmentDetectionsSchema = z.array(SegmentDetectionSchema)

export type SegmentDetections = z.infer<typeof SegmentDetectionsSchema>

export const SegmentTypeInfoSchema = z
  .object({
    Type: z
      .intersection(
        SegmentTypeSchema,
        z.any().meta({ description: 'The type of a segment (technical cue or shot detection).' }),
      )
      .exactOptional(),
    ModelVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the model used to detect segments.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the type of a segment requested in a call to <a>StartSegmentDetection</a>. An array of <code>SegmentTypeInfo</code> objects is returned by the response from <a>GetSegmentDetection</a>.',
  })

export type SegmentTypeInfo = z.infer<typeof SegmentTypeInfoSchema>

export const SegmentTypesInfoSchema = z.array(SegmentTypeInfoSchema)

export type SegmentTypesInfo = z.infer<typeof SegmentTypesInfoSchema>

export const GetSegmentDetectionResponseSchema = z.object({
  JobStatus: z
    .intersection(
      VideoJobStatusSchema,
      z.any().meta({ description: 'Current status of the segment detection job.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
    )
    .exactOptional(),
  VideoMetadata: z
    .intersection(
      VideoMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'Currently, Amazon Rekognition Video returns a single object in the <code>VideoMetadata</code> array. The object contains information about the video stream in the input file that Amazon Rekognition Video chose to analyze. The <code>VideoMetadata</code> object includes the video codec, video format and other information. Video metadata is returned in each page of information returned by <code>GetSegmentDetection</code>.',
        }),
    )
    .exactOptional(),
  AudioMetadata: z
    .intersection(
      AudioMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects. There can be multiple audio streams. Each <code>AudioMetadata</code> object contains metadata for a single audio stream. Audio information in an <code>AudioMetadata</code> objects includes the audio codec, the number of audio channels, the duration of the audio stream, and the sample rate. Audio metadata is returned in each page of information returned by <code>GetSegmentDetection</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of text.',
        }),
    )
    .exactOptional(),
  Segments: z
    .intersection(
      SegmentDetectionsSchema,
      z
        .any()
        .meta({
          description:
            'An array of segments detected in a video. The array is sorted by the segment types (TECHNICAL_CUE or SHOT) specified in the <code>SegmentTypes</code> input parameter of <code>StartSegmentDetection</code>. Within each segment type the array is sorted by timestamp values.',
        }),
    )
    .exactOptional(),
  SelectedSegmentTypes: z
    .intersection(
      SegmentTypesInfoSchema,
      z
        .any()
        .meta({
          description:
            'An array containing the segment types requested in the call to <code>StartSegmentDetection</code>. ',
        }),
    )
    .exactOptional(),
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Job identifier for the segment detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartSegmentDetection.',
        }),
    )
    .exactOptional(),
  Video: VideoSchema.exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            'A job identifier specified in the call to StartSegmentDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
    )
    .exactOptional(),
})

export type GetSegmentDetectionResponse = z.infer<typeof GetSegmentDetectionResponseSchema>

export const GetSegmentDetectionRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartSegmentDetection</code>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of text.',
        }),
    )
    .exactOptional(),
})

export type GetSegmentDetectionRequest = z.infer<typeof GetSegmentDetectionRequestSchema>

export const TextDetectionResultSchema = z
  .object({
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds from the start of the video, that the text was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the text first appears.',
          }),
      )
      .exactOptional(),
    TextDetection: z
      .intersection(
        TextDetectionSchema,
        z.any().meta({ description: 'Details about text detected in a video.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about text detected in a video. Incudes the detected text, the time in milliseconds from the start of the video that the text was detected, and where it was detected on the screen.',
  })

export type TextDetectionResult = z.infer<typeof TextDetectionResultSchema>

export const TextDetectionResultsSchema = z.array(TextDetectionResultSchema)

export type TextDetectionResults = z.infer<typeof TextDetectionResultsSchema>

export const GetTextDetectionResponseSchema = z.object({
  JobStatus: z
    .intersection(
      VideoJobStatusSchema,
      z.any().meta({ description: 'Current status of the text detection job.' }),
    )
    .exactOptional(),
  StatusMessage: z
    .intersection(
      StatusMessageSchema,
      z
        .any()
        .meta({
          description:
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
        }),
    )
    .exactOptional(),
  VideoMetadata: VideoMetadataSchema.exactOptional(),
  TextDetections: z
    .intersection(
      TextDetectionResultsSchema,
      z
        .any()
        .meta({
          description:
            'An array of text detected in the video. Each element contains the detected text, the time in milliseconds from the start of the video that the text was detected, and where it was detected on the screen.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of text.',
        }),
    )
    .exactOptional(),
  TextModelVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Version number of the text detection model that was used to detect text.',
        }),
    )
    .exactOptional(),
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Job identifier for the text detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartTextDetection.',
        }),
    )
    .exactOptional(),
  Video: VideoSchema.exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            'A job identifier specified in the call to StartTextDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
        }),
    )
    .exactOptional(),
})

export type GetTextDetectionResponse = z.infer<typeof GetTextDetectionResponseSchema>

export const GetTextDetectionRequestSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z
      .any()
      .meta({
        description:
          'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartTextDetection</code>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of text.',
        }),
    )
    .exactOptional(),
})

export type GetTextDetectionRequest = z.infer<typeof GetTextDetectionRequestSchema>

export const FaceRecordSchema = z
  .object({
    Face: z
      .intersection(
        FaceSchema,
        z
          .any()
          .meta({
            description:
              'Describes the face properties such as the bounding box, face ID, image ID of the input image, and external image ID that you assigned. ',
          }),
      )
      .exactOptional(),
    FaceDetail: z
      .intersection(
        FaceDetailSchema,
        z
          .any()
          .meta({
            description: 'Structure containing attributes of the face that the algorithm detected.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Object containing both the face metadata (stored in the backend database), and facial attributes that are detected but aren't stored in the database.",
  })

export type FaceRecord = z.infer<typeof FaceRecordSchema>

export const FaceRecordListSchema = z.array(FaceRecordSchema)

export type FaceRecordList = z.infer<typeof FaceRecordListSchema>

export const ReasonSchema = z.enum([
  'EXCEEDS_MAX_FACES',
  'EXTREME_POSE',
  'LOW_BRIGHTNESS',
  'LOW_SHARPNESS',
  'LOW_CONFIDENCE',
  'SMALL_BOUNDING_BOX',
  'LOW_FACE_QUALITY',
])

export type Reason = z.infer<typeof ReasonSchema>

export const ReasonsSchema = z.array(ReasonSchema)

export type Reasons = z.infer<typeof ReasonsSchema>

export const UnindexedFaceSchema = z
  .object({
    Reasons: z
      .intersection(
        ReasonsSchema,
        z
          .any()
          .meta({
            description:
              "<p>An array of reasons that specify why a face wasn't indexed. </p> <ul> <li> <p>EXTREME_POSE - The face is at a pose that can't be detected. For example, the head is turned too far away from the camera.</p> </li> <li> <p>EXCEEDS_MAX_FACES - The number of faces detected is already higher than that specified by the <code>MaxFaces</code> input parameter for <code>IndexFaces</code>.</p> </li> <li> <p>LOW_BRIGHTNESS - The image is too dark.</p> </li> <li> <p>LOW_SHARPNESS - The image is too blurry.</p> </li> <li> <p>LOW_CONFIDENCE - The face was detected with a low confidence.</p> </li> <li> <p>SMALL_BOUNDING_BOX - The bounding box around the face is too small.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    FaceDetail: z
      .intersection(
        FaceDetailSchema,
        z
          .any()
          .meta({
            description:
              "The structure that contains attributes of a face that <code>IndexFaces</code>detected, but didn't index. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A face that <a>IndexFaces</a> detected, but didn't index. Use the <code>Reasons</code> response attribute to determine why a face wasn't indexed.",
  })

export type UnindexedFace = z.infer<typeof UnindexedFaceSchema>

export const UnindexedFacesSchema = z.array(UnindexedFaceSchema)

export type UnindexedFaces = z.infer<typeof UnindexedFacesSchema>

export const IndexFacesResponseSchema = z
  .object({
    FaceRecords: z
      .intersection(
        FaceRecordListSchema,
        z
          .any()
          .meta({
            description:
              'An array of faces detected and added to the collection. For more information, see Searching Faces in a Collection in the Amazon Rekognition Developer Guide. ',
          }),
      )
      .exactOptional(),
    OrientationCorrection: z
      .intersection(
        OrientationCorrectionSchema,
        z
          .any()
          .meta({
            description:
              "<p>If your collection is associated with a face detection model that's later than version 3.0, the value of <code>OrientationCorrection</code> is always null and no orientation information is returned.</p> <p>If your collection is associated with a face detection model that's version 3.0 or earlier, the following applies:</p> <ul> <li> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction - the bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata. The value of <code>OrientationCorrection</code> is null.</p> </li> <li> <p>If the image doesn't contain orientation information in its Exif metadata, Amazon Rekognition returns an estimated orientation (ROTATE_0, ROTATE_90, ROTATE_180, ROTATE_270). Amazon Rekognition doesn’t perform image correction for images. The bounding box coordinates aren't translated and represent the object locations before the image is rotated.</p> </li> </ul> <p>Bounding box information is returned in the <code>FaceRecords</code> array. You can get the version of the face detection model by calling <a>DescribeCollection</a>. </p>",
          }),
      )
      .exactOptional(),
    FaceModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The version number of the face detection model that's associated with the input collection (<code>CollectionId</code>).",
          }),
      )
      .exactOptional(),
    UnindexedFaces: z
      .intersection(
        UnindexedFacesSchema,
        z
          .any()
          .meta({
            description:
              "An array of faces that were detected in the image but weren't indexed. They weren't indexed because the quality filter identified them as low quality, or the <code>MaxFaces</code> request parameter filtered them out. To use the quality filter, you specify the <code>QualityFilter</code> request parameter.",
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type IndexFacesResponse = z.infer<typeof IndexFacesResponseSchema>

export const MaxFacesToIndexSchema = z.int().min(1)

export type MaxFacesToIndex = z.infer<typeof MaxFacesToIndexSchema>

export const IndexFacesRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of an existing collection to which you want to add the faces that are detected in the input images.',
      }),
  ),
  Image: z.intersection(
    ImageSchema,
    z
      .any()
      .meta({
        description:
          "<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes isn't supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>",
      }),
  ),
  ExternalImageId: z
    .intersection(
      ExternalImageIdSchema,
      z
        .any()
        .meta({ description: 'The ID you want to assign to all the faces detected in the image.' }),
    )
    .exactOptional(),
  DetectionAttributes: z
    .intersection(
      AttributesSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of facial attributes you want to be returned. A <code>DEFAULT</code> subset of facial attributes - <code>BoundingBox</code>, <code>Confidence</code>, <code>Pose</code>, <code>Quality</code>, and <code>Landmarks</code> - will always be returned. You can request for specific facial attributes (in addition to the default list) - by using <code>["DEFAULT", "FACE_OCCLUDED"]</code> or just <code>["FACE_OCCLUDED"]</code>. You can request for all facial attributes by using <code>["ALL"]</code>. Requesting more attributes may increase response time.</p> <p>If you provide both, <code>["ALL", "DEFAULT"]</code>, the service uses a logical AND operator to determine which attributes to return (in this case, all attributes). </p>',
        }),
    )
    .exactOptional(),
  MaxFaces: z
    .intersection(
      MaxFacesToIndexSchema,
      z
        .any()
        .meta({
          description:
            "<p>The maximum number of faces to index. The value of <code>MaxFaces</code> must be greater than or equal to 1. <code>IndexFaces</code> returns no more than 100 detected faces in an image, even if you specify a larger value for <code>MaxFaces</code>.</p> <p>If <code>IndexFaces</code> detects more faces than the value of <code>MaxFaces</code>, the faces with the lowest quality are filtered out first. If there are still more faces than the value of <code>MaxFaces</code>, the faces with the smallest bounding boxes are filtered out (up to the number that's needed to satisfy the value of <code>MaxFaces</code>). Information about the unindexed faces is available in the <code>UnindexedFaces</code> array. </p> <p>The faces that are returned by <code>IndexFaces</code> are sorted by the largest face bounding box size to the smallest size, in descending order.</p> <p> <code>MaxFaces</code> can be used with a collection associated with any version of the face model.</p>",
        }),
    )
    .exactOptional(),
  QualityFilter: z
    .intersection(
      QualityFilterSchema,
      z
        .any()
        .meta({
          description:
            "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't indexed. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The default value is <code>AUTO</code>. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
        }),
    )
    .exactOptional(),
})

export type IndexFacesRequest = z.infer<typeof IndexFacesRequestSchema>

export const CollectionIdListSchema = z.array(CollectionIdSchema)

export type CollectionIdList = z.infer<typeof CollectionIdListSchema>

export const FaceModelVersionListSchema = z.array(StringSchema)

export type FaceModelVersionList = z.infer<typeof FaceModelVersionListSchema>

export const ListCollectionsResponseSchema = z
  .object({
    CollectionIds: z
      .intersection(
        CollectionIdListSchema,
        z.any().meta({ description: 'An array of collection IDs.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the result is truncated, the response provides a <code>NextToken</code> that you can use in the subsequent request to fetch the next set of collection IDs.',
          }),
      )
      .exactOptional(),
    FaceModelVersions: z
      .intersection(
        FaceModelVersionListSchema,
        z
          .any()
          .meta({
            description:
              'Version numbers of the face detection models associated with the collections in the array <code>CollectionIds</code>. For example, the value of <code>FaceModelVersions[2]</code> is the version number for the face detection model used by the collection in <code>CollectionId[2]</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ CollectionIds: ['myphotos'] }] })

export type ListCollectionsResponse = z.infer<typeof ListCollectionsResponseSchema>

export const PageSizeSchema = z.int().min(0).max(4096)

export type PageSize = z.infer<typeof PageSizeSchema>

export const ListCollectionsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'Pagination token from the previous response.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'Maximum number of collection IDs to return. ' }),
    )
    .exactOptional(),
})

export type ListCollectionsRequest = z.infer<typeof ListCollectionsRequestSchema>

export const DatasetEntrySchema = z
  .string()
  .regex(/^\{.*\}$/)
  .min(1)
  .max(100000)

export type DatasetEntry = z.infer<typeof DatasetEntrySchema>

export const DatasetEntriesSchema = z.array(DatasetEntrySchema)

export type DatasetEntries = z.infer<typeof DatasetEntriesSchema>

export const ListDatasetEntriesResponseSchema = z
  .object({
    DatasetEntries: z
      .intersection(
        DatasetEntriesSchema,
        z.any().meta({ description: ' A list of entries (images) in the dataset. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        ExtendedPaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        DatasetEntries: [
          '{"source-ref":"s3://custom-labels-console-us-east-1-1111111111/assets/flowers_1_train_dataset/camellia4.jpg","camellia":1,"camellia-metadata":{"confidence":1,"job-name":"labeling-job/camellia","class-name":"camellia","human-annotated":"yes","creation-date":"2021-07-11T03:32:13.456Z","type":"groundtruth/image-classification"},"with_leaves":1,"with_leaves-metadata":{"confidence":1,"job-name":"labeling-job/with_leaves","class-name":"with_leaves","human-annotated":"yes","creation-date":"2021-07-11T03:32:13.456Z","type":"groundtruth/image-classification"},"cl-metadata":{"is_labeled":true}}',
        ],
        NextToken: '',
      },
    ],
  })

export type ListDatasetEntriesResponse = z.infer<typeof ListDatasetEntriesResponseSchema>

export const DatasetLabelSchema = z.string().regex(/.{1,}/).min(1).max(255)

export type DatasetLabel = z.infer<typeof DatasetLabelSchema>

export const DatasetLabelsSchema = z.array(DatasetLabelSchema).min(1).max(10)

export type DatasetLabels = z.infer<typeof DatasetLabelsSchema>

export const IsLabeledSchema = z.boolean()

export type IsLabeled = z.infer<typeof IsLabeledSchema>

export const QueryStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(2048)

export type QueryString = z.infer<typeof QueryStringSchema>

export const HasErrorsSchema = z.boolean()

export type HasErrors = z.infer<typeof HasErrorsSchema>

export const ListDatasetEntriesPageSizeSchema = z.int().min(1).max(100)

export type ListDatasetEntriesPageSize = z.infer<typeof ListDatasetEntriesPageSizeSchema>

export const ListDatasetEntriesRequestSchema = z.object({
  DatasetArn: z.intersection(
    DatasetArnSchema,
    z
      .any()
      .meta({
        description: ' The Amazon Resource Name (ARN) for the dataset that you want to use. ',
      }),
  ),
  ContainsLabels: z
    .intersection(
      DatasetLabelsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a label filter for the response. The response includes an entry only if one or more of the labels in <code>ContainsLabels</code> exist in the entry. ',
        }),
    )
    .exactOptional(),
  Labeled: z
    .intersection(
      IsLabeledSchema,
      z
        .any()
        .meta({
          description:
            " Specify <code>true</code> to get only the JSON Lines where the image is labeled. Specify <code>false</code> to get only the JSON Lines where the image isn't labeled. If you don't specify <code>Labeled</code>, <code>ListDatasetEntries</code> returns JSON Lines for labeled and unlabeled images. ",
        }),
    )
    .exactOptional(),
  SourceRefContains: z
    .intersection(
      QueryStringSchema,
      z
        .any()
        .meta({
          description:
            'If specified, <code>ListDatasetEntries</code> only returns JSON Lines where the value of <code>SourceRefContains</code> is part of the <code>source-ref</code> field. The <code>source-ref</code> field contains the Amazon S3 location of the image. You can use <code>SouceRefContains</code> for tasks such as getting the JSON Line for a single image, or gettting JSON Lines for all images within a specific folder.',
        }),
    )
    .exactOptional(),
  HasErrors: z
    .intersection(
      HasErrorsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies an error filter for the response. Specify <code>True</code> to only include entries that have errors. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      ExtendedPaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListDatasetEntriesPageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
        }),
    )
    .exactOptional(),
})

export type ListDatasetEntriesRequest = z.infer<typeof ListDatasetEntriesRequestSchema>

export const DatasetLabelStatsSchema = z
  .object({
    EntryCount: z
      .intersection(
        UIntegerSchema,
        z.any().meta({ description: ' The total number of images that use the label. ' }),
      )
      .exactOptional(),
    BoundingBoxCount: z
      .intersection(
        UIntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The total number of images that have the label assigned to a bounding box. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Statistics about a label used in a dataset. For more information, see <a>DatasetLabelDescription</a>. ',
  })

export type DatasetLabelStats = z.infer<typeof DatasetLabelStatsSchema>

export const DatasetLabelDescriptionSchema = z
  .object({
    LabelName: z
      .intersection(DatasetLabelSchema, z.any().meta({ description: ' The name of the label. ' }))
      .exactOptional(),
    LabelStats: z
      .intersection(
        DatasetLabelStatsSchema,
        z.any().meta({ description: ' Statistics about the label. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Describes a dataset label. For more information, see <a>ListDatasetLabels</a>. ',
  })

export type DatasetLabelDescription = z.infer<typeof DatasetLabelDescriptionSchema>

export const DatasetLabelDescriptionsSchema = z.array(DatasetLabelDescriptionSchema)

export type DatasetLabelDescriptions = z.infer<typeof DatasetLabelDescriptionsSchema>

export const ListDatasetLabelsResponseSchema = z
  .object({
    DatasetLabelDescriptions: z
      .intersection(
        DatasetLabelDescriptionsSchema,
        z.any().meta({ description: ' A list of the labels in the dataset. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        ExtendedPaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        DatasetLabelDescriptions: [
          { LabelName: 'camellia', LabelStats: { EntryCount: 1 } },
          { LabelName: 'with_leaves', LabelStats: { EntryCount: 2 } },
          { LabelName: 'mediterranean_spurge', LabelStats: { EntryCount: 1 } },
        ],
      },
    ],
  })

export type ListDatasetLabelsResponse = z.infer<typeof ListDatasetLabelsResponseSchema>

export const ListDatasetLabelsPageSizeSchema = z.int().min(1).max(100)

export type ListDatasetLabelsPageSize = z.infer<typeof ListDatasetLabelsPageSizeSchema>

export const ListDatasetLabelsRequestSchema = z.object({
  DatasetArn: z.intersection(
    DatasetArnSchema,
    z
      .any()
      .meta({
        description: ' The Amazon Resource Name (ARN) of the dataset that you want to use. ',
      }),
  ),
  NextToken: z
    .intersection(
      ExtendedPaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListDatasetLabelsPageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
        }),
    )
    .exactOptional(),
})

export type ListDatasetLabelsRequest = z.infer<typeof ListDatasetLabelsRequestSchema>

export const FaceListSchema = z.array(FaceSchema)

export type FaceList = z.infer<typeof FaceListSchema>

export const ListFacesResponseSchema = z
  .object({
    Faces: z
      .intersection(
        FaceListSchema,
        z.any().meta({ description: 'An array of <code>Face</code> objects. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of faces.',
          }),
      )
      .exactOptional(),
    FaceModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListFacesResponse = z.infer<typeof ListFacesResponseSchema>

export const ListFacesRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'ID of the collection from which to list the faces.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Rekognition returns a pagination token in the response. You can use this pagination token to retrieve the next set of faces.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'Maximum number of faces to return.' }),
    )
    .exactOptional(),
  UserId: z
    .intersection(
      UserIdSchema,
      z
        .any()
        .meta({
          description:
            'An array of user IDs to filter results with when listing faces in a collection.',
        }),
    )
    .exactOptional(),
  FaceIds: z
    .intersection(
      FaceIdListSchema,
      z
        .any()
        .meta({
          description:
            'An array of face IDs to filter results with when listing faces in a collection.',
        }),
    )
    .exactOptional(),
})

export type ListFacesRequest = z.infer<typeof ListFacesRequestSchema>

export const ProjectPolicyDocumentSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(2000)

export type ProjectPolicyDocument = z.infer<typeof ProjectPolicyDocumentSchema>

export const ProjectPolicySchema = z
  .object({
    ProjectArn: z
      .intersection(
        ProjectArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the project to which the project policy is attached.',
          }),
      )
      .exactOptional(),
    PolicyName: z
      .intersection(
        ProjectPolicyNameSchema,
        z.any().meta({ description: 'The name of the project policy.' }),
      )
      .exactOptional(),
    PolicyRevisionId: z
      .intersection(
        ProjectPolicyRevisionIdSchema,
        z.any().meta({ description: 'The revision ID of the project policy.' }),
      )
      .exactOptional(),
    PolicyDocument: z
      .intersection(
        ProjectPolicyDocumentSchema,
        z.any().meta({ description: 'The JSON document for the project policy.' }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The Unix datetime for the creation of the project policy.' }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The Unix datetime for when the project policy was last updated. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a project policy in the response from <a>ListProjectPolicies</a>. </p> <p> </p>',
  })

export type ProjectPolicy = z.infer<typeof ProjectPolicySchema>

export const ProjectPoliciesSchema = z.array(ProjectPolicySchema)

export type ProjectPolicies = z.infer<typeof ProjectPoliciesSchema>

export const ListProjectPoliciesResponseSchema = z
  .object({
    ProjectPolicies: z
      .intersection(
        ProjectPoliciesSchema,
        z.any().meta({ description: 'A list of project policies attached to the project.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        ExtendedPaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of project policies.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type ListProjectPoliciesResponse = z.infer<typeof ListProjectPoliciesResponseSchema>

export const ListProjectPoliciesPageSizeSchema = z.int().min(1).max(5)

export type ListProjectPoliciesPageSize = z.infer<typeof ListProjectPoliciesPageSizeSchema>

export const ListProjectPoliciesRequestSchema = z.object({
  ProjectArn: z.intersection(
    ProjectArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the project for which you want to list the project policies.',
      }),
  ),
  NextToken: z
    .intersection(
      ExtendedPaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ListProjectPoliciesPageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return per paginated call. The largest value you can specify is 5. If you specify a value greater than 5, a ValidationException error occurs. The default value is 5. ',
        }),
    )
    .exactOptional(),
})

export type ListProjectPoliciesRequest = z.infer<typeof ListProjectPoliciesRequestSchema>

export const StreamProcessorSchema = z
  .object({
    Name: z
      .intersection(
        StreamProcessorNameSchema,
        z.any().meta({ description: 'Name of the Amazon Rekognition stream processor. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StreamProcessorStatusSchema,
        z.any().meta({ description: 'Current status of the Amazon Rekognition stream processor.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that recognizes faces or labels in a streaming video. An Amazon Rekognition stream processor is created by a call to <a>CreateStreamProcessor</a>. The request parameters for <code>CreateStreamProcessor</code> describe the Kinesis video stream source for the streaming video, face recognition parameters, and where to stream the analysis resullts. ',
  })

export type StreamProcessor = z.infer<typeof StreamProcessorSchema>

export const StreamProcessorListSchema = z.array(StreamProcessorSchema)

export type StreamProcessorList = z.infer<typeof StreamProcessorListSchema>

export const ListStreamProcessorsResponseSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of stream processors. ',
        }),
    )
    .exactOptional(),
  StreamProcessors: z
    .intersection(
      StreamProcessorListSchema,
      z.any().meta({ description: 'List of stream processors that you have created.' }),
    )
    .exactOptional(),
})

export type ListStreamProcessorsResponse = z.infer<typeof ListStreamProcessorsResponseSchema>

export const ListStreamProcessorsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the previous response was incomplete (because there are more stream processors to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of stream processors. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of stream processors you want Amazon Rekognition Video to return in the response. The default is 1000. ',
        }),
    )
    .exactOptional(),
})

export type ListStreamProcessorsRequest = z.infer<typeof ListStreamProcessorsRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: ' A list of key-value tags assigned to the resource. ' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = z.string().min(20).max(2048)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          ' Amazon Resource Name (ARN) of the model, collection, or stream processor that contains the tags that you want a list of. ',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const UserSchema = z
  .object({
    UserId: z
      .intersection(
        UserIdSchema,
        z.any().meta({ description: ' A provided ID for the User. Unique within the collection.' }),
      )
      .exactOptional(),
    UserStatus: z
      .intersection(
        UserStatusSchema,
        z
          .any()
          .meta({
            description:
              ' Communicates if the UserID has been updated with latest set of faces to be associated with the UserID. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata of the user stored in a collection.' })

export type User = z.infer<typeof UserSchema>

export const UserListSchema = z.array(UserSchema).max(500)

export type UserList = z.infer<typeof UserListSchema>

export const ListUsersResponseSchema = z
  .object({
    Users: z
      .intersection(
        UserListSchema,
        z.any().meta({ description: 'List of UsersID associated with the specified collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'A pagination token to be used with the subsequent request if the response is truncated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        NextToken: 'MGYZLAHX1T5a....',
        Users: [
          { UserId: 'demoUser4', UserStatus: 'CREATED' },
          { UserId: 'demoUser2', UserStatus: 'CREATED' },
        ],
      },
    ],
  })

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const MaxUserResultsSchema = z.int().min(1).max(500)

export type MaxUserResults = z.infer<typeof MaxUserResultsSchema>

export const ListUsersRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'The ID of an existing collection.' }),
  ),
  MaxResults: z
    .intersection(
      MaxUserResultsSchema,
      z.any().meta({ description: 'Maximum number of UsersID to return. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'Pagingation token to receive the next set of UsersID.' }),
    )
    .exactOptional(),
})

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>

export const PutProjectPolicyResponseSchema = z
  .object({
    PolicyRevisionId: z
      .intersection(
        ProjectPolicyRevisionIdSchema,
        z.any().meta({ description: 'The ID of the project policy.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ PolicyRevisionId: '0123456789abcdef' }] })

export type PutProjectPolicyResponse = z.infer<typeof PutProjectPolicyResponseSchema>

export const PutProjectPolicyRequestSchema = z.object({
  ProjectArn: z.intersection(
    ProjectArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the project that the project policy is attached to.',
      }),
  ),
  PolicyName: z.intersection(
    ProjectPolicyNameSchema,
    z.any().meta({ description: 'A name for the policy.' }),
  ),
  PolicyRevisionId: z
    .intersection(
      ProjectPolicyRevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The revision ID for the Project Policy. Each time you modify a policy, Amazon Rekognition Custom Labels generates and assigns a new <code>PolicyRevisionId</code> and then deletes the previous version of the policy.',
        }),
    )
    .exactOptional(),
  PolicyDocument: z.intersection(
    ProjectPolicyDocumentSchema,
    z
      .any()
      .meta({
        description:
          'A resource policy to add to the model. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html">IAM JSON policy reference</a>. ',
      }),
  ),
})

export type PutProjectPolicyRequest = z.infer<typeof PutProjectPolicyRequestSchema>

export const MalformedPolicyDocumentExceptionSchema = z.any()

export type MalformedPolicyDocumentException = z.infer<
  typeof MalformedPolicyDocumentExceptionSchema
>

export const CelebritySchema = z
  .object({
    Urls: z
      .intersection(
        UrlsSchema,
        z
          .any()
          .meta({
            description:
              'An array of URLs pointing to additional information about the celebrity. If there is no additional information about the celebrity, this list is empty.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the celebrity.' }))
      .exactOptional(),
    Id: z
      .intersection(
        RekognitionUniqueIdSchema,
        z.any().meta({ description: 'A unique identifier for the celebrity. ' }),
      )
      .exactOptional(),
    Face: z
      .intersection(
        ComparedFaceSchema,
        z
          .any()
          .meta({
            description:
              "Provides information about the celebrity's face, such as its location on the image.",
          }),
      )
      .exactOptional(),
    MatchConfidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The confidence, in percentage, that Amazon Rekognition has that the recognized face is the celebrity.',
          }),
      )
      .exactOptional(),
    KnownGender: KnownGenderSchema.exactOptional(),
  })
  .meta({
    description:
      'Provides information about a celebrity recognized by the <a>RecognizeCelebrities</a> operation.',
  })

export type Celebrity = z.infer<typeof CelebritySchema>

export const CelebrityListSchema = z.array(CelebritySchema)

export type CelebrityList = z.infer<typeof CelebrityListSchema>

export const ComparedFaceListSchema = z.array(ComparedFaceSchema)

export type ComparedFaceList = z.infer<typeof ComparedFaceListSchema>

export const RecognizeCelebritiesResponseSchema = z.object({
  CelebrityFaces: z
    .intersection(
      CelebrityListSchema,
      z
        .any()
        .meta({
          description:
            'Details about each celebrity found in the image. Amazon Rekognition can detect a maximum of 64 celebrities in an image. Each celebrity object includes the following attributes: <code>Face</code>, <code>Confidence</code>, <code>Emotions</code>, <code>Landmarks</code>, <code>Pose</code>, <code>Quality</code>, <code>Smile</code>, <code>Id</code>, <code>KnownGender</code>, <code>MatchConfidence</code>, <code>Name</code>, <code>Urls</code>.',
        }),
    )
    .exactOptional(),
  UnrecognizedFaces: z
    .intersection(
      ComparedFaceListSchema,
      z.any().meta({ description: 'Details about each unrecognized face in the image.' }),
    )
    .exactOptional(),
  OrientationCorrection: z
    .intersection(
      OrientationCorrectionSchema,
      z
        .any()
        .meta({
          description:
            "<note> <p>Support for estimating image orientation using the the OrientationCorrection field has ceased as of August 2021. Any returned values for this field included in an API response will always be NULL.</p> </note> <p>The orientation of the input image (counterclockwise direction). If your application displays the image, you can use this value to correct the orientation. The bounding box coordinates returned in <code>CelebrityFaces</code> and <code>UnrecognizedFaces</code> represent face locations before the image orientation is corrected. </p> <note> <p>If the input image is in .jpeg format, it might contain exchangeable image (Exif) metadata that includes the image's orientation. If so, and the Exif metadata for the input image populates the orientation field, the value of <code>OrientationCorrection</code> is null. The <code>CelebrityFaces</code> and <code>UnrecognizedFaces</code> bounding box coordinates represent face locations after Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata. </p> </note>",
        }),
    )
    .exactOptional(),
})

export type RecognizeCelebritiesResponse = z.infer<typeof RecognizeCelebritiesResponseSchema>

export const RecognizeCelebritiesRequestSchema = z.object({
  Image: z.intersection(
    ImageSchema,
    z
      .any()
      .meta({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
  ),
})

export type RecognizeCelebritiesRequest = z.infer<typeof RecognizeCelebritiesRequestSchema>

export const SearchFacesResponseSchema = z
  .object({
    SearchedFaceId: z
      .intersection(
        FaceIdSchema,
        z
          .any()
          .meta({ description: 'ID of the face that was searched for matches in a collection.' }),
      )
      .exactOptional(),
    FaceMatches: z
      .intersection(
        FaceMatchListSchema,
        z
          .any()
          .meta({
            description:
              'An array of faces that matched the input face, along with the confidence in the match.',
          }),
      )
      .exactOptional(),
    FaceModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type SearchFacesResponse = z.infer<typeof SearchFacesResponseSchema>

export const MaxFacesSchema = z.int().min(1).max(4096)

export type MaxFaces = z.infer<typeof MaxFacesSchema>

export const SearchFacesRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'ID of the collection the face belongs to.' }),
  ),
  FaceId: z.intersection(
    FaceIdSchema,
    z.any().meta({ description: 'ID of a face to find matches for in the collection.' }),
  ),
  MaxFaces: z
    .intersection(
      MaxFacesSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of faces to return. The operation returns the maximum number of faces with the highest confidence in the match.',
        }),
    )
    .exactOptional(),
  FaceMatchThreshold: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            "Optional value specifying the minimum confidence in the face match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%. ",
        }),
    )
    .exactOptional(),
})

export type SearchFacesRequest = z.infer<typeof SearchFacesRequestSchema>

export const SearchFacesByImageResponseSchema = z
  .object({
    SearchedFaceBoundingBox: z
      .intersection(
        BoundingBoxSchema,
        z
          .any()
          .meta({
            description:
              'The bounding box around the face in the input image that Amazon Rekognition used for the search.',
          }),
      )
      .exactOptional(),
    SearchedFaceConfidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that the <code>searchedFaceBoundingBox</code>, contains a face.',
          }),
      )
      .exactOptional(),
    FaceMatches: z
      .intersection(
        FaceMatchListSchema,
        z
          .any()
          .meta({
            description:
              'An array of faces that match the input face, along with the confidence in the match.',
          }),
      )
      .exactOptional(),
    FaceModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type SearchFacesByImageResponse = z.infer<typeof SearchFacesByImageResponseSchema>

export const SearchFacesByImageRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'ID of the collection to search.' }),
  ),
  Image: z.intersection(
    ImageSchema,
    z
      .any()
      .meta({
        description:
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
      }),
  ),
  MaxFaces: z
    .intersection(
      MaxFacesSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of faces to return. The operation returns the maximum number of faces with the highest confidence in the match.',
        }),
    )
    .exactOptional(),
  FaceMatchThreshold: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            "(Optional) Specifies the minimum confidence in the face match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%.",
        }),
    )
    .exactOptional(),
  QualityFilter: z
    .intersection(
      QualityFilterSchema,
      z
        .any()
        .meta({
          description:
            "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't searched for in the collection. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. The default value is <code>NONE</code>. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
        }),
    )
    .exactOptional(),
})

export type SearchFacesByImageRequest = z.infer<typeof SearchFacesByImageRequestSchema>

export const MatchedUserSchema = z
  .object({
    UserId: z
      .intersection(
        UserIdSchema,
        z
          .any()
          .meta({ description: 'A provided ID for the UserID. Unique within the collection.' }),
      )
      .exactOptional(),
    UserStatus: z
      .intersection(
        UserStatusSchema,
        z.any().meta({ description: 'The status of the user matched to a provided FaceID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for a UserID matched with a given face.' })

export type MatchedUser = z.infer<typeof MatchedUserSchema>

export const UserMatchSchema = z
  .object({
    Similarity: z
      .intersection(PercentSchema, z.any().meta({ description: ' Describes the UserID metadata.' }))
      .exactOptional(),
    User: z
      .intersection(
        MatchedUserSchema,
        z
          .any()
          .meta({ description: ' Confidence in the match of this UserID with the input face. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides UserID metadata along with the confidence in the match of this UserID with the input face.',
  })

export type UserMatch = z.infer<typeof UserMatchSchema>

export const UserMatchListSchema = z.array(UserMatchSchema).max(500)

export type UserMatchList = z.infer<typeof UserMatchListSchema>

export const SearchedFaceSchema = z
  .object({
    FaceId: z
      .intersection(
        FaceIdSchema,
        z.any().meta({ description: ' Unique identifier assigned to the face.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides face metadata such as FaceId, BoundingBox, Confidence of the input face used for search.',
  })

export type SearchedFace = z.infer<typeof SearchedFaceSchema>

export const SearchedUserSchema = z
  .object({
    UserId: z
      .intersection(
        UserIdSchema,
        z
          .any()
          .meta({ description: ' A provided ID for the UserID. Unique within the collection. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata about a User searched for within a collection.' })

export type SearchedUser = z.infer<typeof SearchedUserSchema>

export const SearchUsersResponseSchema = z
  .object({
    UserMatches: z
      .intersection(
        UserMatchListSchema,
        z
          .any()
          .meta({
            description:
              'An array of UserMatch objects that matched the input face along with the confidence in the match. Array will be empty if there are no matches.',
          }),
      )
      .exactOptional(),
    FaceModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Version number of the face detection model associated with the input CollectionId.',
          }),
      )
      .exactOptional(),
    SearchedFace: z
      .intersection(
        SearchedFaceSchema,
        z
          .any()
          .meta({
            description:
              'Contains the ID of a face that was used to search for matches in a collection.',
          }),
      )
      .exactOptional(),
    SearchedUser: z
      .intersection(
        SearchedUserSchema,
        z
          .any()
          .meta({
            description:
              'Contains the ID of the UserID that was used to search for matches in a collection.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        FaceModelVersion: '6',
        SearchedUser: { UserId: 'DemoUser' },
        UserMatches: [
          { Similarity: 99.88186645507812, User: { UserId: 'demoUser1', UserStatus: 'ACTIVE' } },
        ],
      },
    ],
  })

export type SearchUsersResponse = z.infer<typeof SearchUsersResponseSchema>

export const SearchUsersRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of an existing collection containing the UserID, used with a UserId or FaceId. If a FaceId is provided, UserId isn’t required to be present in the Collection.',
      }),
  ),
  UserId: z
    .intersection(UserIdSchema, z.any().meta({ description: 'ID for the existing User.' }))
    .exactOptional(),
  FaceId: z
    .intersection(FaceIdSchema, z.any().meta({ description: 'ID for the existing face.' }))
    .exactOptional(),
  UserMatchThreshold: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            'Optional value that specifies the minimum confidence in the matched UserID to return. Default value of 80.',
        }),
    )
    .exactOptional(),
  MaxUsers: z
    .intersection(
      MaxUserResultsSchema,
      z.any().meta({ description: 'Maximum number of identities to return.' }),
    )
    .exactOptional(),
})

export type SearchUsersRequest = z.infer<typeof SearchUsersRequestSchema>

export const SearchedFaceDetailsSchema = z
  .object({ FaceDetail: FaceDetailSchema.exactOptional() })
  .meta({ description: 'Contains data regarding the input face used for a search.' })

export type SearchedFaceDetails = z.infer<typeof SearchedFaceDetailsSchema>

export const UnsearchedFaceReasonSchema = z.enum([
  'FACE_NOT_LARGEST',
  'EXCEEDS_MAX_FACES',
  'EXTREME_POSE',
  'LOW_BRIGHTNESS',
  'LOW_SHARPNESS',
  'LOW_CONFIDENCE',
  'SMALL_BOUNDING_BOX',
  'LOW_FACE_QUALITY',
])

export type UnsearchedFaceReason = z.infer<typeof UnsearchedFaceReasonSchema>

export const UnsearchedFaceReasonsSchema = z.array(UnsearchedFaceReasonSchema)

export type UnsearchedFaceReasons = z.infer<typeof UnsearchedFaceReasonsSchema>

export const UnsearchedFaceSchema = z
  .object({
    FaceDetails: FaceDetailSchema.exactOptional(),
    Reasons: z
      .intersection(
        UnsearchedFaceReasonsSchema,
        z.any().meta({ description: " Reasons why a face wasn't used for Search. " }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Face details inferred from the image but not used for search. The response attribute contains reasons for why a face wasn't used for Search. ",
  })

export type UnsearchedFace = z.infer<typeof UnsearchedFaceSchema>

export const UnsearchedFacesListSchema = z.array(UnsearchedFaceSchema)

export type UnsearchedFacesList = z.infer<typeof UnsearchedFacesListSchema>

export const SearchUsersByImageResponseSchema = z
  .object({
    UserMatches: z
      .intersection(
        UserMatchListSchema,
        z
          .any()
          .meta({
            description:
              'An array of UserID objects that matched the input face, along with the confidence in the match. The returned structure will be empty if there are no matches. Returned if the SearchUsersByImageResponse action is successful.',
          }),
      )
      .exactOptional(),
    FaceModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Version number of the face detection model associated with the input collection CollectionId.',
          }),
      )
      .exactOptional(),
    SearchedFace: z
      .intersection(
        SearchedFaceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'A list of FaceDetail objects containing the BoundingBox for the largest face in image, as well as the confidence in the bounding box, that was searched for matches. If no valid face is detected in the image the response will contain no SearchedFace object.',
          }),
      )
      .exactOptional(),
    UnsearchedFaces: z
      .intersection(
        UnsearchedFacesListSchema,
        z
          .any()
          .meta({
            description:
              "List of UnsearchedFace objects. Contains the face details infered from the specified image but not used for search. Contains reasons that describe why a face wasn't used for Search. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type SearchUsersByImageResponse = z.infer<typeof SearchUsersByImageResponseSchema>

export const SearchUsersByImageRequestSchema = z.object({
  CollectionId: z.intersection(
    CollectionIdSchema,
    z.any().meta({ description: 'The ID of an existing collection containing the UserID.' }),
  ),
  Image: ImageSchema,
  UserMatchThreshold: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the minimum confidence in the UserID match to return. Default value is 80.',
        }),
    )
    .exactOptional(),
  MaxUsers: z
    .intersection(
      MaxUserResultsSchema,
      z.any().meta({ description: 'Maximum number of UserIDs to return.' }),
    )
    .exactOptional(),
  QualityFilter: z
    .intersection(
      QualityFilterSchema,
      z
        .any()
        .meta({
          description:
            "A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't searched for in the collection. The default value is NONE.",
        }),
    )
    .exactOptional(),
})

export type SearchUsersByImageRequest = z.infer<typeof SearchUsersByImageRequestSchema>

export const StartCelebrityRecognitionResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the celebrity recognition analysis job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetCelebrityRecognition</code>.',
        }),
    )
    .exactOptional(),
})

export type StartCelebrityRecognitionResponse = z.infer<
  typeof StartCelebrityRecognitionResponseSchema
>

export const NotificationChannelSchema = z
  .object({
    SNSTopicArn: z.intersection(
      SNSTopicArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon SNS topic to which Amazon Rekognition posts the completion status.',
        }),
    ),
    RoleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of an IAM role that gives Amazon Rekognition publishing permissions to the Amazon SNS topic. ',
        }),
    ),
  })
  .meta({
    description:
      'The Amazon Simple Notification Service topic to which Amazon Rekognition publishes the completion status of a video analysis operation. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html">Calling Amazon Rekognition Video operations</a>. Note that the Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/api-video-roles.html#api-video-roles-all-topics">Giving access to multiple Amazon SNS topics</a>.',
  })

export type NotificationChannel = z.infer<typeof NotificationChannelSchema>

export const StartCelebrityRecognitionRequestSchema = z.object({
  Video: z.intersection(
    VideoSchema,
    z
      .any()
      .meta({
        description:
          'The video in which you want to recognize celebrities. The video must be stored in an Amazon S3 bucket.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartCelebrityRecognition</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
    )
    .exactOptional(),
  NotificationChannel: z
    .intersection(
      NotificationChannelSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon SNS topic ARN that you want Amazon Rekognition Video to publish the completion status of the celebrity recognition analysis to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
    )
    .exactOptional(),
})

export type StartCelebrityRecognitionRequest = z.infer<
  typeof StartCelebrityRecognitionRequestSchema
>

export const VideoTooLargeExceptionSchema = z.any()

export type VideoTooLargeException = z.infer<typeof VideoTooLargeExceptionSchema>

export const StartContentModerationResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the content analysis job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetContentModeration</code>.',
        }),
    )
    .exactOptional(),
})

export type StartContentModerationResponse = z.infer<typeof StartContentModerationResponseSchema>

export const StartContentModerationRequestSchema = z.object({
  Video: z.intersection(
    VideoSchema,
    z
      .any()
      .meta({
        description:
          'The video in which you want to detect inappropriate, unwanted, or offensive content. The video must be stored in an Amazon S3 bucket.',
      }),
  ),
  MinConfidence: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the minimum confidence that Amazon Rekognition must have in order to return a moderated content label. Confidence represents how certain Amazon Rekognition is that the moderated content is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition doesn't return any moderated content labels with a confidence level lower than this specified value. If you don't specify <code>MinConfidence</code>, <code>GetContentModeration</code> returns labels with confidence values greater than or equal to 50 percent.",
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartContentModeration</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
    )
    .exactOptional(),
  NotificationChannel: z
    .intersection(
      NotificationChannelSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon SNS topic ARN that you want Amazon Rekognition Video to publish the completion status of the content analysis to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
    )
    .exactOptional(),
})

export type StartContentModerationRequest = z.infer<typeof StartContentModerationRequestSchema>

export const StartFaceDetectionResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the face detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetFaceDetection</code>.',
        }),
    )
    .exactOptional(),
})

export type StartFaceDetectionResponse = z.infer<typeof StartFaceDetectionResponseSchema>

export const FaceAttributesSchema = z.enum(['DEFAULT', 'ALL'])

export type FaceAttributes = z.infer<typeof FaceAttributesSchema>

export const StartFaceDetectionRequestSchema = z.object({
  Video: z.intersection(
    VideoSchema,
    z
      .any()
      .meta({
        description:
          'The video in which you want to detect faces. The video must be stored in an Amazon S3 bucket.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartFaceDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
    )
    .exactOptional(),
  NotificationChannel: z
    .intersection(
      NotificationChannelSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the face detection operation. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
        }),
    )
    .exactOptional(),
  FaceAttributes: z
    .intersection(
      FaceAttributesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The face attributes you want returned.</p> <p> <code>DEFAULT</code> - The following subset of facial attributes are returned: BoundingBox, Confidence, Pose, Quality and Landmarks. </p> <p> <code>ALL</code> - All facial attributes are returned.</p>',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
    )
    .exactOptional(),
})

export type StartFaceDetectionRequest = z.infer<typeof StartFaceDetectionRequestSchema>

export const StartFaceSearchResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the search job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetFaceSearch</code>. ',
        }),
    )
    .exactOptional(),
})

export type StartFaceSearchResponse = z.infer<typeof StartFaceSearchResponseSchema>

export const StartFaceSearchRequestSchema = z.object({
  Video: z.intersection(
    VideoSchema,
    z
      .any()
      .meta({
        description:
          'The video you want to search. The video must be stored in an Amazon S3 bucket. ',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartFaceSearch</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
    )
    .exactOptional(),
  FaceMatchThreshold: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            "The minimum confidence in the person match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%.",
        }),
    )
    .exactOptional(),
  CollectionId: z.intersection(
    CollectionIdSchema,
    z
      .any()
      .meta({
        description: 'ID of the collection that contains the faces you want to search for.',
      }),
  ),
  NotificationChannel: z
    .intersection(
      NotificationChannelSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the search. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
    )
    .exactOptional(),
})

export type StartFaceSearchRequest = z.infer<typeof StartFaceSearchRequestSchema>

export const StartLabelDetectionResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the label detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetLabelDetection</code>. ',
        }),
    )
    .exactOptional(),
})

export type StartLabelDetectionResponse = z.infer<typeof StartLabelDetectionResponseSchema>

export const LabelDetectionFeatureNameSchema = z.literal('GENERAL_LABELS')

export type LabelDetectionFeatureName = z.infer<typeof LabelDetectionFeatureNameSchema>

export const LabelDetectionFeatureListSchema = z
  .array(LabelDetectionFeatureNameSchema)
  .min(0)
  .max(1)

export type LabelDetectionFeatureList = z.infer<typeof LabelDetectionFeatureListSchema>

export const LabelDetectionSettingsSchema = z
  .object({ GeneralLabels: GeneralLabelsSettingsSchema.exactOptional() })
  .meta({
    description:
      'Contains the specified filters that should be applied to a list of returned GENERAL_LABELS.',
  })

export type LabelDetectionSettings = z.infer<typeof LabelDetectionSettingsSchema>

export const StartLabelDetectionRequestSchema = z.object({
  Video: z.intersection(
    VideoSchema,
    z
      .any()
      .meta({
        description:
          'The video in which you want to detect labels. The video must be stored in an Amazon S3 bucket.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartLabelDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
    )
    .exactOptional(),
  MinConfidence: z
    .intersection(
      PercentSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected label. Confidence represents how certain Amazon Rekognition is that a label is correctly identified.0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any labels with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinConfidence</code>, the operation returns labels and bounding boxes (if detected) with confidence values greater than or equal to 50 percent.</p>",
        }),
    )
    .exactOptional(),
  NotificationChannel: z
    .intersection(
      NotificationChannelSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon SNS topic ARN you want Amazon Rekognition Video to publish the completion status of the label detection operation to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
    )
    .exactOptional(),
  Features: z
    .intersection(
      LabelDetectionFeatureListSchema,
      z
        .any()
        .meta({
          description:
            'The features to return after video analysis. You can specify that GENERAL_LABELS are returned.',
        }),
    )
    .exactOptional(),
  Settings: z
    .intersection(
      LabelDetectionSettingsSchema,
      z
        .any()
        .meta({
          description:
            'The settings for a StartLabelDetection request.Contains the specified parameters for the label detection request of an asynchronous label analysis operation. Settings can include filters for GENERAL_LABELS.',
        }),
    )
    .exactOptional(),
})

export type StartLabelDetectionRequest = z.infer<typeof StartLabelDetectionRequestSchema>

export const StartPersonTrackingResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the person detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetPersonTracking</code>.',
        }),
    )
    .exactOptional(),
})

export type StartPersonTrackingResponse = z.infer<typeof StartPersonTrackingResponseSchema>

export const StartPersonTrackingRequestSchema = z.object({
  Video: z.intersection(
    VideoSchema,
    z
      .any()
      .meta({
        description:
          'The video in which you want to detect people. The video must be stored in an Amazon S3 bucket.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartPersonTracking</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
    )
    .exactOptional(),
  NotificationChannel: z
    .intersection(
      NotificationChannelSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon SNS topic ARN you want Amazon Rekognition Video to publish the completion status of the people detection operation to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
    )
    .exactOptional(),
})

export type StartPersonTrackingRequest = z.infer<typeof StartPersonTrackingRequestSchema>

export const StartProjectVersionResponseSchema = z
  .object({
    Status: z
      .intersection(
        ProjectVersionStatusSchema,
        z.any().meta({ description: 'The current running status of the model. ' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Status: 'STARTING' }] })

export type StartProjectVersionResponse = z.infer<typeof StartProjectVersionResponseSchema>

export const StartProjectVersionRequestSchema = z.object({
  ProjectVersionArn: z.intersection(
    ProjectVersionArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name(ARN) of the model version that you want to start.',
      }),
  ),
  MinInferenceUnits: z.intersection(
    InferenceUnitsSchema,
    z
      .any()
      .meta({
        description:
          '<p>The minimum number of inference units to use. A single inference unit represents 1 hour of processing. </p> <p>For information about the number of transactions per second (TPS) that an inference unit can support, see <i>Running a trained Amazon Rekognition Custom Labels model</i> in the Amazon Rekognition Custom Labels Guide. </p> <p>Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. </p>',
      }),
  ),
  MaxInferenceUnits: z
    .intersection(
      InferenceUnitsSchema,
      z
        .any()
        .meta({
          description:
            "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Rekognition Custom Labels doesn't auto-scale the model.",
        }),
    )
    .exactOptional(),
})

export type StartProjectVersionRequest = z.infer<typeof StartProjectVersionRequestSchema>

export const StartSegmentDetectionResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Unique identifier for the segment detection job. The <code>JobId</code> is returned from <code>StartSegmentDetection</code>. ',
        }),
    )
    .exactOptional(),
})

export type StartSegmentDetectionResponse = z.infer<typeof StartSegmentDetectionResponseSchema>

export const MaxPixelThresholdSchema = z.float32().min(0).max(1)

export type MaxPixelThreshold = z.infer<typeof MaxPixelThresholdSchema>

export const MinCoveragePercentageSchema = z.float32().min(0).max(100)

export type MinCoveragePercentage = z.infer<typeof MinCoveragePercentageSchema>

export const BlackFrameSchema = z
  .object({
    MaxPixelThreshold: z
      .intersection(
        MaxPixelThresholdSchema,
        z
          .any()
          .meta({
            description:
              '<p> A threshold used to determine the maximum luminance value for a pixel to be considered black. In a full color range video, luminance values range from 0-255. A pixel value of 0 is pure black, and the most strict filter. The maximum black pixel value is computed as follows: max_black_pixel_value = minimum_luminance + MaxPixelThreshold *luminance_range. </p> <p>For example, for a full range video with BlackPixelThreshold = 0.1, max_black_pixel_value is 0 + 0.1 * (255-0) = 25.5.</p> <p>The default value of MaxPixelThreshold is 0.2, which maps to a max_black_pixel_value of 51 for a full range video. You can lower this threshold to be more strict on black levels.</p>',
          }),
      )
      .exactOptional(),
    MinCoveragePercentage: z
      .intersection(
        MinCoveragePercentageSchema,
        z
          .any()
          .meta({
            description:
              '<p> The minimum percentage of pixels in a frame that need to have a luminance below the max_black_pixel_value for a frame to be considered a black frame. Luminance is calculated using the BT.709 matrix. </p> <p>The default value is 99, which means at least 99% of all pixels in the frame are black pixels as per the <code>MaxPixelThreshold</code> set. You can reduce this value to allow more noise on the black frame.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A filter that allows you to control the black frame detection by specifying the black levels and pixel coverage of black pixels in a frame. As videos can come from multiple sources, formats, and time periods, they may contain different standards and varying noise levels for black frames that need to be accounted for. For more information, see <a>StartSegmentDetection</a>. ',
  })

export type BlackFrame = z.infer<typeof BlackFrameSchema>

export const StartTechnicalCueDetectionFilterSchema = z
  .object({
    MinSegmentConfidence: z
      .intersection(
        SegmentConfidenceSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected segment. Confidence represents how certain Amazon Rekognition is that a segment is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any segments with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinSegmentConfidence</code>, <code>GetSegmentDetection</code> returns segments with confidence values greater than or equal to 50 percent.</p>",
          }),
      )
      .exactOptional(),
    BlackFrame: z
      .intersection(
        BlackFrameSchema,
        z
          .any()
          .meta({
            description:
              ' A filter that allows you to control the black frame detection by specifying the black levels and pixel coverage of black pixels in a frame. Videos can come from multiple sources, formats, and time periods, with different standards and varying noise levels for black frames that need to be accounted for. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Filters for the technical segments returned by <a>GetSegmentDetection</a>. For more information, see <a>StartSegmentDetectionFilters</a>.',
  })

export type StartTechnicalCueDetectionFilter = z.infer<
  typeof StartTechnicalCueDetectionFilterSchema
>

export const StartShotDetectionFilterSchema = z
  .object({
    MinSegmentConfidence: z
      .intersection(
        SegmentConfidenceSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected segment. Confidence represents how certain Amazon Rekognition is that a segment is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any segments with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinSegmentConfidence</code>, the <code>GetSegmentDetection</code> returns segments with confidence values greater than or equal to 50 percent.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Filters for the shot detection segments returned by <code>GetSegmentDetection</code>. For more information, see <a>StartSegmentDetectionFilters</a>.',
  })

export type StartShotDetectionFilter = z.infer<typeof StartShotDetectionFilterSchema>

export const StartSegmentDetectionFiltersSchema = z
  .object({
    TechnicalCueFilter: z
      .intersection(
        StartTechnicalCueDetectionFilterSchema,
        z.any().meta({ description: 'Filters that are specific to technical cues.' }),
      )
      .exactOptional(),
    ShotFilter: z
      .intersection(
        StartShotDetectionFilterSchema,
        z.any().meta({ description: 'Filters that are specific to shot detections.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Filters applied to the technical cue or shot detection segments. For more information, see <a>StartSegmentDetection</a>. ',
  })

export type StartSegmentDetectionFilters = z.infer<typeof StartSegmentDetectionFiltersSchema>

export const SegmentTypesSchema = z.array(SegmentTypeSchema).min(1)

export type SegmentTypes = z.infer<typeof SegmentTypesSchema>

export const StartSegmentDetectionRequestSchema = z.object({
  Video: VideoSchema,
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartSegmentDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
        }),
    )
    .exactOptional(),
  NotificationChannel: z
    .intersection(
      NotificationChannelSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the segment detection operation. Note that the Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
        }),
    )
    .exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      StartSegmentDetectionFiltersSchema,
      z.any().meta({ description: 'Filters for technical cue or shot detection.' }),
    )
    .exactOptional(),
  SegmentTypes: z.intersection(
    SegmentTypesSchema,
    z
      .any()
      .meta({
        description:
          'An array of segment types to detect in the video. Valid values are TECHNICAL_CUE and SHOT.',
      }),
  ),
})

export type StartSegmentDetectionRequest = z.infer<typeof StartSegmentDetectionRequestSchema>

export const StartStreamProcessorSessionIdSchema = z.string()

export type StartStreamProcessorSessionId = z.infer<typeof StartStreamProcessorSessionIdSchema>

export const StartStreamProcessorResponseSchema = z.object({
  SessionId: z
    .intersection(
      StartStreamProcessorSessionIdSchema,
      z.any().meta({ description: ' A unique identifier for the stream processing session. ' }),
    )
    .exactOptional(),
})

export type StartStreamProcessorResponse = z.infer<typeof StartStreamProcessorResponseSchema>

export const KinesisVideoStreamFragmentNumberSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .min(1)
  .max(128)

export type KinesisVideoStreamFragmentNumber = z.infer<
  typeof KinesisVideoStreamFragmentNumberSchema
>

export const KinesisVideoStreamStartSelectorSchema = z
  .object({
    ProducerTimestamp: z
      .intersection(
        ULongSchema,
        z
          .any()
          .meta({
            description:
              ' The timestamp from the producer corresponding to the fragment, in milliseconds, expressed in unix time format. ',
          }),
      )
      .exactOptional(),
    FragmentNumber: z
      .intersection(
        KinesisVideoStreamFragmentNumberSchema,
        z
          .any()
          .meta({
            description:
              ' The unique identifier of the fragment. This value monotonically increases based on the ingestion order. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the starting point in a Kinesis stream to start processing. You can use the producer timestamp or the fragment number. One of either producer timestamp or fragment number is required. If you use the producer timestamp, you must put the time in milliseconds. For more information about fragment numbers, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_reader_Fragment.html">Fragment</a>. ',
  })

export type KinesisVideoStreamStartSelector = z.infer<typeof KinesisVideoStreamStartSelectorSchema>

export const StreamProcessingStartSelectorSchema = z
  .object({
    KVSStreamStartSelector: z
      .intersection(
        KinesisVideoStreamStartSelectorSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the starting point in the stream to start processing. This can be done with a producer timestamp or a fragment number in a Kinesis stream. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.',
  })

export type StreamProcessingStartSelector = z.infer<typeof StreamProcessingStartSelectorSchema>

export const MaxDurationInSecondsULongSchema = z.int().min(1).max(120)

export type MaxDurationInSecondsULong = z.infer<typeof MaxDurationInSecondsULongSchema>

export const StreamProcessingStopSelectorSchema = z
  .object({
    MaxDurationInSeconds: z
      .intersection(
        MaxDurationInSecondsULongSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the maximum amount of time in seconds that you want the stream to be processed. The largest amount of time is 2 minutes. The default is 10 seconds. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Specifies when to stop processing the stream. You can specify a maximum amount of time to process the video. ',
  })

export type StreamProcessingStopSelector = z.infer<typeof StreamProcessingStopSelectorSchema>

export const StartStreamProcessorRequestSchema = z.object({
  Name: z.intersection(
    StreamProcessorNameSchema,
    z.any().meta({ description: 'The name of the stream processor to start processing.' }),
  ),
  StartSelector: z
    .intersection(
      StreamProcessingStartSelectorSchema,
      z
        .any()
        .meta({
          description:
            '<p> Specifies the starting point in the Kinesis stream to start processing. You can use the producer timestamp or the fragment number. If you use the producer timestamp, you must put the time in milliseconds. For more information about fragment numbers, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_reader_Fragment.html">Fragment</a>. </p> <p>This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.</p>',
        }),
    )
    .exactOptional(),
  StopSelector: z
    .intersection(
      StreamProcessingStopSelectorSchema,
      z
        .any()
        .meta({
          description:
            '<p> Specifies when to stop processing the stream. You can specify a maximum amount of time to process the video. </p> <p>This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.</p>',
        }),
    )
    .exactOptional(),
})

export type StartStreamProcessorRequest = z.infer<typeof StartStreamProcessorRequestSchema>

export const StartTextDetectionResponseSchema = z.object({
  JobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'Identifier for the text detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetTextDetection</code>.',
        }),
    )
    .exactOptional(),
})

export type StartTextDetectionResponse = z.infer<typeof StartTextDetectionResponseSchema>

export const StartTextDetectionFiltersSchema = z
  .object({
    WordFilter: z
      .intersection(
        DetectionFilterSchema,
        z
          .any()
          .meta({
            description: 'Filters focusing on qualities of the text, such as confidence or size.',
          }),
      )
      .exactOptional(),
    RegionsOfInterest: z
      .intersection(
        RegionsOfInterestSchema,
        z
          .any()
          .meta({
            description:
              'Filter focusing on a certain area of the frame. Uses a <code>BoundingBox</code> object to set the region of the screen.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Set of optional parameters that let you set the criteria text must meet to be included in your response. <code>WordFilter</code> looks at a word's height, width and minimum confidence. <code>RegionOfInterest</code> lets you set a specific region of the screen to look for text in.",
  })

export type StartTextDetectionFilters = z.infer<typeof StartTextDetectionFiltersSchema>

export const StartTextDetectionRequestSchema = z.object({
  Video: VideoSchema,
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentaly started more than once.',
        }),
    )
    .exactOptional(),
  NotificationChannel: NotificationChannelSchema.exactOptional(),
  JobTag: z
    .intersection(
      JobTagSchema,
      z
        .any()
        .meta({
          description:
            'An identifier returned in the completion status published by your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      StartTextDetectionFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Optional parameters that let you set criteria the text must meet to be included in your response.',
        }),
    )
    .exactOptional(),
})

export type StartTextDetectionRequest = z.infer<typeof StartTextDetectionRequestSchema>

export const StopProjectVersionResponseSchema = z
  .object({
    Status: z
      .intersection(
        ProjectVersionStatusSchema,
        z.any().meta({ description: 'The current status of the stop operation. ' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Status: 'STOPPING' }] })

export type StopProjectVersionResponse = z.infer<typeof StopProjectVersionResponseSchema>

export const StopProjectVersionRequestSchema = z.object({
  ProjectVersionArn: z.intersection(
    ProjectVersionArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the model version that you want to delete.</p> <p>This operation requires permissions to perform the <code>rekognition:StopProjectVersion</code> action.</p>',
      }),
  ),
})

export type StopProjectVersionRequest = z.infer<typeof StopProjectVersionRequestSchema>

export const StopStreamProcessorResponseSchema = z.object({})

export type StopStreamProcessorResponse = z.infer<typeof StopStreamProcessorResponseSchema>

export const StopStreamProcessorRequestSchema = z.object({
  Name: z.intersection(
    StreamProcessorNameSchema,
    z
      .any()
      .meta({
        description: 'The name of a stream processor created by <a>CreateStreamProcessor</a>.',
      }),
  ),
})

export type StopStreamProcessorRequest = z.infer<typeof StopStreamProcessorRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          ' Amazon Resource Name (ARN) of the model, collection, or stream processor that you want to assign the tags to. ',
      }),
  ),
  Tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: ' The key-value tags to assign to the resource. ' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[\p{L}\p{Z}\p{N}_.:\/=+\-@]*$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          ' Amazon Resource Name (ARN) of the model, collection, or stream processor that you want to remove the tags from. ',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: ' A list of the tags that you want to remove. ' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDatasetEntriesResponseSchema = z.object({}).meta({ examples: [{}] })

export type UpdateDatasetEntriesResponse = z.infer<typeof UpdateDatasetEntriesResponseSchema>

export const GroundTruthBlobSchema = z.string().min(1).max(5242880)

export type GroundTruthBlob = z.infer<typeof GroundTruthBlobSchema>

export const DatasetChangesSchema = z
  .object({
    GroundTruth: z.intersection(
      GroundTruthBlobSchema,
      z
        .any()
        .meta({
          description:
            "<p>A Base64-encoded binary data object containing one or JSON lines that either update the dataset or are additions to the dataset. You change a dataset by calling <a>UpdateDatasetEntries</a>. If you are using an AWS SDK to call <code>UpdateDatasetEntries</code>, you don't need to encode <code>Changes</code> as the SDK encodes the data for you. </p> <p>For example JSON lines, see Image-Level labels in manifest files and and Object localization in manifest files in the <i>Amazon Rekognition Custom Labels Developer Guide</i>. </p>",
        }),
    ),
  })
  .meta({
    description:
      " Describes updates or additions to a dataset. A Single update or addition is an entry (JSON Line) that provides information about a single image. To update an existing entry, you match the <code>source-ref</code> field of the update entry with the <code>source-ref</code> filed of the entry that you want to update. If the <code>source-ref</code> field doesn't match an existing entry, the entry is added to dataset as a new entry. ",
  })

export type DatasetChanges = z.infer<typeof DatasetChangesSchema>

export const UpdateDatasetEntriesRequestSchema = z.object({
  DatasetArn: z.intersection(
    DatasetArnSchema,
    z
      .any()
      .meta({
        description: ' The Amazon Resource Name (ARN) of the dataset that you want to update. ',
      }),
  ),
  Changes: z.intersection(
    DatasetChangesSchema,
    z.any().meta({ description: ' The changes that you want to make to the dataset. ' }),
  ),
})

export type UpdateDatasetEntriesRequest = z.infer<typeof UpdateDatasetEntriesRequestSchema>

export const UpdateStreamProcessorResponseSchema = z.object({})

export type UpdateStreamProcessorResponse = z.infer<typeof UpdateStreamProcessorResponseSchema>

export const ConnectedHomeSettingsForUpdateSchema = z
  .object({
    Labels: z
      .intersection(
        ConnectedHomeLabelsSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies what you want to detect in the video, such as people, packages, or pets. The current valid labels you can include in this list are: "PERSON", "PET", "PACKAGE", and "ALL". ',
          }),
      )
      .exactOptional(),
    MinConfidence: z
      .intersection(
        PercentSchema,
        z
          .any()
          .meta({
            description: ' The minimum confidence required to label an object in the video. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The label detection settings you want to use in your stream processor. This includes the labels you want the stream processor to detect and the minimum confidence level allowed to label objects. ',
  })

export type ConnectedHomeSettingsForUpdate = z.infer<typeof ConnectedHomeSettingsForUpdateSchema>

export const StreamProcessorSettingsForUpdateSchema = z
  .object({
    ConnectedHomeForUpdate: z
      .intersection(
        ConnectedHomeSettingsForUpdateSchema,
        z
          .any()
          .meta({
            description:
              ' The label detection settings you want to use for your stream processor. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The stream processor settings that you want to update. <code>ConnectedHome</code> settings can be updated to detect different labels with a different minimum confidence. ',
  })

export type StreamProcessorSettingsForUpdate = z.infer<
  typeof StreamProcessorSettingsForUpdateSchema
>

export const StreamProcessorParameterToDeleteSchema = z.enum([
  'ConnectedHomeMinConfidence',
  'RegionsOfInterest',
])

export type StreamProcessorParameterToDelete = z.infer<
  typeof StreamProcessorParameterToDeleteSchema
>

export const StreamProcessorParametersToDeleteSchema = z.array(
  StreamProcessorParameterToDeleteSchema,
)

export type StreamProcessorParametersToDelete = z.infer<
  typeof StreamProcessorParametersToDeleteSchema
>

export const UpdateStreamProcessorRequestSchema = z.object({
  Name: z.intersection(
    StreamProcessorNameSchema,
    z.any().meta({ description: ' Name of the stream processor that you want to update. ' }),
  ),
  SettingsForUpdate: z
    .intersection(
      StreamProcessorSettingsForUpdateSchema,
      z
        .any()
        .meta({
          description:
            ' The stream processor settings that you want to update. Label detection settings can be updated to detect different labels with a different minimum confidence. ',
        }),
    )
    .exactOptional(),
  RegionsOfInterestForUpdate: z
    .intersection(
      RegionsOfInterestSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. This is an optional parameter for label detection stream processors. ',
        }),
    )
    .exactOptional(),
  DataSharingPreferenceForUpdate: z
    .intersection(
      StreamProcessorDataSharingPreferenceSchema,
      z
        .any()
        .meta({
          description:
            ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
        }),
    )
    .exactOptional(),
  ParametersToDelete: z
    .intersection(
      StreamProcessorParametersToDeleteSchema,
      z
        .any()
        .meta({
          description: ' A list of parameters you want to delete from the stream processor. ',
        }),
    )
    .exactOptional(),
})

export type UpdateStreamProcessorRequest = z.infer<typeof UpdateStreamProcessorRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetRekognitionServiceAssociateFacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.AssociateFaces'),
  }),
  json: AssociateFacesRequestSchema,
  response: AssociateFacesResponseSchema,
})

export const postXAmzTargetRekognitionServiceCompareFacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.CompareFaces'),
  }),
  json: CompareFacesRequestSchema,
  response: CompareFacesResponseSchema,
})

export const postXAmzTargetRekognitionServiceCopyProjectVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.CopyProjectVersion'),
  }),
  json: CopyProjectVersionRequestSchema,
  response: CopyProjectVersionResponseSchema,
})

export const postXAmzTargetRekognitionServiceCreateCollectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.CreateCollection'),
  }),
  json: CreateCollectionRequestSchema,
  response: CreateCollectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceCreateDatasetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.CreateDataset'),
  }),
  json: CreateDatasetRequestSchema,
  response: CreateDatasetResponseSchema,
})

export const postXAmzTargetRekognitionServiceCreateFaceLivenessSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.CreateFaceLivenessSession'),
  }),
  json: CreateFaceLivenessSessionRequestSchema,
  response: CreateFaceLivenessSessionResponseSchema,
})

export const postXAmzTargetRekognitionServiceCreateProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.CreateProject'),
  }),
  json: CreateProjectRequestSchema,
  response: CreateProjectResponseSchema,
})

export const postXAmzTargetRekognitionServiceCreateProjectVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.CreateProjectVersion'),
  }),
  json: CreateProjectVersionRequestSchema,
  response: CreateProjectVersionResponseSchema,
})

export const postXAmzTargetRekognitionServiceCreateStreamProcessorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.CreateStreamProcessor'),
  }),
  json: CreateStreamProcessorRequestSchema,
  response: CreateStreamProcessorResponseSchema,
})

export const postXAmzTargetRekognitionServiceCreateUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.CreateUser'),
  }),
  json: CreateUserRequestSchema,
  response: CreateUserResponseSchema,
})

export const postXAmzTargetRekognitionServiceDeleteCollectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DeleteCollection'),
  }),
  json: DeleteCollectionRequestSchema,
  response: DeleteCollectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceDeleteDatasetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DeleteDataset'),
  }),
  json: DeleteDatasetRequestSchema,
  response: DeleteDatasetResponseSchema,
})

export const postXAmzTargetRekognitionServiceDeleteFacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DeleteFaces'),
  }),
  json: DeleteFacesRequestSchema,
  response: DeleteFacesResponseSchema,
})

export const postXAmzTargetRekognitionServiceDeleteProjectHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DeleteProject'),
  }),
  json: DeleteProjectRequestSchema,
  response: DeleteProjectResponseSchema,
})

export const postXAmzTargetRekognitionServiceDeleteProjectPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DeleteProjectPolicy'),
  }),
  json: DeleteProjectPolicyRequestSchema,
  response: DeleteProjectPolicyResponseSchema,
})

export const postXAmzTargetRekognitionServiceDeleteProjectVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DeleteProjectVersion'),
  }),
  json: DeleteProjectVersionRequestSchema,
  response: DeleteProjectVersionResponseSchema,
})

export const postXAmzTargetRekognitionServiceDeleteStreamProcessorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DeleteStreamProcessor'),
  }),
  json: DeleteStreamProcessorRequestSchema,
  response: DeleteStreamProcessorResponseSchema,
})

export const postXAmzTargetRekognitionServiceDeleteUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DeleteUser'),
  }),
  json: DeleteUserRequestSchema,
  response: DeleteUserResponseSchema,
})

export const postXAmzTargetRekognitionServiceDescribeCollectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DescribeCollection'),
  }),
  json: DescribeCollectionRequestSchema,
  response: DescribeCollectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceDescribeDatasetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DescribeDataset'),
  }),
  json: DescribeDatasetRequestSchema,
  response: DescribeDatasetResponseSchema,
})

export const postXAmzTargetRekognitionServiceDescribeProjectVersionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DescribeProjectVersions'),
  }),
  json: DescribeProjectVersionsRequestSchema,
  response: DescribeProjectVersionsResponseSchema,
})

export const postXAmzTargetRekognitionServiceDescribeProjectsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DescribeProjects'),
  }),
  json: DescribeProjectsRequestSchema,
  response: DescribeProjectsResponseSchema,
})

export const postXAmzTargetRekognitionServiceDescribeStreamProcessorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DescribeStreamProcessor'),
  }),
  json: DescribeStreamProcessorRequestSchema,
  response: DescribeStreamProcessorResponseSchema,
})

export const postXAmzTargetRekognitionServiceDetectCustomLabelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DetectCustomLabels'),
  }),
  json: DetectCustomLabelsRequestSchema,
  response: DetectCustomLabelsResponseSchema,
})

export const postXAmzTargetRekognitionServiceDetectFacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DetectFaces'),
  }),
  json: DetectFacesRequestSchema,
  response: DetectFacesResponseSchema,
})

export const postXAmzTargetRekognitionServiceDetectLabelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DetectLabels'),
  }),
  json: DetectLabelsRequestSchema,
  response: DetectLabelsResponseSchema,
})

export const postXAmzTargetRekognitionServiceDetectModerationLabelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DetectModerationLabels'),
  }),
  json: DetectModerationLabelsRequestSchema,
  response: DetectModerationLabelsResponseSchema,
})

export const postXAmzTargetRekognitionServiceDetectProtectiveEquipmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DetectProtectiveEquipment'),
  }),
  json: DetectProtectiveEquipmentRequestSchema,
  response: DetectProtectiveEquipmentResponseSchema,
})

export const postXAmzTargetRekognitionServiceDetectTextHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DetectText'),
  }),
  json: DetectTextRequestSchema,
  response: DetectTextResponseSchema,
})

export const postXAmzTargetRekognitionServiceDisassociateFacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DisassociateFaces'),
  }),
  json: DisassociateFacesRequestSchema,
  response: DisassociateFacesResponseSchema,
})

export const postXAmzTargetRekognitionServiceDistributeDatasetEntriesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.DistributeDatasetEntries'),
  }),
  json: DistributeDatasetEntriesRequestSchema,
  response: DistributeDatasetEntriesResponseSchema,
})

export const postXAmzTargetRekognitionServiceGetCelebrityInfoHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.GetCelebrityInfo'),
  }),
  json: GetCelebrityInfoRequestSchema,
  response: GetCelebrityInfoResponseSchema,
})

export const postXAmzTargetRekognitionServiceGetCelebrityRecognitionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.GetCelebrityRecognition'),
  }),
  json: GetCelebrityRecognitionRequestSchema,
  response: GetCelebrityRecognitionResponseSchema,
})

export const postXAmzTargetRekognitionServiceGetContentModerationHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.GetContentModeration'),
  }),
  json: GetContentModerationRequestSchema,
  response: GetContentModerationResponseSchema,
})

export const postXAmzTargetRekognitionServiceGetFaceDetectionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.GetFaceDetection'),
  }),
  json: GetFaceDetectionRequestSchema,
  response: GetFaceDetectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.GetFaceLivenessSessionResults'),
  }),
  json: GetFaceLivenessSessionResultsRequestSchema,
  response: GetFaceLivenessSessionResultsResponseSchema,
})

export const postXAmzTargetRekognitionServiceGetFaceSearchHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.GetFaceSearch'),
  }),
  json: GetFaceSearchRequestSchema,
  response: GetFaceSearchResponseSchema,
})

export const postXAmzTargetRekognitionServiceGetLabelDetectionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.GetLabelDetection'),
  }),
  json: GetLabelDetectionRequestSchema,
  response: GetLabelDetectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceGetPersonTrackingHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.GetPersonTracking'),
  }),
  json: GetPersonTrackingRequestSchema,
  response: GetPersonTrackingResponseSchema,
})

export const postXAmzTargetRekognitionServiceGetSegmentDetectionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.GetSegmentDetection'),
  }),
  json: GetSegmentDetectionRequestSchema,
  response: GetSegmentDetectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceGetTextDetectionHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.GetTextDetection'),
  }),
  json: GetTextDetectionRequestSchema,
  response: GetTextDetectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceIndexFacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.IndexFaces'),
  }),
  json: IndexFacesRequestSchema,
  response: IndexFacesResponseSchema,
})

export const postXAmzTargetRekognitionServiceListCollectionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.ListCollections'),
  }),
  json: ListCollectionsRequestSchema,
  response: ListCollectionsResponseSchema,
})

export const postXAmzTargetRekognitionServiceListDatasetEntriesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.ListDatasetEntries'),
  }),
  json: ListDatasetEntriesRequestSchema,
  response: ListDatasetEntriesResponseSchema,
})

export const postXAmzTargetRekognitionServiceListDatasetLabelsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.ListDatasetLabels'),
  }),
  json: ListDatasetLabelsRequestSchema,
  response: ListDatasetLabelsResponseSchema,
})

export const postXAmzTargetRekognitionServiceListFacesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.ListFaces'),
  }),
  json: ListFacesRequestSchema,
  response: ListFacesResponseSchema,
})

export const postXAmzTargetRekognitionServiceListProjectPoliciesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.ListProjectPolicies'),
  }),
  json: ListProjectPoliciesRequestSchema,
  response: ListProjectPoliciesResponseSchema,
})

export const postXAmzTargetRekognitionServiceListStreamProcessorsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.ListStreamProcessors'),
  }),
  json: ListStreamProcessorsRequestSchema,
  response: ListStreamProcessorsResponseSchema,
})

export const postXAmzTargetRekognitionServiceListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetRekognitionServiceListUsersHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.ListUsers'),
  }),
  json: ListUsersRequestSchema,
  response: ListUsersResponseSchema,
})

export const postXAmzTargetRekognitionServicePutProjectPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.PutProjectPolicy'),
  }),
  json: PutProjectPolicyRequestSchema,
  response: PutProjectPolicyResponseSchema,
})

export const postXAmzTargetRekognitionServiceRecognizeCelebritiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.RecognizeCelebrities'),
  }),
  json: RecognizeCelebritiesRequestSchema,
  response: RecognizeCelebritiesResponseSchema,
})

export const postXAmzTargetRekognitionServiceSearchFacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.SearchFaces'),
  }),
  json: SearchFacesRequestSchema,
  response: SearchFacesResponseSchema,
})

export const postXAmzTargetRekognitionServiceSearchFacesByImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.SearchFacesByImage'),
  }),
  json: SearchFacesByImageRequestSchema,
  response: SearchFacesByImageResponseSchema,
})

export const postXAmzTargetRekognitionServiceSearchUsersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.SearchUsers'),
  }),
  json: SearchUsersRequestSchema,
  response: SearchUsersResponseSchema,
})

export const postXAmzTargetRekognitionServiceSearchUsersByImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.SearchUsersByImage'),
  }),
  json: SearchUsersByImageRequestSchema,
  response: SearchUsersByImageResponseSchema,
})

export const postXAmzTargetRekognitionServiceStartCelebrityRecognitionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StartCelebrityRecognition'),
  }),
  json: StartCelebrityRecognitionRequestSchema,
  response: StartCelebrityRecognitionResponseSchema,
})

export const postXAmzTargetRekognitionServiceStartContentModerationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StartContentModeration'),
  }),
  json: StartContentModerationRequestSchema,
  response: StartContentModerationResponseSchema,
})

export const postXAmzTargetRekognitionServiceStartFaceDetectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StartFaceDetection'),
  }),
  json: StartFaceDetectionRequestSchema,
  response: StartFaceDetectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceStartFaceSearchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StartFaceSearch'),
  }),
  json: StartFaceSearchRequestSchema,
  response: StartFaceSearchResponseSchema,
})

export const postXAmzTargetRekognitionServiceStartLabelDetectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StartLabelDetection'),
  }),
  json: StartLabelDetectionRequestSchema,
  response: StartLabelDetectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceStartPersonTrackingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StartPersonTracking'),
  }),
  json: StartPersonTrackingRequestSchema,
  response: StartPersonTrackingResponseSchema,
})

export const postXAmzTargetRekognitionServiceStartProjectVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StartProjectVersion'),
  }),
  json: StartProjectVersionRequestSchema,
  response: StartProjectVersionResponseSchema,
})

export const postXAmzTargetRekognitionServiceStartSegmentDetectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StartSegmentDetection'),
  }),
  json: StartSegmentDetectionRequestSchema,
  response: StartSegmentDetectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceStartStreamProcessorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StartStreamProcessor'),
  }),
  json: StartStreamProcessorRequestSchema,
  response: StartStreamProcessorResponseSchema,
})

export const postXAmzTargetRekognitionServiceStartTextDetectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StartTextDetection'),
  }),
  json: StartTextDetectionRequestSchema,
  response: StartTextDetectionResponseSchema,
})

export const postXAmzTargetRekognitionServiceStopProjectVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StopProjectVersion'),
  }),
  json: StopProjectVersionRequestSchema,
  response: StopProjectVersionResponseSchema,
})

export const postXAmzTargetRekognitionServiceStopStreamProcessorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.StopStreamProcessor'),
  }),
  json: StopStreamProcessorRequestSchema,
  response: StopStreamProcessorResponseSchema,
})

export const postXAmzTargetRekognitionServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetRekognitionServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetRekognitionServiceUpdateDatasetEntriesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.UpdateDatasetEntries'),
  }),
  json: UpdateDatasetEntriesRequestSchema,
  response: UpdateDatasetEntriesResponseSchema,
})

export const postXAmzTargetRekognitionServiceUpdateStreamProcessorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('RekognitionService.UpdateStreamProcessor'),
  }),
  json: UpdateStreamProcessorRequestSchema,
  response: UpdateStreamProcessorResponseSchema,
})
