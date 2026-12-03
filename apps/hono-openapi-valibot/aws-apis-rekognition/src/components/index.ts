import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const FaceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)),
  v.metadata({ ref: 'FaceId' }),
)

export type FaceId = v.InferOutput<typeof FaceIdSchema>

export const AssociatedFaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceId: v.intersect([
          FaceIdSchema,
          v.pipe(v.any(), v.description('Unique identifier assigned to the face.')),
        ]),
      }),
    ),
    v.description('Provides face metadata for the faces that are associated to a specific UserID.'),
  ),
  v.metadata({ ref: 'AssociatedFace' }),
)

export type AssociatedFace = v.InferOutput<typeof AssociatedFaceSchema>

export const AssociatedFacesListSchema = v.pipe(
  v.pipe(v.array(AssociatedFaceSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'AssociatedFacesList' }),
)

export type AssociatedFacesList = v.InferOutput<typeof AssociatedFacesListSchema>

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-:]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const PercentSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
    v.maxValue(100),
  ),
  v.metadata({ ref: 'Percent' }),
)

export type Percent = v.InferOutput<typeof PercentSchema>

export const UnsuccessfulFaceAssociationReasonSchema = v.pipe(
  v.picklist(['FACE_NOT_FOUND', 'ASSOCIATED_TO_A_DIFFERENT_USER', 'LOW_MATCH_CONFIDENCE']),
  v.metadata({ ref: 'UnsuccessfulFaceAssociationReason' }),
)

export type UnsuccessfulFaceAssociationReason = v.InferOutput<
  typeof UnsuccessfulFaceAssociationReasonSchema
>

export const UnsuccessfulFaceAssociationReasonsSchema = v.pipe(
  v.array(UnsuccessfulFaceAssociationReasonSchema),
  v.metadata({ ref: 'UnsuccessfulFaceAssociationReasons' }),
)

export type UnsuccessfulFaceAssociationReasons = v.InferOutput<
  typeof UnsuccessfulFaceAssociationReasonsSchema
>

export const UnsuccessfulFaceAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceId: v.intersect([
          FaceIdSchema,
          v.pipe(v.any(), v.description('A unique identifier assigned to the face. ')),
        ]),
        UserId: v.intersect([
          UserIdSchema,
          v.pipe(
            v.any(),
            v.description('A provided ID for the UserID. Unique within the collection. '),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              "Match confidence with the UserID, provides information regarding if a face association was unsuccessful because it didn't meet UserMatchThreshold.",
            ),
          ),
        ]),
        Reasons: v.intersect([
          UnsuccessfulFaceAssociationReasonsSchema,
          v.pipe(v.any(), v.description(' The reason why the association was unsuccessful. ')),
        ]),
      }),
    ),
    v.description(
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully associated.',
    ),
  ),
  v.metadata({ ref: 'UnsuccessfulFaceAssociation' }),
)

export type UnsuccessfulFaceAssociation = v.InferOutput<typeof UnsuccessfulFaceAssociationSchema>

export const UnsuccessfulFaceAssociationListSchema = v.pipe(
  v.pipe(v.array(UnsuccessfulFaceAssociationSchema), v.minLength(0), v.maxLength(500)),
  v.metadata({ ref: 'UnsuccessfulFaceAssociationList' }),
)

export type UnsuccessfulFaceAssociationList = v.InferOutput<
  typeof UnsuccessfulFaceAssociationListSchema
>

export const UserStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'UPDATING', 'CREATING', 'CREATED']),
  v.metadata({ ref: 'UserStatus' }),
)

export type UserStatus = v.InferOutput<typeof UserStatusSchema>

export const AssociateFacesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssociatedFaces: v.intersect([
          AssociatedFacesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of AssociatedFace objects containing FaceIDs that are successfully associated with the UserID is returned. Returned if the AssociateFaces action is successful.',
            ),
          ),
        ]),
        UnsuccessfulFaceAssociations: v.intersect([
          UnsuccessfulFaceAssociationListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of UnsuccessfulAssociation objects containing FaceIDs that are not successfully associated along with the reasons. Returned if the AssociateFaces action is successful.',
            ),
          ),
        ]),
        UserStatus: v.intersect([
          UserStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of an update made to a UserID. Reflects if the UserID has been updated for every requested change.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'AssociateFacesResponse' }),
)

export type AssociateFacesResponse = v.InferOutput<typeof AssociateFacesResponseSchema>

export const CollectionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'CollectionId' }),
)

export type CollectionId = v.InferOutput<typeof CollectionIdSchema>

export const UserFaceIdListSchema = v.pipe(
  v.pipe(v.array(FaceIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'UserFaceIdList' }),
)

export type UserFaceIdList = v.InferOutput<typeof UserFaceIdListSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const AssociateFacesRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('The ID of an existing collection containing the UserID.')),
    ]),
    UserId: v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('The ID for the existing UserID.')),
    ]),
    FaceIds: v.intersect([
      UserFaceIdListSchema,
      v.pipe(v.any(), v.description('An array of FaceIDs to associate with the UserID.')),
    ]),
    UserMatchThreshold: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional value specifying the minimum confidence in the UserID match to return. The default value is 75.',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the request to <code>AssociateFaces</code>. If you use the same token with multiple <code>AssociateFaces</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssociateFacesRequest' }),
)

export type AssociateFacesRequest = v.InferOutput<typeof AssociateFacesRequestSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerErrorSchema = v.pipe(v.any(), v.metadata({ ref: 'InternalServerError' }))

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ProvisionedThroughputExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ProvisionedThroughputExceededException' }),
)

export type ProvisionedThroughputExceededException = v.InferOutput<
  typeof ProvisionedThroughputExceededExceptionSchema
>

export const IdempotentParameterMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IdempotentParameterMismatchException' }),
)

export type IdempotentParameterMismatchException = v.InferOutput<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const FloatSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'Float' }),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const BoundingBoxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Width: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('Width of the bounding box as a ratio of the overall image width.'),
          ),
        ]),
        Height: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('Height of the bounding box as a ratio of the overall image height.'),
          ),
        ]),
        Left: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('Left coordinate of the bounding box as a ratio of overall image width.'),
          ),
        ]),
        Top: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('Top coordinate of the bounding box as a ratio of overall image height.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Identifies the bounding box around the label, face, text, object of interest, or personal protective equipment. The <code>left</code> (x-coordinate) and <code>top</code> (y-coordinate) are coordinates representing the top and left sides of the bounding box. Note that the upper-left corner of the image is the origin (0,0). </p> <p>The <code>top</code> and <code>left</code> values returned are ratios of the overall image size. For example, if the input image is 700x200 pixels, and the top-left coordinate of the bounding box is 350x50 pixels, the API returns a <code>left</code> value of 0.5 (350/700) and a <code>top</code> value of 0.25 (50/200).</p> <p>The <code>width</code> and <code>height</code> values represent the dimensions of the bounding box as a ratio of the overall image dimension. For example, if the input image is 700x200 pixels, and the bounding box width is 70 pixels, the width returned is 0.1. </p> <note> <p> The bounding box coordinates can have negative values. For example, if Amazon Rekognition is able to detect a face that is at the image edge and is only partially visible, the service can return coordinates that are outside the image bounds and, depending on the image edge, you might get negative values or values greater than 1 for the <code>left</code> or <code>top</code> values. </p> </note>',
    ),
  ),
  v.metadata({ ref: 'BoundingBox' }),
)

export type BoundingBox = v.InferOutput<typeof BoundingBoxSchema>

export const ComparedSourceImageFaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(v.any(), v.description('Bounding box of the face.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description('Confidence level that the selected bounding box contains a face.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Type that describes the face Amazon Rekognition chose to compare with the faces in the target. This contains a bounding box for the selected face and confidence level that the bounding box contains a face. Note that Amazon Rekognition selects the largest face in the source image for this comparison. ',
    ),
  ),
  v.metadata({ ref: 'ComparedSourceImageFace' }),
)

export type ComparedSourceImageFace = v.InferOutput<typeof ComparedSourceImageFaceSchema>

export const LandmarkTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'LandmarkType' }),
)

export type LandmarkType = v.InferOutput<typeof LandmarkTypeSchema>

export const LandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          LandmarkTypeSchema,
          v.pipe(v.any(), v.description('Type of landmark.')),
        ]),
        X: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The x-coordinate of the landmark expressed as a ratio of the width of the image. The x-coordinate is measured from the left-side of the image. For example, if the image is 700 pixels wide and the x-coordinate of the landmark is at 350 pixels, this value is 0.5. ',
            ),
          ),
        ]),
        Y: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The y-coordinate of the landmark expressed as a ratio of the height of the image. The y-coordinate is measured from the top of the image. For example, if the image height is 200 pixels and the y-coordinate of the landmark is at 50 pixels, this value is 0.25.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Indicates the location of the landmark on the face.'),
  ),
  v.metadata({ ref: 'Landmark' }),
)

export type Landmark = v.InferOutput<typeof LandmarkSchema>

export const LandmarksSchema = v.pipe(v.array(LandmarkSchema), v.metadata({ ref: 'Landmarks' }))

export type Landmarks = v.InferOutput<typeof LandmarksSchema>

export const DegreeSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(-180),
    v.maxValue(180),
  ),
  v.metadata({ ref: 'Degree' }),
)

export type Degree = v.InferOutput<typeof DegreeSchema>

export const PoseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Roll: v.intersect([
          DegreeSchema,
          v.pipe(v.any(), v.description('Value representing the face rotation on the roll axis.')),
        ]),
        Yaw: v.intersect([
          DegreeSchema,
          v.pipe(v.any(), v.description('Value representing the face rotation on the yaw axis.')),
        ]),
        Pitch: v.intersect([
          DegreeSchema,
          v.pipe(v.any(), v.description('Value representing the face rotation on the pitch axis.')),
        ]),
      }),
    ),
    v.description('Indicates the pose of the face as determined by its pitch, roll, and yaw.'),
  ),
  v.metadata({ ref: 'Pose' }),
)

export type Pose = v.InferOutput<typeof PoseSchema>

export const ImageQualitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Brightness: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description(
              'Value representing brightness of the face. The service returns a value between 0 and 100 (inclusive). A higher value indicates a brighter face image.',
            ),
          ),
        ]),
        Sharpness: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description(
              'Value representing sharpness of the face. The service returns a value between 0 and 100 (inclusive). A higher value indicates a sharper face image.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Identifies face image brightness and sharpness. '),
  ),
  v.metadata({ ref: 'ImageQuality' }),
)

export type ImageQuality = v.InferOutput<typeof ImageQualitySchema>

export const EmotionNameSchema = v.pipe(
  v.picklist([
    'HAPPY',
    'SAD',
    'ANGRY',
    'CONFUSED',
    'DISGUSTED',
    'SURPRISED',
    'CALM',
    'UNKNOWN',
    'FEAR',
  ]),
  v.metadata({ ref: 'EmotionName' }),
)

export type EmotionName = v.InferOutput<typeof EmotionNameSchema>

export const EmotionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          EmotionNameSchema,
          v.pipe(v.any(), v.description('Type of emotion detected.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence in the determination.')),
        ]),
      }),
    ),
    v.description(
      "The emotions that appear to be expressed on the face, and the confidence level in the determination. The API is only making a determination of the physical appearance of a person's face. It is not a determination of the person’s internal emotional state and should not be used in such a way. For example, a person pretending to have a sad face might not be sad emotionally.",
    ),
  ),
  v.metadata({ ref: 'Emotion' }),
)

export type Emotion = v.InferOutput<typeof EmotionSchema>

export const EmotionsSchema = v.pipe(v.array(EmotionSchema), v.metadata({ ref: 'Emotions' }))

export type Emotions = v.InferOutput<typeof EmotionsSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const SmileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Boolean value that indicates whether the face is smiling or not.'),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence in the determination.')),
        ]),
      }),
    ),
    v.description(
      'Indicates whether or not the face is smiling, and the confidence level in the determination.',
    ),
  ),
  v.metadata({ ref: 'Smile' }),
)

export type Smile = v.InferOutput<typeof SmileSchema>

export const ComparedFaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(v.any(), v.description('Bounding box of the face.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description('Level of confidence that what the bounding box contains is a face.'),
          ),
        ]),
        Landmarks: v.intersect([
          LandmarksSchema,
          v.pipe(v.any(), v.description('An array of facial landmarks.')),
        ]),
        Pose: v.intersect([
          PoseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the pose of the face as determined by its pitch, roll, and yaw.',
            ),
          ),
        ]),
        Quality: v.intersect([
          ImageQualitySchema,
          v.pipe(v.any(), v.description('Identifies face image brightness and sharpness. ')),
        ]),
        Emotions: v.intersect([
          EmotionsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The emotions that appear to be expressed on the face, and the confidence level in the determination. Valid values include "Happy", "Sad", "Angry", "Confused", "Disgusted", "Surprised", "Calm", "Unknown", and "Fear". ',
            ),
          ),
        ]),
        Smile: v.intersect([
          SmileSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Indicates whether or not the face is smiling, and the confidence level in the determination. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides face metadata for target image faces that are analyzed by <code>CompareFaces</code> and <code>RecognizeCelebrities</code>.',
    ),
  ),
  v.metadata({ ref: 'ComparedFace' }),
)

export type ComparedFace = v.InferOutput<typeof ComparedFaceSchema>

export const CompareFacesMatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Similarity: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence that the faces match.')),
        ]),
        Face: v.intersect([
          ComparedFaceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides face metadata (bounding box and confidence that the bounding box actually contains a face).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides information about a face in a target image that matches the source image face analyzed by <code>CompareFaces</code>. The <code>Face</code> property contains the bounding box of the face in the target image. The <code>Similarity</code> property is the confidence that the source image face matches the face in the bounding box.',
    ),
  ),
  v.metadata({ ref: 'CompareFacesMatch' }),
)

export type CompareFacesMatch = v.InferOutput<typeof CompareFacesMatchSchema>

export const CompareFacesMatchListSchema = v.pipe(
  v.array(CompareFacesMatchSchema),
  v.metadata({ ref: 'CompareFacesMatchList' }),
)

export type CompareFacesMatchList = v.InferOutput<typeof CompareFacesMatchListSchema>

export const CompareFacesUnmatchListSchema = v.pipe(
  v.array(ComparedFaceSchema),
  v.metadata({ ref: 'CompareFacesUnmatchList' }),
)

export type CompareFacesUnmatchList = v.InferOutput<typeof CompareFacesUnmatchListSchema>

export const OrientationCorrectionSchema = v.pipe(
  v.picklist(['ROTATE_0', 'ROTATE_90', 'ROTATE_180', 'ROTATE_270']),
  v.metadata({ ref: 'OrientationCorrection' }),
)

export type OrientationCorrection = v.InferOutput<typeof OrientationCorrectionSchema>

export const CompareFacesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceImageFace: v.intersect([
          ComparedSourceImageFaceSchema,
          v.pipe(
            v.any(),
            v.description('The face in the source image that was used for comparison.'),
          ),
        ]),
        FaceMatches: v.intersect([
          CompareFacesMatchListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of faces in the target image that match the source image face. Each <code>CompareFacesMatch</code> object provides the bounding box, the confidence level that the bounding box contains a face, and the similarity score for the face in the bounding box and the face in the source image.',
            ),
          ),
        ]),
        UnmatchedFaces: v.intersect([
          CompareFacesUnmatchListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of faces in the target image that did not match the source image face.',
            ),
          ),
        ]),
        SourceImageOrientationCorrection: v.intersect([
          OrientationCorrectionSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The value of <code>SourceImageOrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
            ),
          ),
        ]),
        TargetImageOrientationCorrection: v.intersect([
          OrientationCorrectionSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The value of <code>TargetImageOrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CompareFacesResponse' }),
)

export type CompareFacesResponse = v.InferOutput<typeof CompareFacesResponseSchema>

export const ImageBlobSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5242880)),
  v.metadata({ ref: 'ImageBlob' }),
)

export type ImageBlob = v.InferOutput<typeof ImageBlobSchema>

export const S3BucketSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z\.\-_]*/), v.minCodePoints(3), v.maxCodePoints(255)),
  v.metadata({ ref: 'S3Bucket' }),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3ObjectNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3ObjectName' }),
)

export type S3ObjectName = v.InferOutput<typeof S3ObjectNameSchema>

export const S3ObjectVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3ObjectVersion' }),
)

export type S3ObjectVersion = v.InferOutput<typeof S3ObjectVersionSchema>

export const S3ObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Bucket: v.intersect([
          S3BucketSchema,
          v.pipe(v.any(), v.description('Name of the S3 bucket.')),
        ]),
        Name: v.intersect([
          S3ObjectNameSchema,
          v.pipe(v.any(), v.description('S3 object key name.')),
        ]),
        Version: v.intersect([
          S3ObjectVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the bucket is versioning enabled, you can specify the object version. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Provides the S3 bucket name and object name.</p> <p>The region for the S3 bucket containing the S3 object must match the region you use for Amazon Rekognition operations.</p> <p>For Amazon Rekognition to process an S3 object, the user must have permission to access the S3 object. For more information, see How Amazon Rekognition works with IAM in the Amazon Rekognition Developer Guide. </p>',
    ),
  ),
  v.metadata({ ref: 'S3Object' }),
)

export type S3Object = v.InferOutput<typeof S3ObjectSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Bytes: v.intersect([
          ImageBlobSchema,
          v.pipe(
            v.any(),
            v.description(
              'Blob of image bytes up to 5 MBs. Note that the maximum image size you can pass to <code>DetectCustomLabels</code> is 4MB. ',
            ),
          ),
        ]),
        S3Object: v.intersect([
          S3ObjectSchema,
          v.pipe(v.any(), v.description('Identifies an S3 object as the image source.')),
        ]),
      }),
    ),
    v.description(
      '<p>Provides the input image either as bytes or an S3 object.</p> <p>You pass image bytes to an Amazon Rekognition API operation by using the <code>Bytes</code> property. For example, you would use the <code>Bytes</code> property to pass an image loaded from a local file system. Image bytes passed by using the <code>Bytes</code> property must be base64-encoded. Your code may not need to encode image bytes if you are using an AWS SDK to call Amazon Rekognition API operations. </p> <p>For more information, see Analyzing an Image Loaded from a Local File System in the Amazon Rekognition Developer Guide.</p> <p> You pass images stored in an S3 bucket to an Amazon Rekognition API operation by using the <code>S3Object</code> property. Images stored in an S3 bucket do not need to be base64-encoded.</p> <p>The region for the S3 bucket containing the S3 object must match the region you use for Amazon Rekognition operations.</p> <p>If you use the AWS CLI to call Amazon Rekognition operations, passing image bytes using the Bytes property is not supported. You must first upload the image to an Amazon S3 bucket and then call the operation using the S3Object property.</p> <p>For Amazon Rekognition to process an S3 object, the user must have permission to access the S3 object. For more information, see How Amazon Rekognition works with IAM in the Amazon Rekognition Developer Guide. </p>',
    ),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const QualityFilterSchema = v.pipe(
  v.picklist(['NONE', 'AUTO', 'LOW', 'MEDIUM', 'HIGH']),
  v.metadata({ ref: 'QualityFilter' }),
)

export type QualityFilter = v.InferOutput<typeof QualityFilterSchema>

export const CompareFacesRequestSchema = v.pipe(
  v.object({
    SourceImage: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
        ),
      ),
    ]),
    TargetImage: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The target image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
        ),
      ),
    ]),
    SimilarityThreshold: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum level of confidence in the face matches that a match must meet to be included in the <code>FaceMatches</code> array.',
          ),
        ),
      ]),
    ),
    QualityFilter: v.optional(
      v.intersect([
        QualityFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't compared. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. The default value is <code>NONE</code>. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CompareFacesRequest' }),
)

export type CompareFacesRequest = v.InferOutput<typeof CompareFacesRequestSchema>

export const InvalidS3ObjectExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidS3ObjectException' }),
)

export type InvalidS3ObjectException = v.InferOutput<typeof InvalidS3ObjectExceptionSchema>

export const ImageTooLargeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ImageTooLargeException' }),
)

export type ImageTooLargeException = v.InferOutput<typeof ImageTooLargeExceptionSchema>

export const InvalidImageFormatExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidImageFormatException' }),
)

export type InvalidImageFormatException = v.InferOutput<typeof InvalidImageFormatExceptionSchema>

export const ProjectVersionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:project\/[a-zA-Z0-9_.\-]{1,255}\/version\/[a-zA-Z0-9_.\-]{1,255}\/[0-9]+$)/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'ProjectVersionArn' }),
)

export type ProjectVersionArn = v.InferOutput<typeof ProjectVersionArnSchema>

export const CopyProjectVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectVersionArn: v.intersect([
          ProjectVersionArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the copied model version in the destination project. '),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          ProjectVersionArn:
            'arn:aws:rekognition:us-east-1:555555555555:project/DestinationProject/version/DestinationVersionName_cross_account/16567050987651',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CopyProjectVersionResponse' }),
)

export type CopyProjectVersionResponse = v.InferOutput<typeof CopyProjectVersionResponseSchema>

export const ProjectArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:project\/[a-zA-Z0-9_.\-]{1,255}\/[0-9]+$)/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'ProjectArn' }),
)

export type ProjectArn = v.InferOutput<typeof ProjectArnSchema>

export const VersionNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'VersionName' }),
)

export type VersionName = v.InferOutput<typeof VersionNameSchema>

export const S3KeyPrefixSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3KeyPrefix' }),
)

export type S3KeyPrefix = v.InferOutput<typeof S3KeyPrefixSchema>

export const OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Bucket: v.intersect([
          S3BucketSchema,
          v.pipe(v.any(), v.description('The S3 bucket where training output is placed.')),
        ]),
        S3KeyPrefix: v.intersect([
          S3KeyPrefixSchema,
          v.pipe(v.any(), v.description('The prefix applied to the training output files. ')),
        ]),
      }),
    ),
    v.description('The S3 bucket and folder location where training output is placed.'),
  ),
  v.metadata({ ref: 'OutputConfig' }),
)

export type OutputConfig = v.InferOutput<typeof OutputConfigSchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const KmsKeyIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'KmsKeyId' }),
)

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const CopyProjectVersionRequestSchema = v.pipe(
  v.object({
    SourceProjectArn: v.intersect([
      ProjectArnSchema,
      v.pipe(v.any(), v.description('The ARN of the source project in the trusting AWS account.')),
    ]),
    SourceProjectVersionArn: v.intersect([
      ProjectVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the model version in the source project that you want to copy to a destination project.',
        ),
      ),
    ]),
    DestinationProjectArn: v.intersect([
      ProjectArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the project in the trusted AWS account that you want to copy the model version to. ',
        ),
      ),
    ]),
    VersionName: v.intersect([
      VersionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "A name for the version of the model that's copied to the destination project.",
        ),
      ),
    ]),
    OutputConfig: v.intersect([
      OutputConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The S3 bucket and folder location where the training output for the source model version is placed.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The key-value tags to assign to the model version. ')),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identifier for your AWS Key Management Service key (AWS KMS key). You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt training results and manifest files written to the output Amazon S3 bucket (<code>OutputConfig</code>).</p> <p>If you choose to use your own KMS key, you need the following permissions on the KMS key.</p> <ul> <li> <p>kms:CreateGrant</p> </li> <li> <p>kms:DescribeKey</p> </li> <li> <p>kms:GenerateDataKey</p> </li> <li> <p>kms:Decrypt</p> </li> </ul> <p>If you don't specify a value for <code>KmsKeyId</code>, images copied into the service are encrypted using a key that AWS owns and manages.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CopyProjectVersionRequest' }),
)

export type CopyProjectVersionRequest = v.InferOutput<typeof CopyProjectVersionRequestSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const UIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'UInteger' }),
)

export type UInteger = v.InferOutput<typeof UIntegerSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const CreateCollectionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StatusCode: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description('HTTP status code indicating the result of the operation.'),
          ),
        ]),
        CollectionArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Resource Name (ARN) of the collection. You can use this to manage permissions on your resources. ',
            ),
          ),
        ]),
        FaceModelVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Version number of the face detection model associated with the collection you are creating.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          CollectionArn: 'aws:rekognition:us-west-2:123456789012:collection/myphotos',
          StatusCode: 200,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CreateCollectionResponse' }),
)

export type CreateCollectionResponse = v.InferOutput<typeof CreateCollectionResponseSchema>

export const CreateCollectionRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('ID for the collection that you are creating.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A set of tags (key-value pairs) that you want to attach to the collection. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCollectionRequest' }),
)

export type CreateCollectionRequest = v.InferOutput<typeof CreateCollectionRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const DatasetArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:project\/[a-zA-Z0-9_.\-]{1,255}\/dataset\/(train|test)\/[0-9]+$)/,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'DatasetArn' }),
)

export type DatasetArn = v.InferOutput<typeof DatasetArnSchema>

export const CreateDatasetResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatasetArn: v.intersect([
          DatasetArnSchema,
          v.pipe(
            v.any(),
            v.description(' The ARN of the created Amazon Rekognition Custom Labels dataset. '),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          DatasetArn:
            'arn:aws:rekognition:us-east-1:111122223333:project/my-project/dataset/train/1690476084535',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CreateDatasetResponse' }),
)

export type CreateDatasetResponse = v.InferOutput<typeof CreateDatasetResponseSchema>

export const GroundTruthManifestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ S3Object: S3ObjectSchema })),
    v.description(
      'The S3 bucket that contains an Amazon Sagemaker Ground Truth format manifest file. ',
    ),
  ),
  v.metadata({ ref: 'GroundTruthManifest' }),
)

export type GroundTruthManifest = v.InferOutput<typeof GroundTruthManifestSchema>

export const DatasetSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GroundTruthManifest: GroundTruthManifestSchema,
        DatasetArn: v.intersect([
          DatasetArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ARN of an Amazon Rekognition Custom Labels dataset that you want to copy. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p> The source that Amazon Rekognition Custom Labels uses to create a dataset. To use an Amazon Sagemaker format manifest file, specify the S3 bucket location in the <code>GroundTruthManifest</code> field. The S3 bucket must be in your AWS account. To create a copy of an existing dataset, specify the Amazon Resource Name (ARN) of an existing dataset in <code>DatasetArn</code>.</p> <p>You need to specify a value for <code>DatasetArn</code> or <code>GroundTruthManifest</code>, but not both. if you supply both values, or if you don't specify any values, an InvalidParameterException exception occurs. </p> <p>For more information, see <a>CreateDataset</a>.</p>",
    ),
  ),
  v.metadata({ ref: 'DatasetSource' }),
)

export type DatasetSource = v.InferOutput<typeof DatasetSourceSchema>

export const DatasetTypeSchema = v.pipe(
  v.picklist(['TRAIN', 'TEST']),
  v.metadata({ ref: 'DatasetType' }),
)

export type DatasetType = v.InferOutput<typeof DatasetTypeSchema>

export const CreateDatasetRequestSchema = v.pipe(
  v.object({
    DatasetSource: v.optional(
      v.intersect([
        DatasetSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            " The source files for the dataset. You can specify the ARN of an existing dataset or specify the Amazon S3 bucket location of an Amazon Sagemaker format manifest file. If you don't specify <code>datasetSource</code>, an empty dataset is created. To add labeled images to the dataset, You can use the console or call <a>UpdateDatasetEntries</a>. ",
          ),
        ),
      ]),
    ),
    DatasetType: v.intersect([
      DatasetTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The type of the dataset. Specify <code>TRAIN</code> to create a training dataset. Specify <code>TEST</code> to create a test dataset. ',
        ),
      ),
    ]),
    ProjectArn: v.intersect([
      ProjectArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The ARN of the Amazon Rekognition Custom Labels project to which you want to asssign the dataset. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateDatasetRequest' }),
)

export type CreateDatasetRequest = v.InferOutput<typeof CreateDatasetRequestSchema>

export const LivenessSessionIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'LivenessSessionId' }),
)

export type LivenessSessionId = v.InferOutput<typeof LivenessSessionIdSchema>

export const CreateFaceLivenessSessionResponseSchema = v.pipe(
  v.object({
    SessionId: v.intersect([
      LivenessSessionIdSchema,
      v.pipe(v.any(), v.description('A unique 128-bit UUID identifying a Face Liveness session.')),
    ]),
  }),
  v.metadata({ ref: 'CreateFaceLivenessSessionResponse' }),
)

export type CreateFaceLivenessSessionResponse = v.InferOutput<
  typeof CreateFaceLivenessSessionResponseSchema
>

export const LivenessS3KeyPrefixSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\S*/), v.maxCodePoints(950)),
  v.metadata({ ref: 'LivenessS3KeyPrefix' }),
)

export type LivenessS3KeyPrefix = v.InferOutput<typeof LivenessS3KeyPrefixSchema>

export const LivenessOutputConfigSchema = v.pipe(
  v.pipe(
    v.object({
      S3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to an AWS Amazon S3 bucket used to store Face Liveness session results.',
          ),
        ),
      ]),
      S3KeyPrefix: v.optional(
        v.intersect([
          LivenessS3KeyPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'The prefix prepended to the output files for the Face Liveness session results.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "Contains settings that specify the location of an Amazon S3 bucket used to store the output of a Face Liveness session. Note that the S3 bucket must be located in the caller's AWS account and in the same region as the Face Liveness end-point. Additionally, the Amazon S3 object keys are auto-generated by the Face Liveness system. ",
    ),
  ),
  v.metadata({ ref: 'LivenessOutputConfig' }),
)

export type LivenessOutputConfig = v.InferOutput<typeof LivenessOutputConfigSchema>

export const AuditImagesLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4)),
  v.metadata({ ref: 'AuditImagesLimit' }),
)

export type AuditImagesLimit = v.InferOutput<typeof AuditImagesLimitSchema>

export const CreateFaceLivenessSessionRequestSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OutputConfig: v.intersect([
          LivenessOutputConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "Can specify the location of an Amazon S3 bucket, where reference and audit images will be stored. Note that the Amazon S3 bucket must be located in the caller's AWS account and in the same region as the Face Liveness end-point. Additionally, the Amazon S3 object keys are auto-generated by the Face Liveness system. Requires that the caller has the <code>s3:PutObject</code> permission on the Amazon S3 bucket.",
            ),
          ),
        ]),
        AuditImagesLimit: v.intersect([
          AuditImagesLimitSchema,
          v.pipe(
            v.any(),
            v.description(
              'Number of audit images to be returned back. Takes an integer between 0-4. Any integer less than 0 will return 0, any integer above 4 will return 4 images in the response. By default, it is set to 0. The limit is best effort and is based on the actual duration of the selfie-video.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A session settings object. It contains settings for the operation to be performed. It accepts arguments for OutputConfig and AuditImagesLimit.',
    ),
  ),
  v.metadata({ ref: 'CreateFaceLivenessSessionRequestSettings' }),
)

export type CreateFaceLivenessSessionRequestSettings = v.InferOutput<
  typeof CreateFaceLivenessSessionRequestSettingsSchema
>

export const CreateFaceLivenessSessionRequestSchema = v.pipe(
  v.partial(
    v.object({
      KmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The identifier for your AWS Key Management Service key (AWS KMS key). Used to encrypt audit images and reference images.',
          ),
        ),
      ]),
      Settings: v.intersect([
        CreateFaceLivenessSessionRequestSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A session settings object. It contains settings for the operation to be performed. For Face Liveness, it accepts <code>OutputConfig</code> and <code>AuditImagesLimit</code>.',
          ),
        ),
      ]),
      ClientRequestToken: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token is used to recognize the Face Liveness request. If the same token is used with multiple <code>CreateFaceLivenessSession</code> requests, the same session is returned. This token is employed to avoid unintentionally creating the same session multiple times.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFaceLivenessSessionRequest' }),
)

export type CreateFaceLivenessSessionRequest = v.InferOutput<
  typeof CreateFaceLivenessSessionRequestSchema
>

export const CreateProjectResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectArn: v.intersect([
          ProjectArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the new project. You can use the ARN to configure IAM access to the project. ',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          ProjectArn: 'arn:aws:rekognition:us-east-1:111122223333:project/my-project/1690405809285',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CreateProjectResponse' }),
)

export type CreateProjectResponse = v.InferOutput<typeof CreateProjectResponseSchema>

export const ProjectNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ProjectName' }),
)

export type ProjectName = v.InferOutput<typeof ProjectNameSchema>

export const CreateProjectRequestSchema = v.pipe(
  v.object({
    ProjectName: v.intersect([
      ProjectNameSchema,
      v.pipe(v.any(), v.description('The name of the project to create.')),
    ]),
  }),
  v.metadata({ ref: 'CreateProjectRequest' }),
)

export type CreateProjectRequest = v.InferOutput<typeof CreateProjectRequestSchema>

export const CreateProjectVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectVersionArn: v.intersect([
          ProjectVersionArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the model version that was created. Use <code>DescribeProjectVersion</code> to get the current status of the training operation.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          ProjectVersionArn:
            'arn:aws:rekognition:us-east-1:111122223333:project/my-project/version/1/1690556751958',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CreateProjectVersionResponse' }),
)

export type CreateProjectVersionResponse = v.InferOutput<typeof CreateProjectVersionResponseSchema>

export const AssetSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ GroundTruthManifest: GroundTruthManifestSchema })),
    v.description(
      'Assets are the images that you use to train and evaluate a model version. Assets can also contain validation information that you use to debug a failed model training. ',
    ),
  ),
  v.metadata({ ref: 'Asset' }),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetsSchema = v.pipe(v.array(AssetSchema), v.metadata({ ref: 'Assets' }))

export type Assets = v.InferOutput<typeof AssetsSchema>

export const TrainingDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Assets: v.intersect([
          AssetsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Sagemaker GroundTruth manifest file that contains the training images (assets).',
            ),
          ),
        ]),
      }),
    ),
    v.description('The dataset used for training.'),
  ),
  v.metadata({ ref: 'TrainingData' }),
)

export type TrainingData = v.InferOutput<typeof TrainingDataSchema>

export const TestingDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Assets: v.intersect([
          AssetsSchema,
          v.pipe(v.any(), v.description('The assets used for testing.')),
        ]),
        AutoCreate: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'If specified, Amazon Rekognition Custom Labels temporarily splits the training dataset (80%) to create a test dataset (20%) for the training job. After training completes, the test dataset is not stored and the training dataset reverts to its previous size.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The dataset used for testing. Optionally, if <code>AutoCreate</code> is set, Amazon Rekognition Custom Labels uses the training dataset to create a test dataset with a temporary split of the training dataset. ',
    ),
  ),
  v.metadata({ ref: 'TestingData' }),
)

export type TestingData = v.InferOutput<typeof TestingDataSchema>

export const CreateProjectVersionRequestSchema = v.pipe(
  v.object({
    ProjectArn: v.intersect([
      ProjectArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon Rekognition Custom Labels project that manages the model that you want to train.',
        ),
      ),
    ]),
    VersionName: v.intersect([
      VersionNameSchema,
      v.pipe(
        v.any(),
        v.description('A name for the version of the model. This value must be unique.'),
      ),
    ]),
    OutputConfig: v.intersect([
      OutputConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 bucket location to store the results of training. The S3 bucket can be in any AWS account as long as the caller has <code>s3:PutObject</code> permissions on the S3 bucket.',
        ),
      ),
    ]),
    TrainingData: v.optional(
      v.intersect([
        TrainingDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an external manifest that the services uses to train the model. If you specify <code>TrainingData</code> you must also specify <code>TestingData</code>. The project must not have any associated datasets. ',
          ),
        ),
      ]),
    ),
    TestingData: v.optional(
      v.intersect([
        TestingDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an external manifest that the service uses to test the model. If you specify <code>TestingData</code> you must also specify <code>TrainingData</code>. The project must not have any associated datasets.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(' A set of tags (key-value pairs) that you want to attach to the model. '),
        ),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identifier for your AWS Key Management Service key (AWS KMS key). You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. The key is also used to encrypt training results and manifest files written to the output Amazon S3 bucket (<code>OutputConfig</code>).</p> <p>If you choose to use your own KMS key, you need the following permissions on the KMS key.</p> <ul> <li> <p>kms:CreateGrant</p> </li> <li> <p>kms:DescribeKey</p> </li> <li> <p>kms:GenerateDataKey</p> </li> <li> <p>kms:Decrypt</p> </li> </ul> <p>If you don't specify a value for <code>KmsKeyId</code>, images copied into the service are encrypted using a key that AWS owns and manages.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateProjectVersionRequest' }),
)

export type CreateProjectVersionRequest = v.InferOutput<typeof CreateProjectVersionRequestSchema>

export const StreamProcessorArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(^arn:[a-z\d-]+:rekognition:[a-z\d-]+:\d{12}:streamprocessor\/.+$)/)),
  v.metadata({ ref: 'StreamProcessorArn' }),
)

export type StreamProcessorArn = v.InferOutput<typeof StreamProcessorArnSchema>

export const CreateStreamProcessorResponseSchema = v.pipe(
  v.partial(
    v.object({
      StreamProcessorArn: v.intersect([
        StreamProcessorArnSchema,
        v.pipe(
          v.any(),
          v.description('Amazon Resource Number for the newly created stream processor.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateStreamProcessorResponse' }),
)

export type CreateStreamProcessorResponse = v.InferOutput<
  typeof CreateStreamProcessorResponseSchema
>

export const KinesisVideoArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(^arn:([a-z\d-]+):kinesisvideo:([a-z\d-]+):\d{12}:.+$)/)),
  v.metadata({ ref: 'KinesisVideoArn' }),
)

export type KinesisVideoArn = v.InferOutput<typeof KinesisVideoArnSchema>

export const KinesisVideoStreamSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          KinesisVideoArnSchema,
          v.pipe(
            v.any(),
            v.description('ARN of the Kinesis video stream stream that streams the source video.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Kinesis video stream stream that provides the source streaming video for a Amazon Rekognition Video stream processor. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
    ),
  ),
  v.metadata({ ref: 'KinesisVideoStream' }),
)

export type KinesisVideoStream = v.InferOutput<typeof KinesisVideoStreamSchema>

export const StreamProcessorInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KinesisVideoStream: v.intersect([
          KinesisVideoStreamSchema,
          v.pipe(
            v.any(),
            v.description('The Kinesis video stream input stream for the source streaming video.'),
          ),
        ]),
      }),
    ),
    v.description('Information about the source streaming video. '),
  ),
  v.metadata({ ref: 'StreamProcessorInput' }),
)

export type StreamProcessorInput = v.InferOutput<typeof StreamProcessorInputSchema>

export const KinesisDataArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(^arn:([a-z\d-]+):kinesis:([a-z\d-]+):\d{12}:.+$)/)),
  v.metadata({ ref: 'KinesisDataArn' }),
)

export type KinesisDataArn = v.InferOutput<typeof KinesisDataArnSchema>

export const KinesisDataStreamSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          KinesisDataArnSchema,
          v.pipe(v.any(), v.description('ARN of the output Amazon Kinesis Data Streams stream.')),
        ]),
      }),
    ),
    v.description(
      'The Kinesis data stream Amazon Rekognition to which the analysis results of a Amazon Rekognition stream processor are streamed. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
    ),
  ),
  v.metadata({ ref: 'KinesisDataStream' }),
)

export type KinesisDataStream = v.InferOutput<typeof KinesisDataStreamSchema>

export const S3DestinationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Bucket: v.intersect([
          S3BucketSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the Amazon S3 bucket you want to associate with the streaming video project. You must be the owner of the Amazon S3 bucket. ',
            ),
          ),
        ]),
        KeyPrefix: v.intersect([
          S3KeyPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The prefix value of the location within the bucket that you want the information to be published to. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Using prefixes</a>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' The Amazon S3 bucket location to which Amazon Rekognition publishes the detailed inference results of a video analysis operation. These results include the name of the stream processor resource, the session ID of the stream processing session, and labeled timestamps and bounding boxes for detected labels. ',
    ),
  ),
  v.metadata({ ref: 'S3Destination' }),
)

export type S3Destination = v.InferOutput<typeof S3DestinationSchema>

export const StreamProcessorOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KinesisDataStream: v.intersect([
          KinesisDataStreamSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Kinesis Data Streams stream to which the Amazon Rekognition stream processor streams the analysis results.',
            ),
          ),
        ]),
        S3Destination: v.intersect([
          S3DestinationSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon S3 bucket location to which Amazon Rekognition publishes the detailed inference results of a video analysis operation. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the Amazon Kinesis Data Streams stream to which a Amazon Rekognition Video stream processor streams the results of a video analysis. For more information, see CreateStreamProcessor in the Amazon Rekognition Developer Guide.',
    ),
  ),
  v.metadata({ ref: 'StreamProcessorOutput' }),
)

export type StreamProcessorOutput = v.InferOutput<typeof StreamProcessorOutputSchema>

export const StreamProcessorNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'StreamProcessorName' }),
)

export type StreamProcessorName = v.InferOutput<typeof StreamProcessorNameSchema>

export const FaceSearchSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CollectionId: v.intersect([
          CollectionIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of a collection that contains faces that you want to search for.',
            ),
          ),
        ]),
        FaceMatchThreshold: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'Minimum face match confidence score that must be met to return a result for a recognized face. The default is 80. 0 is the lowest confidence. 100 is the highest confidence. Values between 0 and 100 are accepted, and values lower than 80 are set to 80.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Input face recognition parameters for an Amazon Rekognition stream processor. Includes the collection to use for face recognition and the face attributes to detect. Defining the settings is required in the request parameter for <a>CreateStreamProcessor</a>.',
    ),
  ),
  v.metadata({ ref: 'FaceSearchSettings' }),
)

export type FaceSearchSettings = v.InferOutput<typeof FaceSearchSettingsSchema>

export const ConnectedHomeLabelSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ConnectedHomeLabel' }),
)

export type ConnectedHomeLabel = v.InferOutput<typeof ConnectedHomeLabelSchema>

export const ConnectedHomeLabelsSchema = v.pipe(
  v.pipe(v.array(ConnectedHomeLabelSchema), v.minLength(1), v.maxLength(128)),
  v.metadata({ ref: 'ConnectedHomeLabels' }),
)

export type ConnectedHomeLabels = v.InferOutput<typeof ConnectedHomeLabelsSchema>

export const ConnectedHomeSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      Labels: v.intersect([
        ConnectedHomeLabelsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies what you want to detect in the video, such as people, packages, or pets. The current valid labels you can include in this list are: "PERSON", "PET", "PACKAGE", and "ALL". ',
          ),
        ),
      ]),
      MinConfidence: v.optional(
        v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(' The minimum confidence required to label an object in the video. '),
          ),
        ]),
      ),
    }),
    v.description(
      ' Label detection settings to use on a streaming video. Defining the settings is required in the request parameter for <a>CreateStreamProcessor</a>. Including this setting in the <code>CreateStreamProcessor</code> request enables you to use the stream processor for label detection. You can then select what you want the stream processor to detect, such as people or pets. When the stream processor has started, one notification is sent for each object class specified. For example, if packages and pets are selected, one SNS notification is published the first time a package is detected and one SNS notification is published the first time a pet is detected, as well as an end-of-session summary. ',
    ),
  ),
  v.metadata({ ref: 'ConnectedHomeSettings' }),
)

export type ConnectedHomeSettings = v.InferOutput<typeof ConnectedHomeSettingsSchema>

export const StreamProcessorSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceSearch: v.intersect([
          FaceSearchSettingsSchema,
          v.pipe(v.any(), v.description('Face search settings to use on a streaming video. ')),
        ]),
        ConnectedHome: ConnectedHomeSettingsSchema,
      }),
    ),
    v.description(
      'Input parameters used in a streaming video analyzed by a Amazon Rekognition stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels. ',
    ),
  ),
  v.metadata({ ref: 'StreamProcessorSettings' }),
)

export type StreamProcessorSettings = v.InferOutput<typeof StreamProcessorSettingsSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const SNSTopicArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(^arn:aws:sns:.*:\w{12}:.+$)/)),
  v.metadata({ ref: 'SNSTopicArn' }),
)

export type SNSTopicArn = v.InferOutput<typeof SNSTopicArnSchema>

export const StreamProcessorNotificationChannelSchema = v.pipe(
  v.pipe(
    v.object({
      SNSTopicArn: v.intersect([
        SNSTopicArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Number (ARN) of the Amazon Amazon Simple Notification Service topic to which Amazon Rekognition posts the completion status. ',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>The Amazon Simple Notification Service topic to which Amazon Rekognition publishes the object detection results and completion status of a video analysis operation.</p> <p>Amazon Rekognition publishes a notification the first time an object of interest or a person is detected in the video stream. For example, if Amazon Rekognition detects a person at second 2, a pet at second 4, and a person again at second 5, Amazon Rekognition sends 2 object class detected notifications, one for a person at second 2 and one for a pet at second 4.</p> <p>Amazon Rekognition also publishes an an end-of-session notification with a summary when the stream processing session is complete.</p>',
    ),
  ),
  v.metadata({ ref: 'StreamProcessorNotificationChannel' }),
)

export type StreamProcessorNotificationChannel = v.InferOutput<
  typeof StreamProcessorNotificationChannelSchema
>

export const PointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        X: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('The value of the X coordinate for a point on a <code>Polygon</code>.'),
          ),
        ]),
        Y: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('The value of the Y coordinate for a point on a <code>Polygon</code>.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The X and Y coordinates of a point on an image or video frame. The X and Y values are ratios of the overall image size or video resolution. For example, if an input image is 700x200 and the values are X=0.5 and Y=0.25, then the point is at the (350,50) pixel coordinate on the image.</p> <p>An array of <code>Point</code> objects makes up a <code>Polygon</code>. A <code>Polygon</code> is returned by <a>DetectText</a> and by <a>DetectCustomLabels</a> <code>Polygon</code> represents a fine-grained polygon around a detected item. For more information, see Geometry in the Amazon Rekognition Developer Guide. </p>',
    ),
  ),
  v.metadata({ ref: 'Point' }),
)

export type Point = v.InferOutput<typeof PointSchema>

export const PolygonSchema = v.pipe(v.array(PointSchema), v.metadata({ ref: 'Polygon' }))

export type Polygon = v.InferOutput<typeof PolygonSchema>

export const RegionOfInterestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(v.any(), v.description('The box representing a region of interest on screen.')),
        ]),
        Polygon: v.intersect([
          PolygonSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies a shape made up of up to 10 <code>Point</code> objects to define a region of interest. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Specifies a location within the frame that Rekognition checks for objects of interest such as text, labels, or faces. It uses a <code>BoundingBox</code> or <code>Polygon</code> to set a region of the screen.</p> <p>A word, face, or label is included in the region if it is more than half in that region. If there is more than one region, the word, face, or label is compared with all regions of the screen. Any object of interest that is more than half in a region is kept in the results.</p>',
    ),
  ),
  v.metadata({ ref: 'RegionOfInterest' }),
)

export type RegionOfInterest = v.InferOutput<typeof RegionOfInterestSchema>

export const RegionsOfInterestSchema = v.pipe(
  v.pipe(v.array(RegionOfInterestSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'RegionsOfInterest' }),
)

export type RegionsOfInterest = v.InferOutput<typeof RegionsOfInterestSchema>

export const StreamProcessorDataSharingPreferenceSchema = v.pipe(
  v.pipe(
    v.object({
      OptIn: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If this option is set to true, you choose to share data with Rekognition to improve model performance. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' Allows you to opt in or opt out to share data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
    ),
  ),
  v.metadata({ ref: 'StreamProcessorDataSharingPreference' }),
)

export type StreamProcessorDataSharingPreference = v.InferOutput<
  typeof StreamProcessorDataSharingPreferenceSchema
>

export const CreateStreamProcessorRequestSchema = v.pipe(
  v.object({
    Input: v.intersect([
      StreamProcessorInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'Kinesis video stream stream that provides the source streaming video. If you are using the AWS CLI, the parameter name is <code>StreamProcessorInput</code>. This is required for both face search and label detection stream processors.',
        ),
      ),
    ]),
    Output: v.intersect([
      StreamProcessorOutputSchema,
      v.pipe(
        v.any(),
        v.description(
          'Kinesis data stream stream or Amazon S3 bucket location to which Amazon Rekognition Video puts the analysis results. If you are using the AWS CLI, the parameter name is <code>StreamProcessorOutput</code>. This must be a <a>S3Destination</a> of an Amazon S3 bucket that you own for a label detection stream processor or a Kinesis data stream ARN for a face search stream processor.',
        ),
      ),
    ]),
    Name: v.intersect([
      StreamProcessorNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier you assign to the stream processor. You can use <code>Name</code> to manage the stream processor. For example, you can get the current status of the stream processor by calling <a>DescribeStreamProcessor</a>. <code>Name</code> is idempotent. This is required for both face search and label detection stream processors. ',
        ),
      ),
    ]),
    Settings: v.intersect([
      StreamProcessorSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Input parameters used in a streaming video analyzed by a stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels.',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Number (ARN) of the IAM role that allows access to the stream processor. The IAM role provides Rekognition read permissions for a Kinesis stream. It also provides write permissions to an Amazon S3 bucket and Amazon Simple Notification Service topic for a label detection stream processor. This is required for both face search and label detection stream processors.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A set of tags (key-value pairs) that you want to attach to the stream processor. ',
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(StreamProcessorNotificationChannelSchema),
    KmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The identifier for your AWS Key Management Service key (AWS KMS key). This is an optional parameter for label detection stream processors and should not be used to create a face search stream processor. You can supply the Amazon Resource Name (ARN) of your KMS key, the ID of your KMS key, an alias for your KMS key, or an alias ARN. The key is used to encrypt results and data published to your Amazon S3 bucket, which includes image frames and hero images. Your source images are unaffected. </p> <p> </p>',
          ),
        ),
      ]),
    ),
    RegionsOfInterest: v.optional(
      v.intersect([
        RegionsOfInterestSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. You can specify up to 10 regions of interest, and each region has either a polygon or a bounding box. This is an optional parameter for label detection stream processors and should not be used to create a face search stream processor. ',
          ),
        ),
      ]),
    ),
    DataSharingPreference: v.optional(
      v.intersect([
        StreamProcessorDataSharingPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateStreamProcessorRequest' }),
)

export type CreateStreamProcessorRequest = v.InferOutput<typeof CreateStreamProcessorRequestSchema>

export const CreateUserResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateUserResponse' }),
)

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const CreateUserRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of an existing collection to which the new UserID needs to be created.',
        ),
      ),
    ]),
    UserId: v.intersect([
      UserIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'ID for the UserID to be created. This ID needs to be unique within the collection.',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the request to <code>CreateUser</code>. If you use the same token with multiple <code>CreateUser</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateUserRequest' }),
)

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const DeleteCollectionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StatusCode: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description('HTTP status code that indicates the result of the operation.'),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ StatusCode: 200 }] }),
  ),
  v.metadata({ ref: 'DeleteCollectionResponse' }),
)

export type DeleteCollectionResponse = v.InferOutput<typeof DeleteCollectionResponseSchema>

export const DeleteCollectionRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('ID of the collection to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteCollectionRequest' }),
)

export type DeleteCollectionRequest = v.InferOutput<typeof DeleteCollectionRequestSchema>

export const DeleteDatasetResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'DeleteDatasetResponse' }),
)

export type DeleteDatasetResponse = v.InferOutput<typeof DeleteDatasetResponseSchema>

export const DeleteDatasetRequestSchema = v.pipe(
  v.object({
    DatasetArn: v.intersect([
      DatasetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The ARN of the Amazon Rekognition Custom Labels dataset that you want to delete. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteDatasetRequest' }),
)

export type DeleteDatasetRequest = v.InferOutput<typeof DeleteDatasetRequestSchema>

export const FaceIdListSchema = v.pipe(
  v.pipe(v.array(FaceIdSchema), v.minLength(1), v.maxLength(4096)),
  v.metadata({ ref: 'FaceIdList' }),
)

export type FaceIdList = v.InferOutput<typeof FaceIdListSchema>

export const UnsuccessfulFaceDeletionReasonSchema = v.pipe(
  v.picklist(['ASSOCIATED_TO_AN_EXISTING_USER', 'FACE_NOT_FOUND']),
  v.metadata({ ref: 'UnsuccessfulFaceDeletionReason' }),
)

export type UnsuccessfulFaceDeletionReason = v.InferOutput<
  typeof UnsuccessfulFaceDeletionReasonSchema
>

export const UnsuccessfulFaceDeletionReasonsSchema = v.pipe(
  v.array(UnsuccessfulFaceDeletionReasonSchema),
  v.metadata({ ref: 'UnsuccessfulFaceDeletionReasons' }),
)

export type UnsuccessfulFaceDeletionReasons = v.InferOutput<
  typeof UnsuccessfulFaceDeletionReasonsSchema
>

export const UnsuccessfulFaceDeletionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceId: v.intersect([
          FaceIdSchema,
          v.pipe(v.any(), v.description(' A unique identifier assigned to the face.')),
        ]),
        UserId: v.intersect([
          UserIdSchema,
          v.pipe(
            v.any(),
            v.description(' A provided ID for the UserID. Unique within the collection. '),
          ),
        ]),
        Reasons: v.intersect([
          UnsuccessfulFaceDeletionReasonsSchema,
          v.pipe(v.any(), v.description('The reason why the deletion was unsuccessful. ')),
        ]),
      }),
    ),
    v.description(
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully deleted.',
    ),
  ),
  v.metadata({ ref: 'UnsuccessfulFaceDeletion' }),
)

export type UnsuccessfulFaceDeletion = v.InferOutput<typeof UnsuccessfulFaceDeletionSchema>

export const UnsuccessfulFaceDeletionsListSchema = v.pipe(
  v.pipe(v.array(UnsuccessfulFaceDeletionSchema), v.minLength(0), v.maxLength(4096)),
  v.metadata({ ref: 'UnsuccessfulFaceDeletionsList' }),
)

export type UnsuccessfulFaceDeletionsList = v.InferOutput<
  typeof UnsuccessfulFaceDeletionsListSchema
>

export const DeleteFacesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeletedFaces: v.intersect([
          FaceIdListSchema,
          v.pipe(
            v.any(),
            v.description('An array of strings (face IDs) of the faces that were deleted.'),
          ),
        ]),
        UnsuccessfulFaceDeletions: v.intersect([
          UnsuccessfulFaceDeletionsListSchema,
          v.pipe(v.any(), v.description("An array of any faces that weren't deleted.")),
        ]),
      }),
    ),
    v.metadata({ examples: [{ DeletedFaces: ['ff43d742-0c13-5d16-a3e8-03d3f58e980b'] }] }),
  ),
  v.metadata({ ref: 'DeleteFacesResponse' }),
)

export type DeleteFacesResponse = v.InferOutput<typeof DeleteFacesResponseSchema>

export const DeleteFacesRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('Collection from which to remove the specific faces.')),
    ]),
    FaceIds: v.intersect([
      FaceIdListSchema,
      v.pipe(v.any(), v.description('An array of face IDs to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteFacesRequest' }),
)

export type DeleteFacesRequest = v.InferOutput<typeof DeleteFacesRequestSchema>

export const ProjectStatusSchema = v.pipe(
  v.picklist(['CREATING', 'CREATED', 'DELETING']),
  v.metadata({ ref: 'ProjectStatus' }),
)

export type ProjectStatus = v.InferOutput<typeof ProjectStatusSchema>

export const DeleteProjectResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          ProjectStatusSchema,
          v.pipe(v.any(), v.description('The current status of the delete project operation.')),
        ]),
      }),
    ),
    v.metadata({ examples: [{ Status: 'DELETING' }] }),
  ),
  v.metadata({ ref: 'DeleteProjectResponse' }),
)

export type DeleteProjectResponse = v.InferOutput<typeof DeleteProjectResponseSchema>

export const DeleteProjectRequestSchema = v.pipe(
  v.object({
    ProjectArn: v.intersect([
      ProjectArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the project that you want to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteProjectRequest' }),
)

export type DeleteProjectRequest = v.InferOutput<typeof DeleteProjectRequestSchema>

export const DeleteProjectPolicyResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'DeleteProjectPolicyResponse' }),
)

export type DeleteProjectPolicyResponse = v.InferOutput<typeof DeleteProjectPolicyResponseSchema>

export const ProjectPolicyNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ProjectPolicyName' }),
)

export type ProjectPolicyName = v.InferOutput<typeof ProjectPolicyNameSchema>

export const ProjectPolicyRevisionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Fa-f]+/), v.maxCodePoints(64)),
  v.metadata({ ref: 'ProjectPolicyRevisionId' }),
)

export type ProjectPolicyRevisionId = v.InferOutput<typeof ProjectPolicyRevisionIdSchema>

export const DeleteProjectPolicyRequestSchema = v.pipe(
  v.object({
    ProjectArn: v.intersect([
      ProjectArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the project that the project policy you want to delete is attached to.',
        ),
      ),
    ]),
    PolicyName: v.intersect([
      ProjectPolicyNameSchema,
      v.pipe(v.any(), v.description('The name of the policy that you want to delete.')),
    ]),
    PolicyRevisionId: v.optional(
      v.intersect([
        ProjectPolicyRevisionIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the project policy revision that you want to delete.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteProjectPolicyRequest' }),
)

export type DeleteProjectPolicyRequest = v.InferOutput<typeof DeleteProjectPolicyRequestSchema>

export const InvalidPolicyRevisionIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPolicyRevisionIdException' }),
)

export type InvalidPolicyRevisionIdException = v.InferOutput<
  typeof InvalidPolicyRevisionIdExceptionSchema
>

export const ProjectVersionStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ProjectVersionStatus' }),
)

export type ProjectVersionStatus = v.InferOutput<typeof ProjectVersionStatusSchema>

export const DeleteProjectVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          ProjectVersionStatusSchema,
          v.pipe(v.any(), v.description('The status of the deletion operation.')),
        ]),
      }),
    ),
    v.metadata({ examples: [{ Status: 'DELETING' }] }),
  ),
  v.metadata({ ref: 'DeleteProjectVersionResponse' }),
)

export type DeleteProjectVersionResponse = v.InferOutput<typeof DeleteProjectVersionResponseSchema>

export const DeleteProjectVersionRequestSchema = v.pipe(
  v.object({
    ProjectVersionArn: v.intersect([
      ProjectVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the model version that you want to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteProjectVersionRequest' }),
)

export type DeleteProjectVersionRequest = v.InferOutput<typeof DeleteProjectVersionRequestSchema>

export const DeleteStreamProcessorResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteStreamProcessorResponse' }),
)

export type DeleteStreamProcessorResponse = v.InferOutput<
  typeof DeleteStreamProcessorResponseSchema
>

export const DeleteStreamProcessorRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StreamProcessorNameSchema,
      v.pipe(v.any(), v.description('The name of the stream processor you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteStreamProcessorRequest' }),
)

export type DeleteStreamProcessorRequest = v.InferOutput<typeof DeleteStreamProcessorRequestSchema>

export const DeleteUserResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUserResponse' }),
)

export type DeleteUserResponse = v.InferOutput<typeof DeleteUserResponseSchema>

export const DeleteUserRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of an existing collection from which the UserID needs to be deleted. ',
        ),
      ),
    ]),
    UserId: v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('ID for the UserID to be deleted. ')),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the request to <code>DeleteUser</code>. If you use the same token with multiple <code>DeleteUser </code>requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteUserRequest' }),
)

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const ULongSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'ULong' }),
)

export type ULong = v.InferOutput<typeof ULongSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const DescribeCollectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      FaceCount: v.intersect([
        ULongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of faces that are indexed into the collection. To index faces into a collection, use <a>IndexFaces</a>.',
          ),
        ),
      ]),
      FaceModelVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The version of the face model that's used by the collection for face detection.</p> <p>For more information, see Model versioning in the Amazon Rekognition Developer Guide.</p>",
          ),
        ),
      ]),
      CollectionARN: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the collection.')),
      ]),
      CreationTimestamp: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds since the Unix epoch time until the creation of the collection. The Unix epoch time is 00:00:00 Coordinated Universal Time (UTC), Thursday, 1 January 1970.',
          ),
        ),
      ]),
      UserCount: v.intersect([
        ULongSchema,
        v.pipe(
          v.any(),
          v.description('The number of UserIDs assigned to the specified colleciton.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCollectionResponse' }),
)

export type DescribeCollectionResponse = v.InferOutput<typeof DescribeCollectionResponseSchema>

export const DescribeCollectionRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('The ID of the collection to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeCollectionRequest' }),
)

export type DescribeCollectionRequest = v.InferOutput<typeof DescribeCollectionRequestSchema>

export const DatasetStatusSchema = v.pipe(
  v.picklist([
    'CREATE_IN_PROGRESS',
    'CREATE_COMPLETE',
    'CREATE_FAILED',
    'UPDATE_IN_PROGRESS',
    'UPDATE_COMPLETE',
    'UPDATE_FAILED',
    'DELETE_IN_PROGRESS',
  ]),
  v.metadata({ ref: 'DatasetStatus' }),
)

export type DatasetStatus = v.InferOutput<typeof DatasetStatusSchema>

export const StatusMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'StatusMessage' }))

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const DatasetStatusMessageCodeSchema = v.pipe(
  v.picklist(['SUCCESS', 'SERVICE_ERROR', 'CLIENT_ERROR']),
  v.metadata({ ref: 'DatasetStatusMessageCode' }),
)

export type DatasetStatusMessageCode = v.InferOutput<typeof DatasetStatusMessageCodeSchema>

export const DatasetStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LabeledEntries: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(' The total number of images in the dataset that have labels. '),
          ),
        ]),
        TotalEntries: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description(' The total number of images in the dataset. ')),
        ]),
        TotalLabels: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description(' The total number of labels declared in the dataset. ')),
        ]),
        ErrorEntries: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(' The total number of entries that contain at least one error. '),
          ),
        ]),
      }),
    ),
    v.description(
      ' Provides statistics about a dataset. For more information, see <a>DescribeDataset</a>. ',
    ),
  ),
  v.metadata({ ref: 'DatasetStats' }),
)

export type DatasetStats = v.InferOutput<typeof DatasetStatsSchema>

export const DatasetDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Unix timestamp for the time and date that the dataset was created. ',
            ),
          ),
        ]),
        LastUpdatedTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Unix timestamp for the date and time that the dataset was last updated. ',
            ),
          ),
        ]),
        Status: v.intersect([
          DatasetStatusSchema,
          v.pipe(v.any(), v.description(' The status of the dataset. ')),
        ]),
        StatusMessage: v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description(' The status message for the dataset. ')),
        ]),
        StatusMessageCode: v.intersect([
          DatasetStatusMessageCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The status message code for the dataset operation. If a service error occurs, try the API call again later. If a client error occurs, check the input parameters to the dataset API call that failed. ',
            ),
          ),
        ]),
        DatasetStats: v.intersect([
          DatasetStatsSchema,
          v.pipe(v.any(), v.description(' The status message code for the dataset. ')),
        ]),
      }),
    ),
    v.description(
      '<p> A description for a dataset. For more information, see <a>DescribeDataset</a>.</p> <p>The status fields <code>Status</code>, <code>StatusMessage</code>, and <code>StatusMessageCode</code> reflect the last operation on the dataset. </p>',
    ),
  ),
  v.metadata({ ref: 'DatasetDescription' }),
)

export type DatasetDescription = v.InferOutput<typeof DatasetDescriptionSchema>

export const DescribeDatasetResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatasetDescription: v.intersect([
          DatasetDescriptionSchema,
          v.pipe(v.any(), v.description(' The description for the dataset. ')),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeDatasetResponse' }),
)

export type DescribeDatasetResponse = v.InferOutput<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = v.pipe(
  v.object({
    DatasetArn: v.intersect([
      DatasetArnSchema,
      v.pipe(
        v.any(),
        v.description(' The Amazon Resource Name (ARN) of the dataset that you want to describe. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeDatasetRequest' }),
)

export type DescribeDatasetRequest = v.InferOutput<typeof DescribeDatasetRequestSchema>

export const InferenceUnitsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'InferenceUnits' }),
)

export type InferenceUnits = v.InferOutput<typeof InferenceUnitsSchema>

export const ValidationDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Assets: v.intersect([
          AssetsSchema,
          v.pipe(v.any(), v.description('The assets that comprise the validation data. ')),
        ]),
      }),
    ),
    v.description(
      '<p>Contains the Amazon S3 bucket location of the validation data for a model training job. </p> <p>The validation data includes error information for individual JSON Lines in the dataset. For more information, see <i>Debugging a Failed Model Training</i> in the Amazon Rekognition Custom Labels Developer Guide. </p> <p>You get the <code>ValidationData</code> object for the training dataset (<a>TrainingDataResult</a>) and the test dataset (<a>TestingDataResult</a>) by calling <a>DescribeProjectVersions</a>. </p> <p>The assets array contains a single <a>Asset</a> object. The <a>GroundTruthManifest</a> field of the Asset object contains the S3 bucket location of the validation data. </p>',
    ),
  ),
  v.metadata({ ref: 'ValidationData' }),
)

export type ValidationData = v.InferOutput<typeof ValidationDataSchema>

export const TrainingDataResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Input: v.intersect([
          TrainingDataSchema,
          v.pipe(v.any(), v.description('The training assets that you supplied for training.')),
        ]),
        Output: v.intersect([
          TrainingDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The images (assets) that were actually trained by Amazon Rekognition Custom Labels. ',
            ),
          ),
        ]),
        Validation: v.intersect([
          ValidationDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The location of the data validation manifest. The data validation manifest is created for the training dataset during model training.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Sagemaker Groundtruth format manifest files for the input, output and validation datasets that are used and created during testing.',
    ),
  ),
  v.metadata({ ref: 'TrainingDataResult' }),
)

export type TrainingDataResult = v.InferOutput<typeof TrainingDataResultSchema>

export const TestingDataResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Input: v.intersect([
          TestingDataSchema,
          v.pipe(v.any(), v.description('The testing dataset that was supplied for training.')),
        ]),
        Output: v.intersect([
          TestingDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The subset of the dataset that was actually tested. Some images (assets) might not be tested due to file formatting and other issues. ',
            ),
          ),
        ]),
        Validation: v.intersect([
          ValidationDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The location of the data validation manifest. The data validation manifest is created for the test dataset during model training.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Sagemaker Groundtruth format manifest files for the input, output and validation datasets that are used and created during testing.',
    ),
  ),
  v.metadata({ ref: 'TestingDataResult' }),
)

export type TestingDataResult = v.InferOutput<typeof TestingDataResultSchema>

export const SummarySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ S3Object: S3ObjectSchema })),
    v.description(
      '<p>The S3 bucket that contains the training summary. The training summary includes aggregated evaluation metrics for the entire testing dataset and metrics for each individual label. </p> <p>You get the training summary S3 bucket location by calling <a>DescribeProjectVersions</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'Summary' }),
)

export type Summary = v.InferOutput<typeof SummarySchema>

export const EvaluationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        F1Score: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The F1 score for the evaluation of all labels. The F1 score metric evaluates the overall precision and recall performance of the model as a single value. A higher value indicates better precision and recall performance. A lower score indicates that precision, recall, or both are performing poorly. ',
            ),
          ),
        ]),
        Summary: v.intersect([
          SummarySchema,
          v.pipe(v.any(), v.description('The S3 bucket that contains the training summary.')),
        ]),
      }),
    ),
    v.description('The evaluation results for the training of a model.'),
  ),
  v.metadata({ ref: 'EvaluationResult' }),
)

export type EvaluationResult = v.InferOutput<typeof EvaluationResultSchema>

export const ProjectVersionDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectVersionArn: v.intersect([
          ProjectVersionArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the model version. ')),
        ]),
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The Unix datetime for the date and time that training started.'),
          ),
        ]),
        MinInferenceUnits: v.intersect([
          InferenceUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum number of inference units used by the model. For more information, see <a>StartProjectVersion</a>.',
            ),
          ),
        ]),
        Status: v.intersect([
          ProjectVersionStatusSchema,
          v.pipe(v.any(), v.description('The current status of the model version.')),
        ]),
        StatusMessage: v.intersect([
          StatusMessageSchema,
          v.pipe(
            v.any(),
            v.description('A descriptive message for an error or warning that occurred.'),
          ),
        ]),
        BillableTrainingTimeInSeconds: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The duration, in seconds, that you were billed for a successful training of the model version. This value is only returned if the model version has been successfully trained.',
            ),
          ),
        ]),
        TrainingEndTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The Unix date and time that training of the model ended.'),
          ),
        ]),
        OutputConfig: v.intersect([
          OutputConfigSchema,
          v.pipe(v.any(), v.description('The location where training results are saved.')),
        ]),
        TrainingDataResult: v.intersect([
          TrainingDataResultSchema,
          v.pipe(v.any(), v.description('Contains information about the training results.')),
        ]),
        TestingDataResult: v.intersect([
          TestingDataResultSchema,
          v.pipe(v.any(), v.description('Contains information about the testing results.')),
        ]),
        EvaluationResult: v.intersect([
          EvaluationResultSchema,
          v.pipe(
            v.any(),
            v.description(
              'The training results. <code>EvaluationResult</code> is only returned if training is successful.',
            ),
          ),
        ]),
        ManifestSummary: v.intersect([
          GroundTruthManifestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The location of the summary manifest. The summary manifest provides aggregate data validation results for the training and test datasets.',
            ),
          ),
        ]),
        KmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifer for the AWS Key Management Service key (AWS KMS key) that was used to encrypt the model during training. ',
            ),
          ),
        ]),
        MaxInferenceUnits: v.intersect([
          InferenceUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of inference units Amazon Rekognition Custom Labels uses to auto-scale the model. For more information, see <a>StartProjectVersion</a>.',
            ),
          ),
        ]),
        SourceProjectVersionArn: v.intersect([
          ProjectVersionArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the model version was copied from a different project, <code>SourceProjectVersionArn</code> contains the ARN of the source model version. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('A description of a version of an Amazon Rekognition Custom Labels model.'),
  ),
  v.metadata({ ref: 'ProjectVersionDescription' }),
)

export type ProjectVersionDescription = v.InferOutput<typeof ProjectVersionDescriptionSchema>

export const ProjectVersionDescriptionsSchema = v.pipe(
  v.array(ProjectVersionDescriptionSchema),
  v.metadata({ ref: 'ProjectVersionDescriptions' }),
)

export type ProjectVersionDescriptions = v.InferOutput<typeof ProjectVersionDescriptionsSchema>

export const ExtendedPaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ExtendedPaginationToken' }),
)

export type ExtendedPaginationToken = v.InferOutput<typeof ExtendedPaginationTokenSchema>

export const DescribeProjectVersionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectVersionDescriptions: v.intersect([
          ProjectVersionDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of model descriptions. The list is sorted by the creation date and time of the model versions, latest to earliest.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          ExtendedPaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeProjectVersionsResponse' }),
)

export type DescribeProjectVersionsResponse = v.InferOutput<
  typeof DescribeProjectVersionsResponseSchema
>

export const VersionNamesSchema = v.pipe(
  v.pipe(v.array(VersionNameSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'VersionNames' }),
)

export type VersionNames = v.InferOutput<typeof VersionNamesSchema>

export const ProjectVersionsPageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ProjectVersionsPageSize' }),
)

export type ProjectVersionsPageSize = v.InferOutput<typeof ProjectVersionsPageSizeSchema>

export const DescribeProjectVersionsRequestSchema = v.pipe(
  v.object({
    ProjectArn: v.intersect([
      ProjectArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the project that contains the models you want to describe.',
        ),
      ),
    ]),
    VersionNames: v.optional(
      v.intersect([
        VersionNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of model version names that you want to describe. You can add up to 10 model version names to the list. If you don't specify a value, all model descriptions are returned. A version name is part of a model (ProjectVersion) ARN. For example, <code>my-model.2020-01-21T09.10.15</code> is the version name in the following ARN. <code>arn:aws:rekognition:us-east-1:123456789012:project/getting-started/version/<i>my-model.2020-01-21T09.10.15</i>/1234567890123</code>.",
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        ExtendedPaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        ProjectVersionsPageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeProjectVersionsRequest' }),
)

export type DescribeProjectVersionsRequest = v.InferOutput<
  typeof DescribeProjectVersionsRequestSchema
>

export const InvalidPaginationTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPaginationTokenException' }),
)

export type InvalidPaginationTokenException = v.InferOutput<
  typeof InvalidPaginationTokenExceptionSchema
>

export const DatasetMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Unix timestamp for the date and time that the dataset was created. ',
            ),
          ),
        ]),
        DatasetType: v.intersect([
          DatasetTypeSchema,
          v.pipe(v.any(), v.description(' The type of the dataset. ')),
        ]),
        DatasetArn: v.intersect([
          DatasetArnSchema,
          v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) for the dataset. ')),
        ]),
        Status: v.intersect([
          DatasetStatusSchema,
          v.pipe(v.any(), v.description(' The status for the dataset. ')),
        ]),
        StatusMessage: v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description(' The status message for the dataset. ')),
        ]),
        StatusMessageCode: v.intersect([
          DatasetStatusMessageCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The status message code for the dataset operation. If a service error occurs, try the API call again later. If a client error occurs, check the input parameters to the dataset API call that failed. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Summary information for an Amazon Rekognition Custom Labels dataset. For more information, see <a>ProjectDescription</a>. ',
    ),
  ),
  v.metadata({ ref: 'DatasetMetadata' }),
)

export type DatasetMetadata = v.InferOutput<typeof DatasetMetadataSchema>

export const DatasetMetadataListSchema = v.pipe(
  v.array(DatasetMetadataSchema),
  v.metadata({ ref: 'DatasetMetadataList' }),
)

export type DatasetMetadataList = v.InferOutput<typeof DatasetMetadataListSchema>

export const ProjectDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectArn: v.intersect([
          ProjectArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the project.')),
        ]),
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The Unix timestamp for the date and time that the project was created.'),
          ),
        ]),
        Status: v.intersect([
          ProjectStatusSchema,
          v.pipe(v.any(), v.description('The current status of the project.')),
        ]),
        Datasets: v.intersect([
          DatasetMetadataListSchema,
          v.pipe(
            v.any(),
            v.description(' Information about the training and test datasets in the project. '),
          ),
        ]),
      }),
    ),
    v.description(
      'A description of an Amazon Rekognition Custom Labels project. For more information, see <a>DescribeProjects</a>.',
    ),
  ),
  v.metadata({ ref: 'ProjectDescription' }),
)

export type ProjectDescription = v.InferOutput<typeof ProjectDescriptionSchema>

export const ProjectDescriptionsSchema = v.pipe(
  v.array(ProjectDescriptionSchema),
  v.metadata({ ref: 'ProjectDescriptions' }),
)

export type ProjectDescriptions = v.InferOutput<typeof ProjectDescriptionsSchema>

export const DescribeProjectsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectDescriptions: v.intersect([
          ProjectDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of project descriptions. The list is sorted by the date and time the projects are created.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          ExtendedPaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeProjectsResponse' }),
)

export type DescribeProjectsResponse = v.InferOutput<typeof DescribeProjectsResponseSchema>

export const ProjectsPageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ProjectsPageSize' }),
)

export type ProjectsPageSize = v.InferOutput<typeof ProjectsPageSizeSchema>

export const ProjectNamesSchema = v.pipe(
  v.pipe(v.array(ProjectNameSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'ProjectNames' }),
)

export type ProjectNames = v.InferOutput<typeof ProjectNamesSchema>

export const DescribeProjectsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        ExtendedPaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        ProjectsPageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
          ),
        ),
      ]),
      ProjectNames: v.intersect([
        ProjectNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of the projects that you want Amazon Rekognition Custom Labels to describe. If you don't specify a value, the response includes descriptions for all the projects in your AWS account.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProjectsRequest' }),
)

export type DescribeProjectsRequest = v.InferOutput<typeof DescribeProjectsRequestSchema>

export const StreamProcessorStatusSchema = v.pipe(
  v.picklist(['STOPPED', 'STARTING', 'RUNNING', 'FAILED', 'STOPPING', 'UPDATING']),
  v.metadata({ ref: 'StreamProcessorStatus' }),
)

export type StreamProcessorStatus = v.InferOutput<typeof StreamProcessorStatusSchema>

export const DescribeStreamProcessorResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StreamProcessorNameSchema,
        v.pipe(v.any(), v.description('Name of the stream processor. ')),
      ]),
      StreamProcessorArn: v.intersect([
        StreamProcessorArnSchema,
        v.pipe(v.any(), v.description('ARN of the stream processor.')),
      ]),
      Status: v.intersect([
        StreamProcessorStatusSchema,
        v.pipe(v.any(), v.description('Current status of the stream processor.')),
      ]),
      StatusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Detailed status message about the stream processor.')),
      ]),
      CreationTimestamp: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Date and time the stream processor was created')),
      ]),
      LastUpdateTimestamp: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, in Unix format, the stream processor was last updated. For example, when the stream processor moves from a running state to a failed state, or when the user starts or stops the stream processor.',
          ),
        ),
      ]),
      Input: v.intersect([
        StreamProcessorInputSchema,
        v.pipe(
          v.any(),
          v.description('Kinesis video stream that provides the source streaming video.'),
        ),
      ]),
      Output: v.intersect([
        StreamProcessorOutputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Kinesis data stream to which Amazon Rekognition Video puts the analysis results.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description('ARN of the IAM role that allows access to the stream processor.'),
        ),
      ]),
      Settings: v.intersect([
        StreamProcessorSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Input parameters used in a streaming video analyzed by a stream processor. You can use <code>FaceSearch</code> to recognize faces in a streaming video, or you can use <code>ConnectedHome</code> to detect labels.',
          ),
        ),
      ]),
      NotificationChannel: StreamProcessorNotificationChannelSchema,
      KmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The identifier for your AWS Key Management Service key (AWS KMS key). This is an optional parameter for label detection stream processors. ',
          ),
        ),
      ]),
      RegionsOfInterest: v.intersect([
        RegionsOfInterestSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. This is an optional parameter for label detection stream processors. ',
          ),
        ),
      ]),
      DataSharingPreference: v.intersect([
        StreamProcessorDataSharingPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeStreamProcessorResponse' }),
)

export type DescribeStreamProcessorResponse = v.InferOutput<
  typeof DescribeStreamProcessorResponseSchema
>

export const DescribeStreamProcessorRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StreamProcessorNameSchema,
      v.pipe(
        v.any(),
        v.description('Name of the stream processor for which you want information.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeStreamProcessorRequest' }),
)

export type DescribeStreamProcessorRequest = v.InferOutput<
  typeof DescribeStreamProcessorRequestSchema
>

export const GeometrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(
            v.any(),
            v.description(
              "An axis-aligned coarse representation of the detected item's location on the image.",
            ),
          ),
        ]),
        Polygon: v.intersect([
          PolygonSchema,
          v.pipe(
            v.any(),
            v.description(
              'Within the bounding box, a fine-grained polygon around the detected item.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about where an object (<a>DetectCustomLabels</a>) or text (<a>DetectText</a>) is located on an image.',
    ),
  ),
  v.metadata({ ref: 'Geometry' }),
)

export type Geometry = v.InferOutput<typeof GeometrySchema>

export const CustomLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the custom label.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that the model has in the detection of the custom label. The range is 0-100. A higher value indicates a higher confidence.',
            ),
          ),
        ]),
        Geometry: v.intersect([
          GeometrySchema,
          v.pipe(
            v.any(),
            v.description(
              'The location of the detected object on the image that corresponds to the custom label. Includes an axis aligned coarse bounding box surrounding the object and a finer grain polygon for more accurate spatial information.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A custom label detected in an image by a call to <a>DetectCustomLabels</a>.'),
  ),
  v.metadata({ ref: 'CustomLabel' }),
)

export type CustomLabel = v.InferOutput<typeof CustomLabelSchema>

export const CustomLabelsSchema = v.pipe(
  v.array(CustomLabelSchema),
  v.metadata({ ref: 'CustomLabels' }),
)

export type CustomLabels = v.InferOutput<typeof CustomLabelsSchema>

export const DetectCustomLabelsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CustomLabels: v.intersect([
          CustomLabelsSchema,
          v.pipe(v.any(), v.description('An array of custom labels detected in the input image.')),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          CustomLabels: [
            { Confidence: 67.56399536132812, Name: 'with_leaves' },
            { Confidence: 50.65699768066406, Name: 'without_leaves' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DetectCustomLabelsResponse' }),
)

export type DetectCustomLabelsResponse = v.InferOutput<typeof DetectCustomLabelsResponseSchema>

export const DetectCustomLabelsRequestSchema = v.pipe(
  v.object({
    ProjectVersionArn: v.intersect([
      ProjectVersionArnSchema,
      v.pipe(v.any(), v.description('The ARN of the model version that you want to use.')),
    ]),
    Image: ImageSchema,
    MaxResults: v.optional(
      v.intersect([
        UIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results you want the service to return in the response. The service returns the specified number of highest confidence labels ranked from highest confidence to lowest.',
          ),
        ),
      ]),
    ),
    MinConfidence: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the minimum confidence level for the labels to return. <code>DetectCustomLabels</code> doesn't return any labels with a confidence value that's lower than this specified value. If you specify a value of 0, <code>DetectCustomLabels</code> returns all labels, regardless of the assumed threshold applied to each label. If you don't specify a value for <code>MinConfidence</code>, <code>DetectCustomLabels</code> returns labels based on the assumed threshold of each label.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DetectCustomLabelsRequest' }),
)

export type DetectCustomLabelsRequest = v.InferOutput<typeof DetectCustomLabelsRequestSchema>

export const ResourceNotReadyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotReadyException' }),
)

export type ResourceNotReadyException = v.InferOutput<typeof ResourceNotReadyExceptionSchema>

export const AgeRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Low: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description('The lowest estimated age.')),
        ]),
        High: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description('The highest estimated age.')),
        ]),
      }),
    ),
    v.description(
      '<p>Structure containing the estimated age range, in years, for a face.</p> <p>Amazon Rekognition estimates an age range for faces detected in the input image. Estimated age ranges can overlap. A face of a 5-year-old might have an estimated range of 4-6, while the face of a 6-year-old might have an estimated range of 4-8.</p>',
    ),
  ),
  v.metadata({ ref: 'AgeRange' }),
)

export type AgeRange = v.InferOutput<typeof AgeRangeSchema>

export const EyeglassesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Boolean value that indicates whether the face is wearing eye glasses or not.',
            ),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence in the determination.')),
        ]),
      }),
    ),
    v.description(
      'Indicates whether or not the face is wearing eye glasses, and the confidence level in the determination.',
    ),
  ),
  v.metadata({ ref: 'Eyeglasses' }),
)

export type Eyeglasses = v.InferOutput<typeof EyeglassesSchema>

export const SunglassesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Boolean value that indicates whether the face is wearing sunglasses or not.',
            ),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence in the determination.')),
        ]),
      }),
    ),
    v.description(
      'Indicates whether or not the face is wearing sunglasses, and the confidence level in the determination.',
    ),
  ),
  v.metadata({ ref: 'Sunglasses' }),
)

export type Sunglasses = v.InferOutput<typeof SunglassesSchema>

export const GenderTypeSchema = v.pipe(
  v.picklist(['Male', 'Female']),
  v.metadata({ ref: 'GenderType' }),
)

export type GenderType = v.InferOutput<typeof GenderTypeSchema>

export const GenderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          GenderTypeSchema,
          v.pipe(v.any(), v.description('The predicted gender of the face.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence in the prediction.')),
        ]),
      }),
    ),
    v.description(
      "<p>The predicted gender of a detected face. </p> <p>Amazon Rekognition makes gender binary (male/female) predictions based on the physical appearance of a face in a particular image. This kind of prediction is not designed to categorize a person’s gender identity, and you shouldn't use Amazon Rekognition to make such a determination. For example, a male actor wearing a long-haired wig and earrings for a role might be predicted as female.</p> <p>Using Amazon Rekognition to make gender binary predictions is best suited for use cases where aggregate gender distribution statistics need to be analyzed without identifying specific users. For example, the percentage of female users compared to male users on a social media platform. </p> <p>We don't recommend using gender binary predictions to make decisions that impact an individual's rights, privacy, or access to services.</p>",
    ),
  ),
  v.metadata({ ref: 'Gender' }),
)

export type Gender = v.InferOutput<typeof GenderSchema>

export const BeardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Boolean value that indicates whether the face has beard or not.'),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence in the determination.')),
        ]),
      }),
    ),
    v.description(
      'Indicates whether or not the face has a beard, and the confidence level in the determination.',
    ),
  ),
  v.metadata({ ref: 'Beard' }),
)

export type Beard = v.InferOutput<typeof BeardSchema>

export const MustacheSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Boolean value that indicates whether the face has mustache or not.'),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence in the determination.')),
        ]),
      }),
    ),
    v.description(
      'Indicates whether or not the face has a mustache, and the confidence level in the determination.',
    ),
  ),
  v.metadata({ ref: 'Mustache' }),
)

export type Mustache = v.InferOutput<typeof MustacheSchema>

export const EyeOpenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Boolean value that indicates whether the eyes on the face are open.'),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence in the determination.')),
        ]),
      }),
    ),
    v.description(
      'Indicates whether or not the eyes on the face are open, and the confidence level in the determination.',
    ),
  ),
  v.metadata({ ref: 'EyeOpen' }),
)

export type EyeOpen = v.InferOutput<typeof EyeOpenSchema>

export const MouthOpenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Boolean value that indicates whether the mouth on the face is open or not.',
            ),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence in the determination.')),
        ]),
      }),
    ),
    v.description(
      'Indicates whether or not the mouth on the face is open, and the confidence level in the determination.',
    ),
  ),
  v.metadata({ ref: 'MouthOpen' }),
)

export type MouthOpen = v.InferOutput<typeof MouthOpenSchema>

export const FaceOccludedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'True if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. False if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others.',
            ),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that the service has detected the presence of a face occlusion.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> <code>FaceOccluded</code> should return "true" with a high confidence score if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. <code>FaceOccluded</code> should return "false" with a high confidence score if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others. </p> <p>You can use <code>FaceOccluded</code> to determine if an obstruction on a face negatively impacts using the image for face matching.</p>',
    ),
  ),
  v.metadata({ ref: 'FaceOccluded' }),
)

export type FaceOccluded = v.InferOutput<typeof FaceOccludedSchema>

export const EyeDirectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Yaw: v.intersect([
          DegreeSchema,
          v.pipe(v.any(), v.description('Value representing eye direction on the yaw axis.')),
        ]),
        Pitch: v.intersect([
          DegreeSchema,
          v.pipe(v.any(), v.description('Value representing eye direction on the pitch axis.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description('The confidence that the service has in its predicted eye direction.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Indicates the direction the eyes are gazing in (independent of the head pose) as determined by its pitch and yaw. ',
    ),
  ),
  v.metadata({ ref: 'EyeDirection' }),
)

export type EyeDirection = v.InferOutput<typeof EyeDirectionSchema>

export const FaceDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(v.any(), v.description('Bounding box of the face. Default attribute.')),
        ]),
        AgeRange: v.intersect([
          AgeRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated age range, in years, for the face. Low represents the lowest estimated age and High represents the highest estimated age.',
            ),
          ),
        ]),
        Smile: v.intersect([
          SmileSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not the face is smiling, and the confidence level in the determination.',
            ),
          ),
        ]),
        Eyeglasses: v.intersect([
          EyeglassesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not the face is wearing eye glasses, and the confidence level in the determination.',
            ),
          ),
        ]),
        Sunglasses: v.intersect([
          SunglassesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not the face is wearing sunglasses, and the confidence level in the determination.',
            ),
          ),
        ]),
        Gender: v.intersect([
          GenderSchema,
          v.pipe(v.any(), v.description('The predicted gender of a detected face. ')),
        ]),
        Beard: v.intersect([
          BeardSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not the face has a beard, and the confidence level in the determination.',
            ),
          ),
        ]),
        Mustache: v.intersect([
          MustacheSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not the face has a mustache, and the confidence level in the determination.',
            ),
          ),
        ]),
        EyesOpen: v.intersect([
          EyeOpenSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not the eyes on the face are open, and the confidence level in the determination.',
            ),
          ),
        ]),
        MouthOpen: v.intersect([
          MouthOpenSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not the mouth on the face is open, and the confidence level in the determination.',
            ),
          ),
        ]),
        Emotions: v.intersect([
          EmotionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The emotions that appear to be expressed on the face, and the confidence level in the determination. The API is only making a determination of the physical appearance of a person's face. It is not a determination of the person’s internal emotional state and should not be used in such a way. For example, a person pretending to have a sad face might not be sad emotionally.",
            ),
          ),
        ]),
        Landmarks: v.intersect([
          LandmarksSchema,
          v.pipe(
            v.any(),
            v.description('Indicates the location of landmarks on the face. Default attribute.'),
          ),
        ]),
        Pose: v.intersect([
          PoseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the pose of the face as determined by its pitch, roll, and yaw. Default attribute.',
            ),
          ),
        ]),
        Quality: v.intersect([
          ImageQualitySchema,
          v.pipe(
            v.any(),
            v.description('Identifies image brightness and sharpness. Default attribute.'),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'Confidence level that the bounding box contains a face (and not a different object such as a tree). Default attribute.',
            ),
          ),
        ]),
        FaceOccluded: v.intersect([
          FaceOccludedSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>FaceOccluded</code> should return "true" with a high confidence score if a detected face’s eyes, nose, and mouth are partially captured or if they are covered by masks, dark sunglasses, cell phones, hands, or other objects. <code>FaceOccluded</code> should return "false" with a high confidence score if common occurrences that do not impact face verification are detected, such as eye glasses, lightly tinted sunglasses, strands of hair, and others. ',
            ),
          ),
        ]),
        EyeDirection: v.intersect([
          EyeDirectionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the direction the eyes are gazing in, as defined by pitch and yaw.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Structure containing attributes of the face that the algorithm detected.</p> <p>A <code>FaceDetail</code> object contains either the default facial attributes or all facial attributes. The default attributes are <code>BoundingBox</code>, <code>Confidence</code>, <code>Landmarks</code>, <code>Pose</code>, and <code>Quality</code>.</p> <p> <a>GetFaceDetection</a> is the only Amazon Rekognition Video stored video operation that can return a <code>FaceDetail</code> object with all attributes. To specify which attributes to return, use the <code>FaceAttributes</code> input parameter for <a>StartFaceDetection</a>. The following Amazon Rekognition Video operations return only the default attributes. The corresponding Start operations don't have a <code>FaceAttributes</code> input parameter:</p> <ul> <li> <p>GetCelebrityRecognition</p> </li> <li> <p>GetPersonTracking</p> </li> <li> <p>GetFaceSearch</p> </li> </ul> <p>The Amazon Rekognition Image <a>DetectFaces</a> and <a>IndexFaces</a> operations can return all facial attributes. To specify which attributes to return, use the <code>Attributes</code> input parameter for <code>DetectFaces</code>. For <code>IndexFaces</code>, use the <code>DetectAttributes</code> input parameter.</p>",
    ),
  ),
  v.metadata({ ref: 'FaceDetail' }),
)

export type FaceDetail = v.InferOutput<typeof FaceDetailSchema>

export const FaceDetailListSchema = v.pipe(
  v.array(FaceDetailSchema),
  v.metadata({ ref: 'FaceDetailList' }),
)

export type FaceDetailList = v.InferOutput<typeof FaceDetailListSchema>

export const DetectFacesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceDetails: v.intersect([
          FaceDetailListSchema,
          v.pipe(v.any(), v.description('Details of each face found in the image. ')),
        ]),
        OrientationCorrection: v.intersect([
          OrientationCorrectionSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The value of <code>OrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DetectFacesResponse' }),
)

export type DetectFacesResponse = v.InferOutput<typeof DetectFacesResponseSchema>

export const AttributeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributesSchema = v.pipe(v.array(AttributeSchema), v.metadata({ ref: 'Attributes' }))

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const DetectFacesRequestSchema = v.pipe(
  v.object({
    Image: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
        ),
      ),
    ]),
    Attributes: v.optional(
      v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of facial attributes you want to be returned. A <code>DEFAULT</code> subset of facial attributes - <code>BoundingBox</code>, <code>Confidence</code>, <code>Pose</code>, <code>Quality</code>, and <code>Landmarks</code> - will always be returned. You can request for specific facial attributes (in addition to the default list) - by using [<code>"DEFAULT", "FACE_OCCLUDED"</code>] or just [<code>"FACE_OCCLUDED"</code>]. You can request for all facial attributes by using [<code>"ALL"]</code>. Requesting more attributes may increase response time.</p> <p>If you provide both, <code>["ALL", "DEFAULT"]</code>, the service uses a logical "AND" operator to determine which attributes to return (in this case, all attributes). </p> <p>Note that while the FaceOccluded and EyeDirection attributes are supported when using <code>DetectFaces</code>, they aren\'t supported when analyzing videos with <code>StartFaceDetection</code> and <code>GetFaceDetection</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DetectFacesRequest' }),
)

export type DetectFacesRequest = v.InferOutput<typeof DetectFacesRequestSchema>

export const DominantColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Red: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description('The Red RGB value for a dominant color.')),
        ]),
        Blue: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description('The Blue RGB value for a dominant color.')),
        ]),
        Green: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description('The Green RGB value for a dominant color.')),
        ]),
        HexCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Hex code equivalent of the RGB values for a dominant color.'),
          ),
        ]),
        CSSColor: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The CSS color name of a dominant color.')),
        ]),
        SimplifiedColor: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('One of 12 simplified color names applied to a dominant color.'),
          ),
        ]),
        PixelPercent: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description('The percentage of image pixels that have a given dominant color.'),
          ),
        ]),
      }),
    ),
    v.description('A description of the dominant colors in an image.'),
  ),
  v.metadata({ ref: 'DominantColor' }),
)

export type DominantColor = v.InferOutput<typeof DominantColorSchema>

export const DominantColorsSchema = v.pipe(
  v.array(DominantColorSchema),
  v.metadata({ ref: 'DominantColors' }),
)

export type DominantColors = v.InferOutput<typeof DominantColorsSchema>

export const InstanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(v.any(), v.description('The position of the label instance on the image.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that Amazon Rekognition has in the accuracy of the bounding box.',
            ),
          ),
        ]),
        DominantColors: v.intersect([
          DominantColorsSchema,
          v.pipe(
            v.any(),
            v.description('The dominant colors found in an individual instance of a label.'),
          ),
        ]),
      }),
    ),
    v.description(
      'An instance of a label returned by Amazon Rekognition Image (<a>DetectLabels</a>) or by Amazon Rekognition Video (<a>GetLabelDetection</a>).',
    ),
  ),
  v.metadata({ ref: 'Instance' }),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const InstancesSchema = v.pipe(v.array(InstanceSchema), v.metadata({ ref: 'Instances' }))

export type Instances = v.InferOutput<typeof InstancesSchema>

export const ParentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the parent label.')),
        ]),
      }),
    ),
    v.description('A parent label for a label. A label can have 0, 1, or more parents. '),
  ),
  v.metadata({ ref: 'Parent' }),
)

export type Parent = v.InferOutput<typeof ParentSchema>

export const ParentsSchema = v.pipe(v.array(ParentSchema), v.metadata({ ref: 'Parents' }))

export type Parents = v.InferOutput<typeof ParentsSchema>

export const LabelAliasSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of an alias for a given label.')),
        ]),
      }),
    ),
    v.description('A potential alias of for a given label.'),
  ),
  v.metadata({ ref: 'LabelAlias' }),
)

export type LabelAlias = v.InferOutput<typeof LabelAliasSchema>

export const LabelAliasesSchema = v.pipe(
  v.array(LabelAliasSchema),
  v.metadata({ ref: 'LabelAliases' }),
)

export type LabelAliases = v.InferOutput<typeof LabelAliasesSchema>

export const LabelCategorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of a category that applies to a given label.')),
        ]),
      }),
    ),
    v.description('The category that applies to a given label.'),
  ),
  v.metadata({ ref: 'LabelCategory' }),
)

export type LabelCategory = v.InferOutput<typeof LabelCategorySchema>

export const LabelCategoriesSchema = v.pipe(
  v.array(LabelCategorySchema),
  v.metadata({ ref: 'LabelCategories' }),
)

export type LabelCategories = v.InferOutput<typeof LabelCategoriesSchema>

export const LabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name (label) of the object or scene.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description('Level of confidence.')),
        ]),
        Instances: v.intersect([
          InstancesSchema,
          v.pipe(
            v.any(),
            v.description(
              'If <code>Label</code> represents an object, <code>Instances</code> contains the bounding boxes for each instance of the detected object. Bounding boxes are returned for common object labels such as people, cars, furniture, apparel or pets.',
            ),
          ),
        ]),
        Parents: v.intersect([
          ParentsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The parent labels for a label. The response includes all ancestor labels.',
            ),
          ),
        ]),
        Aliases: v.intersect([
          LabelAliasesSchema,
          v.pipe(v.any(), v.description('A list of potential aliases for a given label.')),
        ]),
        Categories: v.intersect([
          LabelCategoriesSchema,
          v.pipe(v.any(), v.description('A list of the categories associated with a given label.')),
        ]),
      }),
    ),
    v.description(
      '<p>Structure containing details about the detected label, including the name, detected instances, parent labels, and level of confidence.</p> <p> </p>',
    ),
  ),
  v.metadata({ ref: 'Label' }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const LabelsSchema = v.pipe(v.array(LabelSchema), v.metadata({ ref: 'Labels' }))

export type Labels = v.InferOutput<typeof LabelsSchema>

export const DetectLabelsImageQualitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Brightness: v.intersect([
          FloatSchema,
          v.pipe(
            v.any(),
            v.description('The brightness of an image provided for label detection.'),
          ),
        ]),
        Sharpness: v.intersect([
          FloatSchema,
          v.pipe(v.any(), v.description('The sharpness of an image provided for label detection.')),
        ]),
        Contrast: v.intersect([
          FloatSchema,
          v.pipe(v.any(), v.description('The contrast of an image provided for label detection.')),
        ]),
      }),
    ),
    v.description(
      'The quality of an image provided for label detection, with regard to brightness, sharpness, and contrast.',
    ),
  ),
  v.metadata({ ref: 'DetectLabelsImageQuality' }),
)

export type DetectLabelsImageQuality = v.InferOutput<typeof DetectLabelsImageQualitySchema>

export const DetectLabelsImageForegroundSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Quality: v.intersect([
          DetectLabelsImageQualitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The quality of the image foreground as defined by brightness and sharpness.',
            ),
          ),
        ]),
        DominantColors: v.intersect([
          DominantColorsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The dominant colors found in the foreground of an image, defined with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
            ),
          ),
        ]),
      }),
    ),
    v.description('The foreground of the image with regard to image quality and dominant colors.'),
  ),
  v.metadata({ ref: 'DetectLabelsImageForeground' }),
)

export type DetectLabelsImageForeground = v.InferOutput<typeof DetectLabelsImageForegroundSchema>

export const DetectLabelsImageBackgroundSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Quality: v.intersect([
          DetectLabelsImageQualitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The quality of the image background as defined by brightness and sharpness.',
            ),
          ),
        ]),
        DominantColors: v.intersect([
          DominantColorsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The dominant colors found in the background of an image, defined with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
            ),
          ),
        ]),
      }),
    ),
    v.description('The background of the image with regard to image quality and dominant colors.'),
  ),
  v.metadata({ ref: 'DetectLabelsImageBackground' }),
)

export type DetectLabelsImageBackground = v.InferOutput<typeof DetectLabelsImageBackgroundSchema>

export const DetectLabelsImagePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Quality: v.intersect([
          DetectLabelsImageQualitySchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the quality of the image foreground as defined by brightness, sharpness, and contrast. The higher the value the greater the brightness, sharpness, and contrast respectively.',
            ),
          ),
        ]),
        DominantColors: v.intersect([
          DominantColorsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the dominant colors found in an image, described with RGB values, CSS color name, simplified color name, and PixelPercentage (the percentage of image pixels that have a particular color).',
            ),
          ),
        ]),
        Foreground: v.intersect([
          DetectLabelsImageForegroundSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the properties of an image’s foreground, including the foreground’s quality and dominant colors, including the quality and dominant colors of the image.',
            ),
          ),
        ]),
        Background: v.intersect([
          DetectLabelsImageBackgroundSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the properties of an image’s background, including the background’s quality and dominant colors, including the quality and dominant colors of the image.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the quality and dominant colors of an input image. Quality and color information is returned for the entire image, foreground, and background.',
    ),
  ),
  v.metadata({ ref: 'DetectLabelsImageProperties' }),
)

export type DetectLabelsImageProperties = v.InferOutput<typeof DetectLabelsImagePropertiesSchema>

export const DetectLabelsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Labels: v.intersect([
          LabelsSchema,
          v.pipe(
            v.any(),
            v.description('An array of labels for the real-world objects detected. '),
          ),
        ]),
        OrientationCorrection: v.intersect([
          OrientationCorrectionSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The value of <code>OrientationCorrection</code> is always null.</p> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction. The bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata.</p> <p>Amazon Rekognition doesn’t perform image correction for images in .png format and .jpeg images without orientation information in the image Exif metadata. The bounding box coordinates aren't translated and represent the object locations before the image is rotated. </p>",
            ),
          ),
        ]),
        LabelModelVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Version number of the label detection model that was used to detect labels.',
            ),
          ),
        ]),
        ImageProperties: v.intersect([
          DetectLabelsImagePropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the properties of the input image, such as brightness, sharpness, contrast, and dominant colors.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          Labels: [
            { Confidence: 99.25072479248047, Name: 'People' },
            { Confidence: 99.25074005126953, Name: 'Person' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DetectLabelsResponse' }),
)

export type DetectLabelsResponse = v.InferOutput<typeof DetectLabelsResponseSchema>

export const DetectLabelsFeatureNameSchema = v.pipe(
  v.picklist(['GENERAL_LABELS', 'IMAGE_PROPERTIES']),
  v.metadata({ ref: 'DetectLabelsFeatureName' }),
)

export type DetectLabelsFeatureName = v.InferOutput<typeof DetectLabelsFeatureNameSchema>

export const DetectLabelsFeatureListSchema = v.pipe(
  v.pipe(v.array(DetectLabelsFeatureNameSchema), v.minLength(0), v.maxLength(2)),
  v.metadata({ ref: 'DetectLabelsFeatureList' }),
)

export type DetectLabelsFeatureList = v.InferOutput<typeof DetectLabelsFeatureListSchema>

export const GeneralLabelsFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z0-9àâèçñó'-_(). ]*/), v.minCodePoints(0), v.maxCodePoints(50)),
  v.metadata({ ref: 'GeneralLabelsFilterValue' }),
)

export type GeneralLabelsFilterValue = v.InferOutput<typeof GeneralLabelsFilterValueSchema>

export const GeneralLabelsFilterListSchema = v.pipe(
  v.pipe(v.array(GeneralLabelsFilterValueSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'GeneralLabelsFilterList' }),
)

export type GeneralLabelsFilterList = v.InferOutput<typeof GeneralLabelsFilterListSchema>

export const GeneralLabelsSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LabelInclusionFilters: v.intersect([
          GeneralLabelsFilterListSchema,
          v.pipe(
            v.any(),
            v.description('The labels that should be included in the return from DetectLabels.'),
          ),
        ]),
        LabelExclusionFilters: v.intersect([
          GeneralLabelsFilterListSchema,
          v.pipe(
            v.any(),
            v.description('The labels that should be excluded from the return from DetectLabels.'),
          ),
        ]),
        LabelCategoryInclusionFilters: v.intersect([
          GeneralLabelsFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The label categories that should be included in the return from DetectLabels.',
            ),
          ),
        ]),
        LabelCategoryExclusionFilters: v.intersect([
          GeneralLabelsFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The label categories that should be excluded from the return from DetectLabels.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains filters for the object labels returned by DetectLabels. Filters can be inclusive, exclusive, or a combination of both and can be applied to individual labels or entire label categories. To see a list of label categories, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/labels.html">Detecting Labels</a>.',
    ),
  ),
  v.metadata({ ref: 'GeneralLabelsSettings' }),
)

export type GeneralLabelsSettings = v.InferOutput<typeof GeneralLabelsSettingsSchema>

export const DetectLabelsMaxDominantColorsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
  v.metadata({ ref: 'DetectLabelsMaxDominantColors' }),
)

export type DetectLabelsMaxDominantColors = v.InferOutput<
  typeof DetectLabelsMaxDominantColorsSchema
>

export const DetectLabelsImagePropertiesSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MaxDominantColors: v.intersect([
          DetectLabelsMaxDominantColorsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of dominant colors to return when detecting labels in an image. The default value is 10.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Settings for the IMAGE_PROPERTIES feature type.'),
  ),
  v.metadata({ ref: 'DetectLabelsImagePropertiesSettings' }),
)

export type DetectLabelsImagePropertiesSettings = v.InferOutput<
  typeof DetectLabelsImagePropertiesSettingsSchema
>

export const DetectLabelsSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        GeneralLabels: v.intersect([
          GeneralLabelsSettingsSchema,
          v.pipe(v.any(), v.description('Contains the specified filters for GENERAL_LABELS.')),
        ]),
        ImageProperties: v.intersect([
          DetectLabelsImagePropertiesSettingsSchema,
          v.pipe(
            v.any(),
            v.description('Contains the chosen number of maximum dominant colors in an image.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Settings for the DetectLabels request. Settings can include filters for both GENERAL_LABELS and IMAGE_PROPERTIES. GENERAL_LABELS filters can be inclusive or exclusive and applied to individual labels or label categories. IMAGE_PROPERTIES filters allow specification of a maximum number of dominant colors.',
    ),
  ),
  v.metadata({ ref: 'DetectLabelsSettings' }),
)

export type DetectLabelsSettings = v.InferOutput<typeof DetectLabelsSettingsSchema>

export const DetectLabelsRequestSchema = v.pipe(
  v.object({
    Image: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing image bytes is not supported. Images stored in an S3 Bucket do not need to be base64-encoded.</p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
        ),
      ),
    ]),
    MaxLabels: v.optional(
      v.intersect([
        UIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of labels you want the service to return in the response. The service returns the specified number of highest confidence labels. Only valid when GENERAL_LABELS is specified as a feature type in the Feature input parameter.',
          ),
        ),
      ]),
    ),
    MinConfidence: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the minimum confidence level for the labels to return. Amazon Rekognition doesn't return any labels with confidence lower than this specified value.</p> <p>If <code>MinConfidence</code> is not specified, the operation returns labels with a confidence values greater than or equal to 55 percent. Only valid when GENERAL_LABELS is specified as a feature type in the Feature input parameter.</p>",
          ),
        ),
      ]),
    ),
    Features: v.optional(
      v.intersect([
        DetectLabelsFeatureListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the types of analysis to perform. Specifying GENERAL_LABELS uses the label detection feature, while specifying IMAGE_PROPERTIES returns information regarding image color and quality. If no option is specified GENERAL_LABELS is used by default.',
          ),
        ),
      ]),
    ),
    Settings: v.optional(
      v.intersect([
        DetectLabelsSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the filters to be applied to returned detected labels and image properties. Specified filters can be inclusive, exclusive, or a combination of both. Filters can be used for individual labels or label categories. The exact label names or label categories must be supplied. For a full list of labels and label categories, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/labels.html">Detecting labels</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DetectLabelsRequest' }),
)

export type DetectLabelsRequest = v.InferOutput<typeof DetectLabelsRequestSchema>

export const ModerationLabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies the confidence that Amazon Rekognition has that the label has been correctly identified.</p> <p>If you don't specify the <code>MinConfidence</code> parameter in the call to <code>DetectModerationLabels</code>, the operation returns labels with a confidence value greater than or equal to 50 percent.</p>",
            ),
          ),
        ]),
        Name: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The label name for the type of unsafe content detected in the image.'),
          ),
        ]),
        ParentName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name for the parent label. Labels at the top level of the hierarchy have the parent label <code>""</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides information about a single type of inappropriate, unwanted, or offensive content found in an image or video. Each type of moderated content has a label within a hierarchical taxonomy. For more information, see Content moderation in the Amazon Rekognition Developer Guide.',
    ),
  ),
  v.metadata({ ref: 'ModerationLabel' }),
)

export type ModerationLabel = v.InferOutput<typeof ModerationLabelSchema>

export const ModerationLabelsSchema = v.pipe(
  v.array(ModerationLabelSchema),
  v.metadata({ ref: 'ModerationLabels' }),
)

export type ModerationLabels = v.InferOutput<typeof ModerationLabelsSchema>

export const HumanLoopArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'HumanLoopArn' }),
)

export type HumanLoopArn = v.InferOutput<typeof HumanLoopArnSchema>

export const HumanLoopActivationReasonSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'HumanLoopActivationReason' }),
)

export type HumanLoopActivationReason = v.InferOutput<typeof HumanLoopActivationReasonSchema>

export const HumanLoopActivationReasonsSchema = v.pipe(
  v.pipe(v.array(HumanLoopActivationReasonSchema), v.minLength(1)),
  v.metadata({ ref: 'HumanLoopActivationReasons' }),
)

export type HumanLoopActivationReasons = v.InferOutput<typeof HumanLoopActivationReasonsSchema>

export const HumanLoopActivationConditionsEvaluationResultsSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(10240)),
  v.metadata({ ref: 'HumanLoopActivationConditionsEvaluationResults' }),
)

export type HumanLoopActivationConditionsEvaluationResults = v.InferOutput<
  typeof HumanLoopActivationConditionsEvaluationResultsSchema
>

export const HumanLoopActivationOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HumanLoopArn: v.intersect([
          HumanLoopArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the HumanLoop created.'),
          ),
        ]),
        HumanLoopActivationReasons: v.intersect([
          HumanLoopActivationReasonsSchema,
          v.pipe(v.any(), v.description('Shows if and why human review was needed.')),
        ]),
        HumanLoopActivationConditionsEvaluationResults: v.intersect([
          HumanLoopActivationConditionsEvaluationResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Shows the result of condition evaluations, including those conditions which activated a human review.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Shows the results of the human in the loop evaluation. If there is no HumanLoopArn, the input did not trigger human review.',
    ),
  ),
  v.metadata({ ref: 'HumanLoopActivationOutput' }),
)

export type HumanLoopActivationOutput = v.InferOutput<typeof HumanLoopActivationOutputSchema>

export const DetectModerationLabelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ModerationLabels: v.intersect([
        ModerationLabelsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Array of detected Moderation labels and the time, in milliseconds from the start of the video, they were detected.',
          ),
        ),
      ]),
      ModerationModelVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Version number of the moderation detection model that was used to detect unsafe content.',
          ),
        ),
      ]),
      HumanLoopActivationOutput: v.intersect([
        HumanLoopActivationOutputSchema,
        v.pipe(v.any(), v.description('Shows the results of the human in the loop evaluation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DetectModerationLabelsResponse' }),
)

export type DetectModerationLabelsResponse = v.InferOutput<
  typeof DetectModerationLabelsResponseSchema
>

export const HumanLoopNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z0-9](-*[a-z0-9])*/), v.minCodePoints(1), v.maxCodePoints(63)),
  v.metadata({ ref: 'HumanLoopName' }),
)

export type HumanLoopName = v.InferOutput<typeof HumanLoopNameSchema>

export const FlowDefinitionArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'FlowDefinitionArn' }),
)

export type FlowDefinitionArn = v.InferOutput<typeof FlowDefinitionArnSchema>

export const ContentClassifierSchema = v.pipe(
  v.picklist(['FreeOfPersonallyIdentifiableInformation', 'FreeOfAdultContent']),
  v.metadata({ ref: 'ContentClassifier' }),
)

export type ContentClassifier = v.InferOutput<typeof ContentClassifierSchema>

export const ContentClassifiersSchema = v.pipe(
  v.pipe(v.array(ContentClassifierSchema), v.maxLength(256)),
  v.metadata({ ref: 'ContentClassifiers' }),
)

export type ContentClassifiers = v.InferOutput<typeof ContentClassifiersSchema>

export const HumanLoopDataAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ContentClassifiers: v.intersect([
          ContentClassifiersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets whether the input image is free of personally identifiable information.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Allows you to set attributes of the image. Currently, you can declare an image as free of personally identifiable information.',
    ),
  ),
  v.metadata({ ref: 'HumanLoopDataAttributes' }),
)

export type HumanLoopDataAttributes = v.InferOutput<typeof HumanLoopDataAttributesSchema>

export const HumanLoopConfigSchema = v.pipe(
  v.pipe(
    v.object({
      HumanLoopName: v.intersect([
        HumanLoopNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the human review used for this image. This should be kept unique within a region.',
          ),
        ),
      ]),
      FlowDefinitionArn: v.intersect([
        FlowDefinitionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the flow definition. You can create a flow definition by using the Amazon Sagemaker <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/API_CreateFlowDefinition.html">CreateFlowDefinition</a> Operation. ',
          ),
        ),
      ]),
      DataAttributes: v.optional(
        v.intersect([
          HumanLoopDataAttributesSchema,
          v.pipe(v.any(), v.description('Sets attributes of the input data.')),
        ]),
      ),
    }),
    v.description(
      'Sets up the flow definition the image will be sent to if one of the conditions is met. You can also set certain attributes of the image before review.',
    ),
  ),
  v.metadata({ ref: 'HumanLoopConfig' }),
)

export type HumanLoopConfig = v.InferOutput<typeof HumanLoopConfigSchema>

export const DetectModerationLabelsRequestSchema = v.pipe(
  v.object({
    Image: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
        ),
      ),
    ]),
    MinConfidence: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the minimum confidence level for the labels to return. Amazon Rekognition doesn't return any labels with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinConfidence</code>, the operation returns labels with confidence values greater than or equal to 50 percent.</p>",
          ),
        ),
      ]),
    ),
    HumanLoopConfig: v.optional(
      v.intersect([
        HumanLoopConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets up the configuration for human evaluation, including the FlowDefinition the image will be sent to.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DetectModerationLabelsRequest' }),
)

export type DetectModerationLabelsRequest = v.InferOutput<
  typeof DetectModerationLabelsRequestSchema
>

export const HumanLoopQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'HumanLoopQuotaExceededException' }),
)

export type HumanLoopQuotaExceededException = v.InferOutput<
  typeof HumanLoopQuotaExceededExceptionSchema
>

export const BodyPartSchema = v.pipe(
  v.picklist(['FACE', 'HEAD', 'LEFT_HAND', 'RIGHT_HAND']),
  v.metadata({ ref: 'BodyPart' }),
)

export type BodyPart = v.InferOutput<typeof BodyPartSchema>

export const ProtectiveEquipmentTypeSchema = v.pipe(
  v.picklist(['FACE_COVER', 'HAND_COVER', 'HEAD_COVER']),
  v.metadata({ ref: 'ProtectiveEquipmentType' }),
)

export type ProtectiveEquipmentType = v.InferOutput<typeof ProtectiveEquipmentTypeSchema>

export const CoversBodyPartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that Amazon Rekognition has in the value of <code>Value</code>.',
            ),
          ),
        ]),
        Value: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('True if the PPE covers the corresponding body part, otherwise false.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about an item of Personal Protective Equipment covering a corresponding body part. For more information, see <a>DetectProtectiveEquipment</a>.',
    ),
  ),
  v.metadata({ ref: 'CoversBodyPart' }),
)

export type CoversBodyPart = v.InferOutput<typeof CoversBodyPartSchema>

export const EquipmentDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(v.any(), v.description('A bounding box surrounding the item of detected PPE.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that Amazon Rekognition has that the bounding box (<code>BoundingBox</code>) contains an item of PPE.',
            ),
          ),
        ]),
        Type: v.intersect([
          ProtectiveEquipmentTypeSchema,
          v.pipe(v.any(), v.description('The type of detected PPE.')),
        ]),
        CoversBodyPart: v.intersect([
          CoversBodyPartSchema,
          v.pipe(
            v.any(),
            v.description('Information about the body part covered by the detected PPE.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about an item of Personal Protective Equipment (PPE) detected by <a>DetectProtectiveEquipment</a>. For more information, see <a>DetectProtectiveEquipment</a>.',
    ),
  ),
  v.metadata({ ref: 'EquipmentDetection' }),
)

export type EquipmentDetection = v.InferOutput<typeof EquipmentDetectionSchema>

export const EquipmentDetectionsSchema = v.pipe(
  v.array(EquipmentDetectionSchema),
  v.metadata({ ref: 'EquipmentDetections' }),
)

export type EquipmentDetections = v.InferOutput<typeof EquipmentDetectionsSchema>

export const ProtectiveEquipmentBodyPartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          BodyPartSchema,
          v.pipe(v.any(), v.description('The detected body part.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that Amazon Rekognition has in the detection accuracy of the detected body part. ',
            ),
          ),
        ]),
        EquipmentDetections: v.intersect([
          EquipmentDetectionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of Personal Protective Equipment items detected around a body part.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a body part detected by <a>DetectProtectiveEquipment</a> that contains PPE. An array of <code>ProtectiveEquipmentBodyPart</code> objects is returned for each person detected by <code>DetectProtectiveEquipment</code>. ',
    ),
  ),
  v.metadata({ ref: 'ProtectiveEquipmentBodyPart' }),
)

export type ProtectiveEquipmentBodyPart = v.InferOutput<typeof ProtectiveEquipmentBodyPartSchema>

export const BodyPartsSchema = v.pipe(
  v.array(ProtectiveEquipmentBodyPartSchema),
  v.metadata({ ref: 'BodyParts' }),
)

export type BodyParts = v.InferOutput<typeof BodyPartsSchema>

export const ProtectiveEquipmentPersonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BodyParts: v.intersect([
          BodyPartsSchema,
          v.pipe(
            v.any(),
            v.description(
              "An array of body parts detected on a person's body (including body parts without PPE). ",
            ),
          ),
        ]),
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(v.any(), v.description('A bounding box around the detected person.')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that Amazon Rekognition has that the bounding box contains a person.',
            ),
          ),
        ]),
        Id: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the detected person. The identifier is only unique for a single call to <code>DetectProtectiveEquipment</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A person detected by a call to <a>DetectProtectiveEquipment</a>. The API returns all persons detected in the input image in an array of <code>ProtectiveEquipmentPerson</code> objects.',
    ),
  ),
  v.metadata({ ref: 'ProtectiveEquipmentPerson' }),
)

export type ProtectiveEquipmentPerson = v.InferOutput<typeof ProtectiveEquipmentPersonSchema>

export const ProtectiveEquipmentPersonsSchema = v.pipe(
  v.array(ProtectiveEquipmentPersonSchema),
  v.metadata({ ref: 'ProtectiveEquipmentPersons' }),
)

export type ProtectiveEquipmentPersons = v.InferOutput<typeof ProtectiveEquipmentPersonsSchema>

export const ProtectiveEquipmentPersonIdsSchema = v.pipe(
  v.array(UIntegerSchema),
  v.metadata({ ref: 'ProtectiveEquipmentPersonIds' }),
)

export type ProtectiveEquipmentPersonIds = v.InferOutput<typeof ProtectiveEquipmentPersonIdsSchema>

export const ProtectiveEquipmentSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PersonsWithRequiredEquipment: v.intersect([
          ProtectiveEquipmentPersonIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of IDs for persons who are wearing detected personal protective equipment. ',
            ),
          ),
        ]),
        PersonsWithoutRequiredEquipment: v.intersect([
          ProtectiveEquipmentPersonIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of IDs for persons who are not wearing all of the types of PPE specified in the <code>RequiredEquipmentTypes</code> field of the detected personal protective equipment. ',
            ),
          ),
        ]),
        PersonsIndeterminate: v.intersect([
          ProtectiveEquipmentPersonIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of IDs for persons where it was not possible to determine if they are wearing personal protective equipment. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Summary information for required items of personal protective equipment (PPE) detected on persons by a call to <a>DetectProtectiveEquipment</a>. You specify the required type of PPE in the <code>SummarizationAttributes</code> (<a>ProtectiveEquipmentSummarizationAttributes</a>) input parameter. The summary includes which persons were detected wearing the required personal protective equipment (<code>PersonsWithRequiredEquipment</code>), which persons were detected as not wearing the required PPE (<code>PersonsWithoutRequiredEquipment</code>), and the persons in which a determination could not be made (<code>PersonsIndeterminate</code>).</p> <p>To get a total for each category, use the size of the field array. For example, to find out how many people were detected as wearing the specified PPE, use the size of the <code>PersonsWithRequiredEquipment</code> array. If you want to find out more about a person, such as the location (<a>BoundingBox</a>) of the person on the image, use the person ID in each array element. Each person ID matches the ID field of a <a>ProtectiveEquipmentPerson</a> object returned in the <code>Persons</code> array by <code>DetectProtectiveEquipment</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'ProtectiveEquipmentSummary' }),
)

export type ProtectiveEquipmentSummary = v.InferOutput<typeof ProtectiveEquipmentSummarySchema>

export const DetectProtectiveEquipmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      ProtectiveEquipmentModelVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the PPE detection model used to detect PPE in the image.',
          ),
        ),
      ]),
      Persons: v.intersect([
        ProtectiveEquipmentPersonsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of persons detected in the image (including persons not wearing PPE).',
          ),
        ),
      ]),
      Summary: v.intersect([
        ProtectiveEquipmentSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Summary information for the types of PPE specified in the <code>SummarizationAttributes</code> input parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DetectProtectiveEquipmentResponse' }),
)

export type DetectProtectiveEquipmentResponse = v.InferOutput<
  typeof DetectProtectiveEquipmentResponseSchema
>

export const ProtectiveEquipmentTypesSchema = v.pipe(
  v.array(ProtectiveEquipmentTypeSchema),
  v.metadata({ ref: 'ProtectiveEquipmentTypes' }),
)

export type ProtectiveEquipmentTypes = v.InferOutput<typeof ProtectiveEquipmentTypesSchema>

export const ProtectiveEquipmentSummarizationAttributesSchema = v.pipe(
  v.pipe(
    v.object({
      MinConfidence: v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The minimum confidence level for which you want summary information. The confidence level applies to person detection, body part detection, equipment detection, and body part coverage. Amazon Rekognition doesn't return summary information with a confidence than this specified value. There isn't a default value.</p> <p>Specify a <code>MinConfidence</code> value that is between 50-100% as <code>DetectProtectiveEquipment</code> returns predictions only where the detection confidence is between 50% - 100%. If you specify a value that is less than 50%, the results are the same specifying a value of 50%.</p> <p> </p>",
          ),
        ),
      ]),
      RequiredEquipmentTypes: v.intersect([
        ProtectiveEquipmentTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of personal protective equipment types for which you want summary information. If a person is detected wearing a required requipment type, the person's ID is added to the <code>PersonsWithRequiredEquipment</code> array field returned in <a>ProtectiveEquipmentSummary</a> by <code>DetectProtectiveEquipment</code>. ",
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies summary attributes to return from a call to <a>DetectProtectiveEquipment</a>. You can specify which types of PPE to summarize. You can also specify a minimum confidence value for detections. Summary information is returned in the <code>Summary</code> (<a>ProtectiveEquipmentSummary</a>) field of the response from <code>DetectProtectiveEquipment</code>. The summary includes which persons in an image were detected wearing the requested types of person protective equipment (PPE), which persons were detected as not wearing PPE, and the persons in which a determination could not be made. For more information, see <a>ProtectiveEquipmentSummary</a>.',
    ),
  ),
  v.metadata({ ref: 'ProtectiveEquipmentSummarizationAttributes' }),
)

export type ProtectiveEquipmentSummarizationAttributes = v.InferOutput<
  typeof ProtectiveEquipmentSummarizationAttributesSchema
>

export const DetectProtectiveEquipmentRequestSchema = v.pipe(
  v.object({
    Image: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The image in which you want to detect PPE on detected persons. The image can be passed as image bytes or you can reference an image stored in an Amazon S3 bucket. ',
        ),
      ),
    ]),
    SummarizationAttributes: v.optional(
      v.intersect([
        ProtectiveEquipmentSummarizationAttributesSchema,
        v.pipe(v.any(), v.description('An array of PPE types that you want to summarize.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DetectProtectiveEquipmentRequest' }),
)

export type DetectProtectiveEquipmentRequest = v.InferOutput<
  typeof DetectProtectiveEquipmentRequestSchema
>

export const TextTypesSchema = v.pipe(
  v.picklist(['LINE', 'WORD']),
  v.metadata({ ref: 'TextTypes' }),
)

export type TextTypes = v.InferOutput<typeof TextTypesSchema>

export const TextDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DetectedText: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The word or line of text recognized by Amazon Rekognition. '),
          ),
        ]),
        Type: v.intersect([
          TextTypesSchema,
          v.pipe(v.any(), v.description('The type of text that was detected.')),
        ]),
        Id: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the detected text. The identifier is only unique for a single call to <code>DetectText</code>. ',
            ),
          ),
        ]),
        ParentId: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Parent identifier for the detected text identified by the value of <code>ID</code>. If the type of detected text is <code>LINE</code>, the value of <code>ParentId</code> is <code>Null</code>. ',
            ),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that Amazon Rekognition has in the accuracy of the detected text and the accuracy of the geometry points around the detected text.',
            ),
          ),
        ]),
        Geometry: v.intersect([
          GeometrySchema,
          v.pipe(
            v.any(),
            v.description(
              'The location of the detected text on the image. Includes an axis aligned coarse bounding box surrounding the text and a finer grain polygon for more accurate spatial information.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Information about a word or line of text detected by <a>DetectText</a>.</p> <p>The <code>DetectedText</code> field contains the text that Amazon Rekognition detected in the image. </p> <p>Every word and line has an identifier (<code>Id</code>). Each word belongs to a line and has a parent identifier (<code>ParentId</code>) that identifies the line of text in which the word appears. The word <code>Id</code> is also an index for the word within a line of words. </p> <p>For more information, see Detecting text in the Amazon Rekognition Developer Guide.</p>',
    ),
  ),
  v.metadata({ ref: 'TextDetection' }),
)

export type TextDetection = v.InferOutput<typeof TextDetectionSchema>

export const TextDetectionListSchema = v.pipe(
  v.array(TextDetectionSchema),
  v.metadata({ ref: 'TextDetectionList' }),
)

export type TextDetectionList = v.InferOutput<typeof TextDetectionListSchema>

export const DetectTextResponseSchema = v.pipe(
  v.partial(
    v.object({
      TextDetections: v.intersect([
        TextDetectionListSchema,
        v.pipe(v.any(), v.description('An array of text that was detected in the input image.')),
      ]),
      TextModelVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The model version used to detect text.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DetectTextResponse' }),
)

export type DetectTextResponse = v.InferOutput<typeof DetectTextResponseSchema>

export const BoundingBoxHeightSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
    v.maxValue(1),
  ),
  v.metadata({ ref: 'BoundingBoxHeight' }),
)

export type BoundingBoxHeight = v.InferOutput<typeof BoundingBoxHeightSchema>

export const BoundingBoxWidthSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
    v.maxValue(1),
  ),
  v.metadata({ ref: 'BoundingBoxWidth' }),
)

export type BoundingBoxWidth = v.InferOutput<typeof BoundingBoxWidthSchema>

export const DetectionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MinConfidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets the confidence of word detection. Words with detection confidence below this will be excluded from the result. Values should be between 0 and 100. The default MinConfidence is 80.',
            ),
          ),
        ]),
        MinBoundingBoxHeight: v.intersect([
          BoundingBoxHeightSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets the minimum height of the word bounding box. Words with bounding box heights lesser than this value will be excluded from the result. Value is relative to the video frame height.',
            ),
          ),
        ]),
        MinBoundingBoxWidth: v.intersect([
          BoundingBoxWidthSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets the minimum width of the word bounding box. Words with bounding boxes widths lesser than this value will be excluded from the result. Value is relative to the video frame width.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A set of parameters that allow you to filter out certain results from your returned results.',
    ),
  ),
  v.metadata({ ref: 'DetectionFilter' }),
)

export type DetectionFilter = v.InferOutput<typeof DetectionFilterSchema>

export const DetectTextFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WordFilter: DetectionFilterSchema,
        RegionsOfInterest: v.intersect([
          RegionsOfInterestSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A Filter focusing on a certain area of the image. Uses a <code>BoundingBox</code> object to set the region of the image.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A set of optional parameters that you can use to set the criteria that the text must meet to be included in your response. <code>WordFilter</code> looks at a word’s height, width, and minimum confidence. <code>RegionOfInterest</code> lets you set a specific region of the image to look for text in. ',
    ),
  ),
  v.metadata({ ref: 'DetectTextFilters' }),
)

export type DetectTextFilters = v.InferOutput<typeof DetectTextFiltersSchema>

export const DetectTextRequestSchema = v.pipe(
  v.object({
    Image: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The input image as base64-encoded bytes or an Amazon S3 object. If you use the AWS CLI to call Amazon Rekognition operations, you can't pass image bytes. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>",
        ),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        DetectTextFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional parameters that let you set the criteria that the text must meet to be included in your response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DetectTextRequest' }),
)

export type DetectTextRequest = v.InferOutput<typeof DetectTextRequestSchema>

export const DisassociatedFaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceId: v.intersect([
          FaceIdSchema,
          v.pipe(v.any(), v.description('Unique identifier assigned to the face.')),
        ]),
      }),
    ),
    v.description(
      'Provides face metadata for the faces that are disassociated from a specific UserID.',
    ),
  ),
  v.metadata({ ref: 'DisassociatedFace' }),
)

export type DisassociatedFace = v.InferOutput<typeof DisassociatedFaceSchema>

export const DisassociatedFacesListSchema = v.pipe(
  v.pipe(v.array(DisassociatedFaceSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'DisassociatedFacesList' }),
)

export type DisassociatedFacesList = v.InferOutput<typeof DisassociatedFacesListSchema>

export const UnsuccessfulFaceDisassociationReasonSchema = v.pipe(
  v.picklist(['FACE_NOT_FOUND', 'ASSOCIATED_TO_A_DIFFERENT_USER']),
  v.metadata({ ref: 'UnsuccessfulFaceDisassociationReason' }),
)

export type UnsuccessfulFaceDisassociationReason = v.InferOutput<
  typeof UnsuccessfulFaceDisassociationReasonSchema
>

export const UnsuccessfulFaceDisassociationReasonsSchema = v.pipe(
  v.array(UnsuccessfulFaceDisassociationReasonSchema),
  v.metadata({ ref: 'UnsuccessfulFaceDisassociationReasons' }),
)

export type UnsuccessfulFaceDisassociationReasons = v.InferOutput<
  typeof UnsuccessfulFaceDisassociationReasonsSchema
>

export const UnsuccessfulFaceDisassociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceId: v.intersect([
          FaceIdSchema,
          v.pipe(v.any(), v.description('A unique identifier assigned to the face. ')),
        ]),
        UserId: v.intersect([
          UserIdSchema,
          v.pipe(
            v.any(),
            v.description('A provided ID for the UserID. Unique within the collection. '),
          ),
        ]),
        Reasons: v.intersect([
          UnsuccessfulFaceDisassociationReasonsSchema,
          v.pipe(v.any(), v.description('The reason why the deletion was unsuccessful. ')),
        ]),
      }),
    ),
    v.description(
      'Contains metadata like FaceId, UserID, and Reasons, for a face that was unsuccessfully disassociated.',
    ),
  ),
  v.metadata({ ref: 'UnsuccessfulFaceDisassociation' }),
)

export type UnsuccessfulFaceDisassociation = v.InferOutput<
  typeof UnsuccessfulFaceDisassociationSchema
>

export const UnsuccessfulFaceDisassociationListSchema = v.pipe(
  v.pipe(v.array(UnsuccessfulFaceDisassociationSchema), v.minLength(0), v.maxLength(500)),
  v.metadata({ ref: 'UnsuccessfulFaceDisassociationList' }),
)

export type UnsuccessfulFaceDisassociationList = v.InferOutput<
  typeof UnsuccessfulFaceDisassociationListSchema
>

export const DisassociateFacesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DisassociatedFaces: v.intersect([
          DisassociatedFacesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of DissociatedFace objects containing FaceIds that are successfully disassociated with the UserID is returned. Returned if the DisassociatedFaces action is successful.',
            ),
          ),
        ]),
        UnsuccessfulFaceDisassociations: v.intersect([
          UnsuccessfulFaceDisassociationListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of UnsuccessfulDisassociation objects containing FaceIds that are not successfully associated, along with the reasons for the failure to associate. Returned if the DisassociateFaces action is successful.',
            ),
          ),
        ]),
        UserStatus: v.intersect([
          UserStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of an update made to a User. Reflects if the User has been updated for every requested change.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DisassociateFacesResponse' }),
)

export type DisassociateFacesResponse = v.InferOutput<typeof DisassociateFacesResponseSchema>

export const DisassociateFacesRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('The ID of an existing collection containing the UserID.')),
    ]),
    UserId: v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('ID for the existing UserID.')),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the request to <code>DisassociateFaces</code>. If you use the same token with multiple <code>DisassociateFaces</code> requests, the same response is returned. Use ClientRequestToken to prevent the same request from being processed more than once.',
          ),
        ),
      ]),
    ),
    FaceIds: v.intersect([
      UserFaceIdListSchema,
      v.pipe(v.any(), v.description('An array of face IDs to disassociate from the UserID. ')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateFacesRequest' }),
)

export type DisassociateFacesRequest = v.InferOutput<typeof DisassociateFacesRequestSchema>

export const DistributeDatasetEntriesResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'DistributeDatasetEntriesResponse' }),
)

export type DistributeDatasetEntriesResponse = v.InferOutput<
  typeof DistributeDatasetEntriesResponseSchema
>

export const DistributeDatasetSchema = v.pipe(
  v.pipe(
    v.object({
      Arn: v.intersect([
        DatasetArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the dataset that you want to use. '),
        ),
      ]),
    }),
    v.description(
      ' A training dataset or a test dataset used in a dataset distribution operation. For more information, see <a>DistributeDatasetEntries</a>. ',
    ),
  ),
  v.metadata({ ref: 'DistributeDataset' }),
)

export type DistributeDataset = v.InferOutput<typeof DistributeDatasetSchema>

export const DistributeDatasetMetadataListSchema = v.pipe(
  v.pipe(v.array(DistributeDatasetSchema), v.length(2)),
  v.metadata({ ref: 'DistributeDatasetMetadataList' }),
)

export type DistributeDatasetMetadataList = v.InferOutput<
  typeof DistributeDatasetMetadataListSchema
>

export const DistributeDatasetEntriesRequestSchema = v.pipe(
  v.object({
    Datasets: v.intersect([
      DistributeDatasetMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARNS for the training dataset and test dataset that you want to use. The datasets must belong to the same project. The test dataset must be empty. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DistributeDatasetEntriesRequest' }),
)

export type DistributeDatasetEntriesRequest = v.InferOutput<
  typeof DistributeDatasetEntriesRequestSchema
>

export const UrlSchema = v.pipe(v.string(), v.metadata({ ref: 'Url' }))

export type Url = v.InferOutput<typeof UrlSchema>

export const UrlsSchema = v.pipe(
  v.pipe(v.array(UrlSchema), v.minLength(0), v.maxLength(255)),
  v.metadata({ ref: 'Urls' }),
)

export type Urls = v.InferOutput<typeof UrlsSchema>

export const KnownGenderTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Male', 'Female', 'Nonbinary', 'Unlisted']),
    v.description('A list of enum string of possible gender values that Celebrity returns.'),
  ),
  v.metadata({ ref: 'KnownGenderType' }),
)

export type KnownGenderType = v.InferOutput<typeof KnownGenderTypeSchema>

export const KnownGenderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          KnownGenderTypeSchema,
          v.pipe(
            v.any(),
            v.description('A string value of the KnownGender info about the Celebrity.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The known gender identity for the celebrity that matches the provided ID. The known gender identity can be Male, Female, Nonbinary, or Unlisted.',
    ),
  ),
  v.metadata({ ref: 'KnownGender' }),
)

export type KnownGender = v.InferOutput<typeof KnownGenderSchema>

export const GetCelebrityInfoResponseSchema = v.pipe(
  v.partial(
    v.object({
      Urls: v.intersect([
        UrlsSchema,
        v.pipe(
          v.any(),
          v.description('An array of URLs pointing to additional celebrity information. '),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the celebrity.')),
      ]),
      KnownGender: v.intersect([
        KnownGenderSchema,
        v.pipe(v.any(), v.description('Retrieves the known gender for the celebrity.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCelebrityInfoResponse' }),
)

export type GetCelebrityInfoResponse = v.InferOutput<typeof GetCelebrityInfoResponseSchema>

export const RekognitionUniqueIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z]*/)),
  v.metadata({ ref: 'RekognitionUniqueId' }),
)

export type RekognitionUniqueId = v.InferOutput<typeof RekognitionUniqueIdSchema>

export const GetCelebrityInfoRequestSchema = v.pipe(
  v.object({
    Id: v.intersect([
      RekognitionUniqueIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for the celebrity. You get the celebrity ID from a call to the <a>RecognizeCelebrities</a> operation, which recognizes celebrities in an image. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetCelebrityInfoRequest' }),
)

export type GetCelebrityInfoRequest = v.InferOutput<typeof GetCelebrityInfoRequestSchema>

export const VideoJobStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'VideoJobStatus' }),
)

export type VideoJobStatus = v.InferOutput<typeof VideoJobStatusSchema>

export const VideoColorRangeSchema = v.pipe(
  v.picklist(['FULL', 'LIMITED']),
  v.metadata({ ref: 'VideoColorRange' }),
)

export type VideoColorRange = v.InferOutput<typeof VideoColorRangeSchema>

export const VideoMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Codec: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Type of compression used in the analyzed video. ')),
        ]),
        DurationMillis: v.intersect([
          ULongSchema,
          v.pipe(v.any(), v.description('Length of the video in milliseconds.')),
        ]),
        Format: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('Format of the analyzed video. Possible values are MP4, MOV and AVI. '),
          ),
        ]),
        FrameRate: v.intersect([
          FloatSchema,
          v.pipe(v.any(), v.description('Number of frames per second in the video.')),
        ]),
        FrameHeight: v.intersect([
          ULongSchema,
          v.pipe(v.any(), v.description('Vertical pixel dimension of the video.')),
        ]),
        FrameWidth: v.intersect([
          ULongSchema,
          v.pipe(v.any(), v.description('Horizontal pixel dimension of the video.')),
        ]),
        ColorRange: v.intersect([
          VideoColorRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A description of the range of luminance values in a video, either LIMITED (16 to 235) or FULL (0 to 255). ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
    ),
  ),
  v.metadata({ ref: 'VideoMetadata' }),
)

export type VideoMetadata = v.InferOutput<typeof VideoMetadataSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const TimestampSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const CelebrityDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Urls: v.intersect([
          UrlsSchema,
          v.pipe(
            v.any(),
            v.description('An array of URLs pointing to additional celebrity information. '),
          ),
        ]),
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the celebrity.')),
        ]),
        Id: v.intersect([
          RekognitionUniqueIdSchema,
          v.pipe(v.any(), v.description('The unique identifier for the celebrity. ')),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence, in percentage, that Amazon Rekognition has that the recognized face is the celebrity. ',
            ),
          ),
        ]),
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(v.any(), v.description('Bounding box around the body of a celebrity.')),
        ]),
        Face: v.intersect([
          FaceDetailSchema,
          v.pipe(v.any(), v.description('Face details for the recognized celebrity.')),
        ]),
        KnownGender: v.intersect([
          KnownGenderSchema,
          v.pipe(v.any(), v.description('Retrieves the known gender for the celebrity.')),
        ]),
      }),
    ),
    v.description('Information about a recognized celebrity.'),
  ),
  v.metadata({ ref: 'CelebrityDetail' }),
)

export type CelebrityDetail = v.InferOutput<typeof CelebrityDetailSchema>

export const CelebrityRecognitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds from the start of the video, that the celebrity was recognized. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the celebrity first appears.',
            ),
          ),
        ]),
        Celebrity: v.intersect([
          CelebrityDetailSchema,
          v.pipe(v.any(), v.description('Information about a recognized celebrity.')),
        ]),
      }),
    ),
    v.description(
      'Information about a detected celebrity and the time the celebrity was detected in a stored video. For more information, see GetCelebrityRecognition in the Amazon Rekognition Developer Guide.',
    ),
  ),
  v.metadata({ ref: 'CelebrityRecognition' }),
)

export type CelebrityRecognition = v.InferOutput<typeof CelebrityRecognitionSchema>

export const CelebrityRecognitionsSchema = v.pipe(
  v.array(CelebrityRecognitionSchema),
  v.metadata({ ref: 'CelebrityRecognitions' }),
)

export type CelebrityRecognitions = v.InferOutput<typeof CelebrityRecognitionsSchema>

export const JobIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'JobId' }),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const VideoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Object: v.intersect([
          S3ObjectSchema,
          v.pipe(v.any(), v.description('The Amazon S3 bucket name and file name for the video.')),
        ]),
      }),
    ),
    v.description(
      'Video file stored in an Amazon S3 bucket. Amazon Rekognition video start operations such as <a>StartLabelDetection</a> use <code>Video</code> to specify a video for analysis. The supported file formats are .mp4, .mov and .avi.',
    ),
  ),
  v.metadata({ ref: 'Video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const JobTagSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-:+=\/]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'JobTag' }),
)

export type JobTag = v.InferOutput<typeof JobTagSchema>

export const GetCelebrityRecognitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobStatus: v.intersect([
        VideoJobStatusSchema,
        v.pipe(v.any(), v.description('The current status of the celebrity recognition job.')),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
          ),
        ),
      ]),
      VideoMetadata: v.intersect([
        VideoMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of celebrities.',
          ),
        ),
      ]),
      Celebrities: v.intersect([
        CelebrityRecognitionsSchema,
        v.pipe(v.any(), v.description('Array of celebrities recognized in the video.')),
      ]),
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Job identifier for the celebrity recognition operation for which you want to obtain results. The job identifer is returned by an initial call to StartCelebrityRecognition.',
          ),
        ),
      ]),
      Video: VideoSchema,
      JobTag: v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'A job identifier specified in the call to StartCelebrityRecognition and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCelebrityRecognitionResponse' }),
)

export type GetCelebrityRecognitionResponse = v.InferOutput<
  typeof GetCelebrityRecognitionResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const CelebrityRecognitionSortBySchema = v.pipe(
  v.picklist(['ID', 'TIMESTAMP']),
  v.metadata({ ref: 'CelebrityRecognitionSortBy' }),
)

export type CelebrityRecognitionSortBy = v.InferOutput<typeof CelebrityRecognitionSortBySchema>

export const GetCelebrityRecognitionRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Job identifier for the required celebrity recognition analysis. You can get the job identifer from a call to <code>StartCelebrityRecognition</code>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more recognized celebrities to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of celebrities. ',
          ),
        ),
      ]),
    ),
    SortBy: v.optional(
      v.intersect([
        CelebrityRecognitionSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Sort to use for celebrities returned in <code>Celebrities</code> field. Specify <code>ID</code> to sort by the celebrity identifier, specify <code>TIMESTAMP</code> to sort by the time the celebrity was recognized.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCelebrityRecognitionRequest' }),
)

export type GetCelebrityRecognitionRequest = v.InferOutput<
  typeof GetCelebrityRecognitionRequestSchema
>

export const ContentModerationDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Time, in milliseconds from the beginning of the video, that the content moderation label was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the moderated content first appears.',
            ),
          ),
        ]),
        ModerationLabel: v.intersect([
          ModerationLabelSchema,
          v.pipe(
            v.any(),
            v.description('The content moderation label detected by in the stored video.'),
          ),
        ]),
        StartTimestampMillis: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time in milliseconds defining the start of the timeline segment containing a continuously detected moderation label.',
            ),
          ),
        ]),
        EndTimestampMillis: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The time in milliseconds defining the end of the timeline segment containing a continuously detected moderation label. ',
            ),
          ),
        ]),
        DurationMillis: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The time duration of a segment in milliseconds, I.e. time elapsed from StartTimestampMillis to EndTimestampMillis. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about an inappropriate, unwanted, or offensive content label detection in a stored video.',
    ),
  ),
  v.metadata({ ref: 'ContentModerationDetection' }),
)

export type ContentModerationDetection = v.InferOutput<typeof ContentModerationDetectionSchema>

export const ContentModerationDetectionsSchema = v.pipe(
  v.array(ContentModerationDetectionSchema),
  v.metadata({ ref: 'ContentModerationDetections' }),
)

export type ContentModerationDetections = v.InferOutput<typeof ContentModerationDetectionsSchema>

export const ContentModerationSortBySchema = v.pipe(
  v.picklist(['NAME', 'TIMESTAMP']),
  v.metadata({ ref: 'ContentModerationSortBy' }),
)

export type ContentModerationSortBy = v.InferOutput<typeof ContentModerationSortBySchema>

export const ContentModerationAggregateBySchema = v.pipe(
  v.picklist(['TIMESTAMPS', 'SEGMENTS']),
  v.metadata({ ref: 'ContentModerationAggregateBy' }),
)

export type ContentModerationAggregateBy = v.InferOutput<typeof ContentModerationAggregateBySchema>

export const GetContentModerationRequestMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SortBy: v.intersect([
          ContentModerationSortBySchema,
          v.pipe(
            v.any(),
            v.description('The sorting method chosen for a GetContentModeration request.'),
          ),
        ]),
        AggregateBy: v.intersect([
          ContentModerationAggregateBySchema,
          v.pipe(
            v.any(),
            v.description('The aggregation method chosen for a GetContentModeration request.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains metadata about a content moderation request, including the SortBy and AggregateBy options.',
    ),
  ),
  v.metadata({ ref: 'GetContentModerationRequestMetadata' }),
)

export type GetContentModerationRequestMetadata = v.InferOutput<
  typeof GetContentModerationRequestMetadataSchema
>

export const GetContentModerationResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobStatus: v.intersect([
        VideoJobStatusSchema,
        v.pipe(
          v.any(),
          v.description('The current status of the content moderation analysis job.'),
        ),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
          ),
        ),
      ]),
      VideoMetadata: v.intersect([
        VideoMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from <code>GetContentModeration</code>. ',
          ),
        ),
      ]),
      ModerationLabels: v.intersect([
        ContentModerationDetectionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The detected inappropriate, unwanted, or offensive content moderation labels and the time(s) they were detected.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of content moderation labels. ',
          ),
        ),
      ]),
      ModerationModelVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Version number of the moderation detection model that was used to detect inappropriate, unwanted, or offensive content.',
          ),
        ),
      ]),
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Job identifier for the content moderation operation for which you want to obtain results. The job identifer is returned by an initial call to StartContentModeration.',
          ),
        ),
      ]),
      Video: VideoSchema,
      JobTag: v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'A job identifier specified in the call to StartContentModeration and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
          ),
        ),
      ]),
      GetRequestMetadata: v.intersect([
        GetContentModerationRequestMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the paramters used when getting a response. Includes information on aggregation and sorting methods.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetContentModerationResponse' }),
)

export type GetContentModerationResponse = v.InferOutput<typeof GetContentModerationResponseSchema>

export const GetContentModerationRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier for the inappropriate, unwanted, or offensive content moderation job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetContentModeration</code>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Rekognition returns a pagination token in the response. You can use this pagination token to retrieve the next set of content moderation labels.',
          ),
        ),
      ]),
    ),
    SortBy: v.optional(
      v.intersect([
        ContentModerationSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Sort to use for elements in the <code>ModerationLabelDetections</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time labels are detected. Use <code>NAME</code> to alphabetically group elements for a label together. Within each label group, the array element are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
          ),
        ),
      ]),
    ),
    AggregateBy: v.optional(
      v.intersect([
        ContentModerationAggregateBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines how to aggregate results of the StartContentModeration request. Default aggregation option is TIMESTAMPS. SEGMENTS mode aggregates moderation labels over time.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetContentModerationRequest' }),
)

export type GetContentModerationRequest = v.InferOutput<typeof GetContentModerationRequestSchema>

export const FaceDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Time, in milliseconds from the start of the video, that the face was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the face first appears.',
            ),
          ),
        ]),
        Face: v.intersect([
          FaceDetailSchema,
          v.pipe(v.any(), v.description('The face properties for the detected face.')),
        ]),
      }),
    ),
    v.description(
      'Information about a face detected in a video analysis request and the time the face was detected in the video. ',
    ),
  ),
  v.metadata({ ref: 'FaceDetection' }),
)

export type FaceDetection = v.InferOutput<typeof FaceDetectionSchema>

export const FaceDetectionsSchema = v.pipe(
  v.array(FaceDetectionSchema),
  v.metadata({ ref: 'FaceDetections' }),
)

export type FaceDetections = v.InferOutput<typeof FaceDetectionsSchema>

export const GetFaceDetectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobStatus: v.intersect([
        VideoJobStatusSchema,
        v.pipe(v.any(), v.description('The current status of the face detection job.')),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
          ),
        ),
      ]),
      VideoMetadata: v.intersect([
        VideoMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of faces. ',
          ),
        ),
      ]),
      Faces: v.intersect([
        FaceDetectionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of faces detected in the video. Each element contains a detected face's details and the time, in milliseconds from the start of the video, the face was detected. ",
          ),
        ),
      ]),
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Job identifier for the face detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartFaceDetection.',
          ),
        ),
      ]),
      Video: VideoSchema,
      JobTag: v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'A job identifier specified in the call to StartFaceDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFaceDetectionResponse' }),
)

export type GetFaceDetectionResponse = v.InferOutput<typeof GetFaceDetectionResponseSchema>

export const GetFaceDetectionRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique identifier for the face detection job. The <code>JobId</code> is returned from <code>StartFaceDetection</code>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there are more faces to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of faces.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetFaceDetectionRequest' }),
)

export type GetFaceDetectionRequest = v.InferOutput<typeof GetFaceDetectionRequestSchema>

export const LivenessSessionStatusSchema = v.pipe(
  v.picklist(['CREATED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'EXPIRED']),
  v.metadata({ ref: 'LivenessSessionStatus' }),
)

export type LivenessSessionStatus = v.InferOutput<typeof LivenessSessionStatusSchema>

export const LivenessImageBlobSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(204800)),
  v.metadata({ ref: 'LivenessImageBlob' }),
)

export type LivenessImageBlob = v.InferOutput<typeof LivenessImageBlobSchema>

export const AuditImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Bytes: v.intersect([
          LivenessImageBlobSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Base64-encoded bytes representing an image selected from the Face Liveness video and returned for audit purposes.',
            ),
          ),
        ]),
        S3Object: S3ObjectSchema,
        BoundingBox: BoundingBoxSchema,
      }),
    ),
    v.description(
      'An image that is picked from the Face Liveness video and returned for audit trail purposes, returned as Base64-encoded bytes.',
    ),
  ),
  v.metadata({ ref: 'AuditImage' }),
)

export type AuditImage = v.InferOutput<typeof AuditImageSchema>

export const AuditImagesSchema = v.pipe(
  v.array(AuditImageSchema),
  v.metadata({ ref: 'AuditImages' }),
)

export type AuditImages = v.InferOutput<typeof AuditImagesSchema>

export const GetFaceLivenessSessionResultsResponseSchema = v.pipe(
  v.object({
    SessionId: v.intersect([
      LivenessSessionIdSchema,
      v.pipe(v.any(), v.description('The sessionId for which this request was called.')),
    ]),
    Status: v.intersect([
      LivenessSessionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents a status corresponding to the state of the session. Possible statuses are: CREATED, IN_PROGRESS, SUCCEEDED, FAILED, EXPIRED.',
        ),
      ),
    ]),
    Confidence: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            'Probabalistic confidence score for if the person in the given video was live, represented as a float value between 0 to 100.',
          ),
        ),
      ]),
    ),
    ReferenceImage: v.optional(
      v.intersect([
        AuditImageSchema,
        v.pipe(
          v.any(),
          v.description(
            "A high-quality image from the Face Liveness video that can be used for face comparison or search. It includes a bounding box of the face and the Base64-encoded bytes that return an image. If the CreateFaceLivenessSession request included an OutputConfig argument, the image will be uploaded to an S3Object specified in the output configuration. In case the reference image is not returned, it's recommended to retry the Liveness check.",
          ),
        ),
      ]),
    ),
    AuditImages: v.optional(
      v.intersect([
        AuditImagesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of images from the Face Liveness video that can be used for audit purposes. It includes a bounding box of the face and the Base64-encoded bytes that return an image. If the CreateFaceLivenessSession request included an OutputConfig argument, the image will be uploaded to an S3Object specified in the output configuration. If no Amazon S3 bucket is defined, raw bytes are sent instead.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetFaceLivenessSessionResultsResponse' }),
)

export type GetFaceLivenessSessionResultsResponse = v.InferOutput<
  typeof GetFaceLivenessSessionResultsResponseSchema
>

export const GetFaceLivenessSessionResultsRequestSchema = v.pipe(
  v.object({
    SessionId: v.intersect([
      LivenessSessionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique 128-bit UUID. This is used to uniquely identify the session and also acts as an idempotency token for all operations associated with the session.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetFaceLivenessSessionResultsRequest' }),
)

export type GetFaceLivenessSessionResultsRequest = v.InferOutput<
  typeof GetFaceLivenessSessionResultsRequestSchema
>

export const SessionNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SessionNotFoundException' }),
)

export type SessionNotFoundException = v.InferOutput<typeof SessionNotFoundExceptionSchema>

export const PersonIndexSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PersonIndex' }),
)

export type PersonIndex = v.InferOutput<typeof PersonIndexSchema>

export const PersonDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Index: v.intersect([
          PersonIndexSchema,
          v.pipe(
            v.any(),
            v.description(
              'Identifier for the person detected person within a video. Use to keep track of the person throughout the video. The identifier is not stored by Amazon Rekognition.',
            ),
          ),
        ]),
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(v.any(), v.description('Bounding box around the detected person.')),
        ]),
        Face: v.intersect([
          FaceDetailSchema,
          v.pipe(v.any(), v.description('Face details for the detected person.')),
        ]),
      }),
    ),
    v.description('Details about a person detected in a video analysis request.'),
  ),
  v.metadata({ ref: 'PersonDetail' }),
)

export type PersonDetail = v.InferOutput<typeof PersonDetailSchema>

export const ImageIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)),
  v.metadata({ ref: 'ImageId' }),
)

export type ImageId = v.InferOutput<typeof ImageIdSchema>

export const ExternalImageIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-:]+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ExternalImageId' }),
)

export type ExternalImageId = v.InferOutput<typeof ExternalImageIdSchema>

export const IndexFacesModelVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9\.]+/)),
  v.metadata({ ref: 'IndexFacesModelVersion' }),
)

export type IndexFacesModelVersion = v.InferOutput<typeof IndexFacesModelVersionSchema>

export const FaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceId: v.intersect([
          FaceIdSchema,
          v.pipe(
            v.any(),
            v.description('Unique identifier that Amazon Rekognition assigns to the face.'),
          ),
        ]),
        BoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(v.any(), v.description('Bounding box of the face.')),
        ]),
        ImageId: v.intersect([
          ImageIdSchema,
          v.pipe(
            v.any(),
            v.description('Unique identifier that Amazon Rekognition assigns to the input image.'),
          ),
        ]),
        ExternalImageId: v.intersect([
          ExternalImageIdSchema,
          v.pipe(
            v.any(),
            v.description('Identifier that you assign to all the faces in the input image.'),
          ),
        ]),
        Confidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'Confidence level that the bounding box contains a face (and not a different object such as a tree).',
            ),
          ),
        ]),
        IndexFacesModelVersion: v.intersect([
          IndexFacesModelVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The version of the face detect and storage model that was used when indexing the face vector. ',
            ),
          ),
        ]),
        UserId: v.intersect([
          UserIdSchema,
          v.pipe(v.any(), v.description('Unique identifier assigned to the user.')),
        ]),
      }),
    ),
    v.description(
      'Describes the face properties such as the bounding box, face ID, image ID of the input image, and external image ID that you assigned. ',
    ),
  ),
  v.metadata({ ref: 'Face' }),
)

export type Face = v.InferOutput<typeof FaceSchema>

export const FaceMatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Similarity: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description('Confidence in the match of this face with the input face.'),
          ),
        ]),
        Face: v.intersect([
          FaceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the face properties such as the bounding box, face ID, image ID of the source image, and external image ID that you assigned.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides face metadata. In addition, it also provides the confidence in the match of this face with the input face.',
    ),
  ),
  v.metadata({ ref: 'FaceMatch' }),
)

export type FaceMatch = v.InferOutput<typeof FaceMatchSchema>

export const FaceMatchListSchema = v.pipe(
  v.array(FaceMatchSchema),
  v.metadata({ ref: 'FaceMatchList' }),
)

export type FaceMatchList = v.InferOutput<typeof FaceMatchListSchema>

export const PersonMatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds from the beginning of the video, that the person was matched in the video.',
            ),
          ),
        ]),
        Person: v.intersect([
          PersonDetailSchema,
          v.pipe(v.any(), v.description('Information about the matched person.')),
        ]),
        FaceMatches: v.intersect([
          FaceMatchListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the faces in the input collection that match the face of a person in the video.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a person whose face matches a face(s) in an Amazon Rekognition collection. Includes information about the faces in the Amazon Rekognition collection (<a>FaceMatch</a>), information about the person (<a>PersonDetail</a>), and the time stamp for when the person was detected in a video. An array of <code>PersonMatch</code> objects is returned by <a>GetFaceSearch</a>. ',
    ),
  ),
  v.metadata({ ref: 'PersonMatch' }),
)

export type PersonMatch = v.InferOutput<typeof PersonMatchSchema>

export const PersonMatchesSchema = v.pipe(
  v.array(PersonMatchSchema),
  v.metadata({ ref: 'PersonMatches' }),
)

export type PersonMatches = v.InferOutput<typeof PersonMatchesSchema>

export const GetFaceSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobStatus: v.intersect([
        VideoJobStatusSchema,
        v.pipe(v.any(), v.description('The current status of the face search job.')),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of search results. ',
          ),
        ),
      ]),
      VideoMetadata: v.intersect([
        VideoMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a video that Amazon Rekognition analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation. ',
          ),
        ),
      ]),
      Persons: v.intersect([
        PersonMatchesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of persons, <a>PersonMatch</a>, in the video whose face(s) match the face(s) in an Amazon Rekognition collection. It also includes time information for when persons are matched in the video. You specify the input collection in an initial call to <code>StartFaceSearch</code>. Each <code>Persons</code> element includes a time the person was matched, face match details (<code>FaceMatches</code>) for matching faces in the collection, and person information (<code>Person</code>) for the matched person. ',
          ),
        ),
      ]),
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Job identifier for the face search operation for which you want to obtain results. The job identifer is returned by an initial call to StartFaceSearch.',
          ),
        ),
      ]),
      Video: VideoSchema,
      JobTag: v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'A job identifier specified in the call to StartFaceSearch and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFaceSearchResponse' }),
)

export type GetFaceSearchResponse = v.InferOutput<typeof GetFaceSearchResponseSchema>

export const FaceSearchSortBySchema = v.pipe(
  v.picklist(['INDEX', 'TIMESTAMP']),
  v.metadata({ ref: 'FaceSearchSortBy' }),
)

export type FaceSearchSortBy = v.InferOutput<typeof FaceSearchSortBySchema>

export const GetFaceSearchRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The job identifer for the search request. You get the job identifier from an initial call to <code>StartFaceSearch</code>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more search results to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of search results. ',
          ),
        ),
      ]),
    ),
    SortBy: v.optional(
      v.intersect([
        FaceSearchSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Sort to use for grouping faces in the response. Use <code>TIMESTAMP</code> to group faces by the time that they are recognized. Use <code>INDEX</code> to sort by recognized faces. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetFaceSearchRequest' }),
)

export type GetFaceSearchRequest = v.InferOutput<typeof GetFaceSearchRequestSchema>

export const LabelDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Time, in milliseconds from the start of the video, that the label was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the label first appears.',
            ),
          ),
        ]),
        Label: v.intersect([
          LabelSchema,
          v.pipe(v.any(), v.description('Details about the detected label.')),
        ]),
        StartTimestampMillis: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time in milliseconds defining the start of the timeline segment containing a continuously detected label.',
            ),
          ),
        ]),
        EndTimestampMillis: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time in milliseconds defining the end of the timeline segment containing a continuously detected label.',
            ),
          ),
        ]),
        DurationMillis: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time duration of a segment in milliseconds, I.e. time elapsed from StartTimestampMillis to EndTimestampMillis.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a label detected in a video analysis request and the time the label was detected in the video. ',
    ),
  ),
  v.metadata({ ref: 'LabelDetection' }),
)

export type LabelDetection = v.InferOutput<typeof LabelDetectionSchema>

export const LabelDetectionsSchema = v.pipe(
  v.array(LabelDetectionSchema),
  v.metadata({ ref: 'LabelDetections' }),
)

export type LabelDetections = v.InferOutput<typeof LabelDetectionsSchema>

export const LabelDetectionSortBySchema = v.pipe(
  v.picklist(['NAME', 'TIMESTAMP']),
  v.metadata({ ref: 'LabelDetectionSortBy' }),
)

export type LabelDetectionSortBy = v.InferOutput<typeof LabelDetectionSortBySchema>

export const LabelDetectionAggregateBySchema = v.pipe(
  v.picklist(['TIMESTAMPS', 'SEGMENTS']),
  v.metadata({ ref: 'LabelDetectionAggregateBy' }),
)

export type LabelDetectionAggregateBy = v.InferOutput<typeof LabelDetectionAggregateBySchema>

export const GetLabelDetectionRequestMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SortBy: v.intersect([
          LabelDetectionSortBySchema,
          v.pipe(
            v.any(),
            v.description('The sorting method chosen for a GetLabelDetection request.'),
          ),
        ]),
        AggregateBy: v.intersect([
          LabelDetectionAggregateBySchema,
          v.pipe(
            v.any(),
            v.description('The aggregation method chosen for a GetLabelDetection request.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains metadata about a label detection request, including the SortBy and AggregateBy options.',
    ),
  ),
  v.metadata({ ref: 'GetLabelDetectionRequestMetadata' }),
)

export type GetLabelDetectionRequestMetadata = v.InferOutput<
  typeof GetLabelDetectionRequestMetadataSchema
>

export const GetLabelDetectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobStatus: v.intersect([
        VideoJobStatusSchema,
        v.pipe(v.any(), v.description('The current status of the label detection job.')),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
          ),
        ),
      ]),
      VideoMetadata: v.intersect([
        VideoMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition video operation.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of labels.',
          ),
        ),
      ]),
      Labels: v.intersect([
        LabelDetectionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of labels detected in the video. Each element contains the detected label and the time, in milliseconds from the start of the video, that the label was detected. ',
          ),
        ),
      ]),
      LabelModelVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Version number of the label detection model that was used to detect labels.',
          ),
        ),
      ]),
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Job identifier for the label detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartLabelDetection.',
          ),
        ),
      ]),
      Video: VideoSchema,
      JobTag: v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'A job identifier specified in the call to StartLabelDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
          ),
        ),
      ]),
      GetRequestMetadata: v.intersect([
        GetLabelDetectionRequestMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the paramters used when getting a response. Includes information on aggregation and sorting methods.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLabelDetectionResponse' }),
)

export type GetLabelDetectionResponse = v.InferOutput<typeof GetLabelDetectionResponseSchema>

export const GetLabelDetectionRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Job identifier for the label detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartlabelDetection</code>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of labels. ',
          ),
        ),
      ]),
    ),
    SortBy: v.optional(
      v.intersect([
        LabelDetectionSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Sort to use for elements in the <code>Labels</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time labels are detected. Use <code>NAME</code> to alphabetically group elements for a label together. Within each label group, the array element are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
          ),
        ),
      ]),
    ),
    AggregateBy: v.optional(
      v.intersect([
        LabelDetectionAggregateBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines how to aggregate the returned results. Results can be aggregated by timestamps or segments.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetLabelDetectionRequest' }),
)

export type GetLabelDetectionRequest = v.InferOutput<typeof GetLabelDetectionRequestSchema>

export const PersonDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              "The time, in milliseconds from the start of the video, that the person's path was tracked. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the person's path first appears.",
            ),
          ),
        ]),
        Person: v.intersect([
          PersonDetailSchema,
          v.pipe(
            v.any(),
            v.description('Details about a person whose path was tracked in a video.'),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Details and path tracking information for a single time a person's path is tracked in a video. Amazon Rekognition operations that track people's paths return an array of <code>PersonDetection</code> objects with elements for each time a person's path is tracked in a video. </p> <p>For more information, see GetPersonTracking in the Amazon Rekognition Developer Guide. </p>",
    ),
  ),
  v.metadata({ ref: 'PersonDetection' }),
)

export type PersonDetection = v.InferOutput<typeof PersonDetectionSchema>

export const PersonDetectionsSchema = v.pipe(
  v.array(PersonDetectionSchema),
  v.metadata({ ref: 'PersonDetections' }),
)

export type PersonDetections = v.InferOutput<typeof PersonDetectionsSchema>

export const GetPersonTrackingResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobStatus: v.intersect([
        VideoJobStatusSchema,
        v.pipe(v.any(), v.description('The current status of the person tracking job.')),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
          ),
        ),
      ]),
      VideoMetadata: v.intersect([
        VideoMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a video that Amazon Rekognition Video analyzed. <code>Videometadata</code> is returned in every page of paginated responses from a Amazon Rekognition Video operation.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of persons. ',
          ),
        ),
      ]),
      Persons: v.intersect([
        PersonDetectionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of the persons detected in the video and the time(s) their path was tracked throughout the video. An array element will exist for each time a person's path is tracked. ",
          ),
        ),
      ]),
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Job identifier for the person tracking operation for which you want to obtain results. The job identifer is returned by an initial call to StartPersonTracking.',
          ),
        ),
      ]),
      Video: VideoSchema,
      JobTag: v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'A job identifier specified in the call to StartCelebrityRecognition and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPersonTrackingResponse' }),
)

export type GetPersonTrackingResponse = v.InferOutput<typeof GetPersonTrackingResponseSchema>

export const PersonTrackingSortBySchema = v.pipe(
  v.picklist(['INDEX', 'TIMESTAMP']),
  v.metadata({ ref: 'PersonTrackingSortBy' }),
)

export type PersonTrackingSortBy = v.InferOutput<typeof PersonTrackingSortBySchema>

export const GetPersonTrackingRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier for a job that tracks persons in a video. You get the <code>JobId</code> from a call to <code>StartPersonTracking</code>. ',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000. If you specify a value greater than 1000, a maximum of 1000 results is returned. The default value is 1000.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there are more persons to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of persons. ',
          ),
        ),
      ]),
    ),
    SortBy: v.optional(
      v.intersect([
        PersonTrackingSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            'Sort to use for elements in the <code>Persons</code> array. Use <code>TIMESTAMP</code> to sort array elements by the time persons are detected. Use <code>INDEX</code> to sort by the tracked persons. If you sort by <code>INDEX</code>, the array elements for each person are sorted by detection confidence. The default sort is by <code>TIMESTAMP</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetPersonTrackingRequest' }),
)

export type GetPersonTrackingRequest = v.InferOutput<typeof GetPersonTrackingRequestSchema>

export const VideoMetadataListSchema = v.pipe(
  v.array(VideoMetadataSchema),
  v.metadata({ ref: 'VideoMetadataList' }),
)

export type VideoMetadataList = v.InferOutput<typeof VideoMetadataListSchema>

export const AudioMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Codec: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The audio codec used to encode or decode the audio stream. '),
          ),
        ]),
        DurationMillis: v.intersect([
          ULongSchema,
          v.pipe(v.any(), v.description('The duration of the audio stream in milliseconds.')),
        ]),
        SampleRate: v.intersect([
          ULongSchema,
          v.pipe(v.any(), v.description('The sample rate for the audio stream.')),
        ]),
        NumberOfChannels: v.intersect([
          ULongSchema,
          v.pipe(v.any(), v.description('The number of audio channels in the segment.')),
        ]),
      }),
    ),
    v.description(
      'Metadata information about an audio stream. An array of <code>AudioMetadata</code> objects for the audio streams found in a stored video is returned by <a>GetSegmentDetection</a>. ',
    ),
  ),
  v.metadata({ ref: 'AudioMetadata' }),
)

export type AudioMetadata = v.InferOutput<typeof AudioMetadataSchema>

export const AudioMetadataListSchema = v.pipe(
  v.array(AudioMetadataSchema),
  v.metadata({ ref: 'AudioMetadataList' }),
)

export type AudioMetadataList = v.InferOutput<typeof AudioMetadataListSchema>

export const SegmentTypeSchema = v.pipe(
  v.picklist(['TECHNICAL_CUE', 'SHOT']),
  v.metadata({ ref: 'SegmentType' }),
)

export type SegmentType = v.InferOutput<typeof SegmentTypeSchema>

export const TimecodeSchema = v.pipe(v.string(), v.metadata({ ref: 'Timecode' }))

export type Timecode = v.InferOutput<typeof TimecodeSchema>

export const TechnicalCueTypeSchema = v.pipe(
  v.picklist([
    'ColorBars',
    'EndCredits',
    'BlackFrames',
    'OpeningCredits',
    'StudioLogo',
    'Slate',
    'Content',
  ]),
  v.metadata({ ref: 'TechnicalCueType' }),
)

export type TechnicalCueType = v.InferOutput<typeof TechnicalCueTypeSchema>

export const SegmentConfidenceSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(50),
    v.maxValue(100),
  ),
  v.metadata({ ref: 'SegmentConfidence' }),
)

export type SegmentConfidence = v.InferOutput<typeof SegmentConfidenceSchema>

export const TechnicalCueSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          TechnicalCueTypeSchema,
          v.pipe(v.any(), v.description('The type of the technical cue.')),
        ]),
        Confidence: v.intersect([
          SegmentConfidenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that Amazon Rekognition Video has in the accuracy of the detected segment.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a technical cue segment. For more information, see <a>SegmentDetection</a>.',
    ),
  ),
  v.metadata({ ref: 'TechnicalCueSegment' }),
)

export type TechnicalCueSegment = v.InferOutput<typeof TechnicalCueSegmentSchema>

export const ShotSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Index: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description('An Identifier for a shot detection segment detected in a video. '),
          ),
        ]),
        Confidence: v.intersect([
          SegmentConfidenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence that Amazon Rekognition Video has in the accuracy of the detected segment.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a shot detection segment detected in a video. For more information, see <a>SegmentDetection</a>.',
    ),
  ),
  v.metadata({ ref: 'ShotSegment' }),
)

export type ShotSegment = v.InferOutput<typeof ShotSegmentSchema>

export const SegmentDetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          SegmentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of the segment. Valid values are <code>TECHNICAL_CUE</code> and <code>SHOT</code>.',
            ),
          ),
        ]),
        StartTimestampMillis: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The start time of the detected segment in milliseconds from the start of the video. This value is rounded down. For example, if the actual timestamp is 100.6667 milliseconds, Amazon Rekognition Video returns a value of 100 millis.',
            ),
          ),
        ]),
        EndTimestampMillis: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The end time of the detected segment, in milliseconds, from the start of the video. This value is rounded down.',
            ),
          ),
        ]),
        DurationMillis: v.intersect([
          ULongSchema,
          v.pipe(v.any(), v.description('The duration of the detected segment in milliseconds. ')),
        ]),
        StartTimecodeSMPTE: v.intersect([
          TimecodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The frame-accurate SMPTE timecode, from the start of a video, for the start of a detected segment. <code>StartTimecode</code> is in <i>HH:MM:SS:fr</i> format (and <i>;fr</i> for drop frame-rates). ',
            ),
          ),
        ]),
        EndTimecodeSMPTE: v.intersect([
          TimecodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The frame-accurate SMPTE timecode, from the start of a video, for the end of a detected segment. <code>EndTimecode</code> is in <i>HH:MM:SS:fr</i> format (and <i>;fr</i> for drop frame-rates).',
            ),
          ),
        ]),
        DurationSMPTE: v.intersect([
          TimecodeSchema,
          v.pipe(
            v.any(),
            v.description('The duration of the timecode for the detected segment in SMPTE format.'),
          ),
        ]),
        TechnicalCueSegment: v.intersect([
          TechnicalCueSegmentSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the segment is a technical cue, contains information about the technical cue.',
            ),
          ),
        ]),
        ShotSegment: v.intersect([
          ShotSegmentSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the segment is a shot detection, contains information about the shot detection.',
            ),
          ),
        ]),
        StartFrameNumber: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The frame number of the start of a video segment, using a frame index that starts with 0. ',
            ),
          ),
        ]),
        EndFrameNumber: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The frame number at the end of a video segment, using a frame index that starts with 0. ',
            ),
          ),
        ]),
        DurationFrames: v.intersect([
          ULongSchema,
          v.pipe(v.any(), v.description(' The duration of a video segment, expressed in frames. ')),
        ]),
      }),
    ),
    v.description(
      'A technical cue or shot detection segment detected in a video. An array of <code>SegmentDetection</code> objects containing all segments detected in a stored video is returned by <a>GetSegmentDetection</a>. ',
    ),
  ),
  v.metadata({ ref: 'SegmentDetection' }),
)

export type SegmentDetection = v.InferOutput<typeof SegmentDetectionSchema>

export const SegmentDetectionsSchema = v.pipe(
  v.array(SegmentDetectionSchema),
  v.metadata({ ref: 'SegmentDetections' }),
)

export type SegmentDetections = v.InferOutput<typeof SegmentDetectionsSchema>

export const SegmentTypeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          SegmentTypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of a segment (technical cue or shot detection).'),
          ),
        ]),
        ModelVersion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The version of the model used to detect segments.')),
        ]),
      }),
    ),
    v.description(
      'Information about the type of a segment requested in a call to <a>StartSegmentDetection</a>. An array of <code>SegmentTypeInfo</code> objects is returned by the response from <a>GetSegmentDetection</a>.',
    ),
  ),
  v.metadata({ ref: 'SegmentTypeInfo' }),
)

export type SegmentTypeInfo = v.InferOutput<typeof SegmentTypeInfoSchema>

export const SegmentTypesInfoSchema = v.pipe(
  v.array(SegmentTypeInfoSchema),
  v.metadata({ ref: 'SegmentTypesInfo' }),
)

export type SegmentTypesInfo = v.InferOutput<typeof SegmentTypesInfoSchema>

export const GetSegmentDetectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobStatus: v.intersect([
        VideoJobStatusSchema,
        v.pipe(v.any(), v.description('Current status of the segment detection job.')),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
          ),
        ),
      ]),
      VideoMetadata: v.intersect([
        VideoMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Currently, Amazon Rekognition Video returns a single object in the <code>VideoMetadata</code> array. The object contains information about the video stream in the input file that Amazon Rekognition Video chose to analyze. The <code>VideoMetadata</code> object includes the video codec, video format and other information. Video metadata is returned in each page of information returned by <code>GetSegmentDetection</code>.',
          ),
        ),
      ]),
      AudioMetadata: v.intersect([
        AudioMetadataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects. There can be multiple audio streams. Each <code>AudioMetadata</code> object contains metadata for a single audio stream. Audio information in an <code>AudioMetadata</code> objects includes the audio codec, the number of audio channels, the duration of the audio stream, and the sample rate. Audio metadata is returned in each page of information returned by <code>GetSegmentDetection</code>.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of text.',
          ),
        ),
      ]),
      Segments: v.intersect([
        SegmentDetectionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of segments detected in a video. The array is sorted by the segment types (TECHNICAL_CUE or SHOT) specified in the <code>SegmentTypes</code> input parameter of <code>StartSegmentDetection</code>. Within each segment type the array is sorted by timestamp values.',
          ),
        ),
      ]),
      SelectedSegmentTypes: v.intersect([
        SegmentTypesInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array containing the segment types requested in the call to <code>StartSegmentDetection</code>. ',
          ),
        ),
      ]),
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Job identifier for the segment detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartSegmentDetection.',
          ),
        ),
      ]),
      Video: VideoSchema,
      JobTag: v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'A job identifier specified in the call to StartSegmentDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSegmentDetectionResponse' }),
)

export type GetSegmentDetectionResponse = v.InferOutput<typeof GetSegmentDetectionResponseSchema>

export const GetSegmentDetectionRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartSegmentDetection</code>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of text.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetSegmentDetectionRequest' }),
)

export type GetSegmentDetectionRequest = v.InferOutput<typeof GetSegmentDetectionRequestSchema>

export const TextDetectionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds from the start of the video, that the text was detected. Note that <code>Timestamp</code> is not guaranteed to be accurate to the individual frame where the text first appears.',
            ),
          ),
        ]),
        TextDetection: v.intersect([
          TextDetectionSchema,
          v.pipe(v.any(), v.description('Details about text detected in a video.')),
        ]),
      }),
    ),
    v.description(
      'Information about text detected in a video. Incudes the detected text, the time in milliseconds from the start of the video that the text was detected, and where it was detected on the screen.',
    ),
  ),
  v.metadata({ ref: 'TextDetectionResult' }),
)

export type TextDetectionResult = v.InferOutput<typeof TextDetectionResultSchema>

export const TextDetectionResultsSchema = v.pipe(
  v.array(TextDetectionResultSchema),
  v.metadata({ ref: 'TextDetectionResults' }),
)

export type TextDetectionResults = v.InferOutput<typeof TextDetectionResultsSchema>

export const GetTextDetectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobStatus: v.intersect([
        VideoJobStatusSchema,
        v.pipe(v.any(), v.description('Current status of the text detection job.')),
      ]),
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the job fails, <code>StatusMessage</code> provides a descriptive error message.',
          ),
        ),
      ]),
      VideoMetadata: VideoMetadataSchema,
      TextDetections: v.intersect([
        TextDetectionResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of text detected in the video. Each element contains the detected text, the time in milliseconds from the start of the video that the text was detected, and where it was detected on the screen.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of text.',
          ),
        ),
      ]),
      TextModelVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Version number of the text detection model that was used to detect text.'),
        ),
      ]),
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Job identifier for the text detection operation for which you want to obtain results. The job identifer is returned by an initial call to StartTextDetection.',
          ),
        ),
      ]),
      Video: VideoSchema,
      JobTag: v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'A job identifier specified in the call to StartTextDetection and returned in the job completion notification sent to your Amazon Simple Notification Service topic.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTextDetectionResponse' }),
)

export type GetTextDetectionResponse = v.InferOutput<typeof GetTextDetectionResponseSchema>

export const GetTextDetectionRequestSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartTextDetection</code>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of results to return per paginated call. The largest value you can specify is 1000.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there are more labels to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of text.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetTextDetectionRequest' }),
)

export type GetTextDetectionRequest = v.InferOutput<typeof GetTextDetectionRequestSchema>

export const FaceRecordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Face: v.intersect([
          FaceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the face properties such as the bounding box, face ID, image ID of the input image, and external image ID that you assigned. ',
            ),
          ),
        ]),
        FaceDetail: v.intersect([
          FaceDetailSchema,
          v.pipe(
            v.any(),
            v.description(
              'Structure containing attributes of the face that the algorithm detected.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "Object containing both the face metadata (stored in the backend database), and facial attributes that are detected but aren't stored in the database.",
    ),
  ),
  v.metadata({ ref: 'FaceRecord' }),
)

export type FaceRecord = v.InferOutput<typeof FaceRecordSchema>

export const FaceRecordListSchema = v.pipe(
  v.array(FaceRecordSchema),
  v.metadata({ ref: 'FaceRecordList' }),
)

export type FaceRecordList = v.InferOutput<typeof FaceRecordListSchema>

export const ReasonSchema = v.pipe(
  v.picklist([
    'EXCEEDS_MAX_FACES',
    'EXTREME_POSE',
    'LOW_BRIGHTNESS',
    'LOW_SHARPNESS',
    'LOW_CONFIDENCE',
    'SMALL_BOUNDING_BOX',
    'LOW_FACE_QUALITY',
  ]),
  v.metadata({ ref: 'Reason' }),
)

export type Reason = v.InferOutput<typeof ReasonSchema>

export const ReasonsSchema = v.pipe(v.array(ReasonSchema), v.metadata({ ref: 'Reasons' }))

export type Reasons = v.InferOutput<typeof ReasonsSchema>

export const UnindexedFaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Reasons: v.intersect([
          ReasonsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>An array of reasons that specify why a face wasn't indexed. </p> <ul> <li> <p>EXTREME_POSE - The face is at a pose that can't be detected. For example, the head is turned too far away from the camera.</p> </li> <li> <p>EXCEEDS_MAX_FACES - The number of faces detected is already higher than that specified by the <code>MaxFaces</code> input parameter for <code>IndexFaces</code>.</p> </li> <li> <p>LOW_BRIGHTNESS - The image is too dark.</p> </li> <li> <p>LOW_SHARPNESS - The image is too blurry.</p> </li> <li> <p>LOW_CONFIDENCE - The face was detected with a low confidence.</p> </li> <li> <p>SMALL_BOUNDING_BOX - The bounding box around the face is too small.</p> </li> </ul>",
            ),
          ),
        ]),
        FaceDetail: v.intersect([
          FaceDetailSchema,
          v.pipe(
            v.any(),
            v.description(
              "The structure that contains attributes of a face that <code>IndexFaces</code>detected, but didn't index. ",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "A face that <a>IndexFaces</a> detected, but didn't index. Use the <code>Reasons</code> response attribute to determine why a face wasn't indexed.",
    ),
  ),
  v.metadata({ ref: 'UnindexedFace' }),
)

export type UnindexedFace = v.InferOutput<typeof UnindexedFaceSchema>

export const UnindexedFacesSchema = v.pipe(
  v.array(UnindexedFaceSchema),
  v.metadata({ ref: 'UnindexedFaces' }),
)

export type UnindexedFaces = v.InferOutput<typeof UnindexedFacesSchema>

export const IndexFacesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceRecords: v.intersect([
          FaceRecordListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of faces detected and added to the collection. For more information, see Searching Faces in a Collection in the Amazon Rekognition Developer Guide. ',
            ),
          ),
        ]),
        OrientationCorrection: v.intersect([
          OrientationCorrectionSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If your collection is associated with a face detection model that's later than version 3.0, the value of <code>OrientationCorrection</code> is always null and no orientation information is returned.</p> <p>If your collection is associated with a face detection model that's version 3.0 or earlier, the following applies:</p> <ul> <li> <p>If the input image is in .jpeg format, it might contain exchangeable image file format (Exif) metadata that includes the image's orientation. Amazon Rekognition uses this orientation information to perform image correction - the bounding box coordinates are translated to represent object locations after the orientation information in the Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata. The value of <code>OrientationCorrection</code> is null.</p> </li> <li> <p>If the image doesn't contain orientation information in its Exif metadata, Amazon Rekognition returns an estimated orientation (ROTATE_0, ROTATE_90, ROTATE_180, ROTATE_270). Amazon Rekognition doesn’t perform image correction for images. The bounding box coordinates aren't translated and represent the object locations before the image is rotated.</p> </li> </ul> <p>Bounding box information is returned in the <code>FaceRecords</code> array. You can get the version of the face detection model by calling <a>DescribeCollection</a>. </p>",
            ),
          ),
        ]),
        FaceModelVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The version number of the face detection model that's associated with the input collection (<code>CollectionId</code>).",
            ),
          ),
        ]),
        UnindexedFaces: v.intersect([
          UnindexedFacesSchema,
          v.pipe(
            v.any(),
            v.description(
              "An array of faces that were detected in the image but weren't indexed. They weren't indexed because the quality filter identified them as low quality, or the <code>MaxFaces</code> request parameter filtered them out. To use the quality filter, you specify the <code>QualityFilter</code> request parameter.",
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
                Pose: {
                  Pitch: -4.683138370513916,
                  Roll: 2.1029529571533203,
                  Yaw: 6.716655254364014,
                },
                Quality: { Brightness: 34.951698303222656, Sharpness: 160 },
              },
            },
          ],
          OrientationCorrection: 'ROTATE_0',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'IndexFacesResponse' }),
)

export type IndexFacesResponse = v.InferOutput<typeof IndexFacesResponseSchema>

export const MaxFacesToIndexSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'MaxFacesToIndex' }),
)

export type MaxFacesToIndex = v.InferOutput<typeof MaxFacesToIndexSchema>

export const IndexFacesRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of an existing collection to which you want to add the faces that are detected in the input images.',
        ),
      ),
    ]),
    Image: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes isn't supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>",
        ),
      ),
    ]),
    ExternalImageId: v.optional(
      v.intersect([
        ExternalImageIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID you want to assign to all the faces detected in the image.'),
        ),
      ]),
    ),
    DetectionAttributes: v.optional(
      v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of facial attributes you want to be returned. A <code>DEFAULT</code> subset of facial attributes - <code>BoundingBox</code>, <code>Confidence</code>, <code>Pose</code>, <code>Quality</code>, and <code>Landmarks</code> - will always be returned. You can request for specific facial attributes (in addition to the default list) - by using <code>["DEFAULT", "FACE_OCCLUDED"]</code> or just <code>["FACE_OCCLUDED"]</code>. You can request for all facial attributes by using <code>["ALL"]</code>. Requesting more attributes may increase response time.</p> <p>If you provide both, <code>["ALL", "DEFAULT"]</code>, the service uses a logical AND operator to determine which attributes to return (in this case, all attributes). </p>',
          ),
        ),
      ]),
    ),
    MaxFaces: v.optional(
      v.intersect([
        MaxFacesToIndexSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The maximum number of faces to index. The value of <code>MaxFaces</code> must be greater than or equal to 1. <code>IndexFaces</code> returns no more than 100 detected faces in an image, even if you specify a larger value for <code>MaxFaces</code>.</p> <p>If <code>IndexFaces</code> detects more faces than the value of <code>MaxFaces</code>, the faces with the lowest quality are filtered out first. If there are still more faces than the value of <code>MaxFaces</code>, the faces with the smallest bounding boxes are filtered out (up to the number that's needed to satisfy the value of <code>MaxFaces</code>). Information about the unindexed faces is available in the <code>UnindexedFaces</code> array. </p> <p>The faces that are returned by <code>IndexFaces</code> are sorted by the largest face bounding box size to the smallest size, in descending order.</p> <p> <code>MaxFaces</code> can be used with a collection associated with any version of the face model.</p>",
          ),
        ),
      ]),
    ),
    QualityFilter: v.optional(
      v.intersect([
        QualityFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't indexed. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The default value is <code>AUTO</code>. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'IndexFacesRequest' }),
)

export type IndexFacesRequest = v.InferOutput<typeof IndexFacesRequestSchema>

export const CollectionIdListSchema = v.pipe(
  v.array(CollectionIdSchema),
  v.metadata({ ref: 'CollectionIdList' }),
)

export type CollectionIdList = v.InferOutput<typeof CollectionIdListSchema>

export const FaceModelVersionListSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'FaceModelVersionList' }),
)

export type FaceModelVersionList = v.InferOutput<typeof FaceModelVersionListSchema>

export const ListCollectionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CollectionIds: v.intersect([
          CollectionIdListSchema,
          v.pipe(v.any(), v.description('An array of collection IDs.')),
        ]),
        NextToken: v.intersect([
          PaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the result is truncated, the response provides a <code>NextToken</code> that you can use in the subsequent request to fetch the next set of collection IDs.',
            ),
          ),
        ]),
        FaceModelVersions: v.intersect([
          FaceModelVersionListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Version numbers of the face detection models associated with the collections in the array <code>CollectionIds</code>. For example, the value of <code>FaceModelVersions[2]</code> is the version number for the face detection model used by the collection in <code>CollectionId[2]</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({ examples: [{ CollectionIds: ['myphotos'] }] }),
  ),
  v.metadata({ ref: 'ListCollectionsResponse' }),
)

export type ListCollectionsResponse = v.InferOutput<typeof ListCollectionsResponseSchema>

export const PageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4096)),
  v.metadata({ ref: 'PageSize' }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const ListCollectionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Pagination token from the previous response.')),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('Maximum number of collection IDs to return. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCollectionsRequest' }),
)

export type ListCollectionsRequest = v.InferOutput<typeof ListCollectionsRequestSchema>

export const DatasetEntrySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\{.*\}$/), v.minCodePoints(1), v.maxCodePoints(100000)),
  v.metadata({ ref: 'DatasetEntry' }),
)

export type DatasetEntry = v.InferOutput<typeof DatasetEntrySchema>

export const DatasetEntriesSchema = v.pipe(
  v.array(DatasetEntrySchema),
  v.metadata({ ref: 'DatasetEntries' }),
)

export type DatasetEntries = v.InferOutput<typeof DatasetEntriesSchema>

export const ListDatasetEntriesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatasetEntries: v.intersect([
          DatasetEntriesSchema,
          v.pipe(v.any(), v.description(' A list of entries (images) in the dataset. ')),
        ]),
        NextToken: v.intersect([
          ExtendedPaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          DatasetEntries: [
            '{"source-ref":"s3://custom-labels-console-us-east-1-1111111111/assets/flowers_1_train_dataset/camellia4.jpg","camellia":1,"camellia-metadata":{"confidence":1,"job-name":"labeling-job/camellia","class-name":"camellia","human-annotated":"yes","creation-date":"2021-07-11T03:32:13.456Z","type":"groundtruth/image-classification"},"with_leaves":1,"with_leaves-metadata":{"confidence":1,"job-name":"labeling-job/with_leaves","class-name":"with_leaves","human-annotated":"yes","creation-date":"2021-07-11T03:32:13.456Z","type":"groundtruth/image-classification"},"cl-metadata":{"is_labeled":true}}',
          ],
          NextToken: '',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListDatasetEntriesResponse' }),
)

export type ListDatasetEntriesResponse = v.InferOutput<typeof ListDatasetEntriesResponseSchema>

export const DatasetLabelSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.{1,}/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'DatasetLabel' }),
)

export type DatasetLabel = v.InferOutput<typeof DatasetLabelSchema>

export const DatasetLabelsSchema = v.pipe(
  v.pipe(v.array(DatasetLabelSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'DatasetLabels' }),
)

export type DatasetLabels = v.InferOutput<typeof DatasetLabelsSchema>

export const IsLabeledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsLabeled' }))

export type IsLabeled = v.InferOutput<typeof IsLabeledSchema>

export const QueryStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'QueryString' }),
)

export type QueryString = v.InferOutput<typeof QueryStringSchema>

export const HasErrorsSchema = v.pipe(v.boolean(), v.metadata({ ref: 'HasErrors' }))

export type HasErrors = v.InferOutput<typeof HasErrorsSchema>

export const ListDatasetEntriesPageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ListDatasetEntriesPageSize' }),
)

export type ListDatasetEntriesPageSize = v.InferOutput<typeof ListDatasetEntriesPageSizeSchema>

export const ListDatasetEntriesRequestSchema = v.pipe(
  v.object({
    DatasetArn: v.intersect([
      DatasetArnSchema,
      v.pipe(
        v.any(),
        v.description(' The Amazon Resource Name (ARN) for the dataset that you want to use. '),
      ),
    ]),
    ContainsLabels: v.optional(
      v.intersect([
        DatasetLabelsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a label filter for the response. The response includes an entry only if one or more of the labels in <code>ContainsLabels</code> exist in the entry. ',
          ),
        ),
      ]),
    ),
    Labeled: v.optional(
      v.intersect([
        IsLabeledSchema,
        v.pipe(
          v.any(),
          v.description(
            " Specify <code>true</code> to get only the JSON Lines where the image is labeled. Specify <code>false</code> to get only the JSON Lines where the image isn't labeled. If you don't specify <code>Labeled</code>, <code>ListDatasetEntries</code> returns JSON Lines for labeled and unlabeled images. ",
          ),
        ),
      ]),
    ),
    SourceRefContains: v.optional(
      v.intersect([
        QueryStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, <code>ListDatasetEntries</code> only returns JSON Lines where the value of <code>SourceRefContains</code> is part of the <code>source-ref</code> field. The <code>source-ref</code> field contains the Amazon S3 location of the image. You can use <code>SouceRefContains</code> for tasks such as getting the JSON Line for a single image, or gettting JSON Lines for all images within a specific folder.',
          ),
        ),
      ]),
    ),
    HasErrors: v.optional(
      v.intersect([
        HasErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an error filter for the response. Specify <code>True</code> to only include entries that have errors. ',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        ExtendedPaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        ListDatasetEntriesPageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListDatasetEntriesRequest' }),
)

export type ListDatasetEntriesRequest = v.InferOutput<typeof ListDatasetEntriesRequestSchema>

export const DatasetLabelStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EntryCount: v.intersect([
          UIntegerSchema,
          v.pipe(v.any(), v.description(' The total number of images that use the label. ')),
        ]),
        BoundingBoxCount: v.intersect([
          UIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The total number of images that have the label assigned to a bounding box. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Statistics about a label used in a dataset. For more information, see <a>DatasetLabelDescription</a>. ',
    ),
  ),
  v.metadata({ ref: 'DatasetLabelStats' }),
)

export type DatasetLabelStats = v.InferOutput<typeof DatasetLabelStatsSchema>

export const DatasetLabelDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LabelName: v.intersect([
          DatasetLabelSchema,
          v.pipe(v.any(), v.description(' The name of the label. ')),
        ]),
        LabelStats: v.intersect([
          DatasetLabelStatsSchema,
          v.pipe(v.any(), v.description(' Statistics about the label. ')),
        ]),
      }),
    ),
    v.description(
      ' Describes a dataset label. For more information, see <a>ListDatasetLabels</a>. ',
    ),
  ),
  v.metadata({ ref: 'DatasetLabelDescription' }),
)

export type DatasetLabelDescription = v.InferOutput<typeof DatasetLabelDescriptionSchema>

export const DatasetLabelDescriptionsSchema = v.pipe(
  v.array(DatasetLabelDescriptionSchema),
  v.metadata({ ref: 'DatasetLabelDescriptions' }),
)

export type DatasetLabelDescriptions = v.InferOutput<typeof DatasetLabelDescriptionsSchema>

export const ListDatasetLabelsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatasetLabelDescriptions: v.intersect([
          DatasetLabelDescriptionsSchema,
          v.pipe(v.any(), v.description(' A list of the labels in the dataset. ')),
        ]),
        NextToken: v.intersect([
          ExtendedPaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          DatasetLabelDescriptions: [
            { LabelName: 'camellia', LabelStats: { EntryCount: 1 } },
            { LabelName: 'with_leaves', LabelStats: { EntryCount: 2 } },
            { LabelName: 'mediterranean_spurge', LabelStats: { EntryCount: 1 } },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListDatasetLabelsResponse' }),
)

export type ListDatasetLabelsResponse = v.InferOutput<typeof ListDatasetLabelsResponseSchema>

export const ListDatasetLabelsPageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ListDatasetLabelsPageSize' }),
)

export type ListDatasetLabelsPageSize = v.InferOutput<typeof ListDatasetLabelsPageSizeSchema>

export const ListDatasetLabelsRequestSchema = v.pipe(
  v.object({
    DatasetArn: v.intersect([
      DatasetArnSchema,
      v.pipe(
        v.any(),
        v.description(' The Amazon Resource Name (ARN) of the dataset that you want to use. '),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        ExtendedPaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        ListDatasetLabelsPageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return per paginated call. The largest value you can specify is 100. If you specify a value greater than 100, a ValidationException error occurs. The default value is 100. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListDatasetLabelsRequest' }),
)

export type ListDatasetLabelsRequest = v.InferOutput<typeof ListDatasetLabelsRequestSchema>

export const FaceListSchema = v.pipe(v.array(FaceSchema), v.metadata({ ref: 'FaceList' }))

export type FaceList = v.InferOutput<typeof FaceListSchema>

export const ListFacesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Faces: v.intersect([
          FaceListSchema,
          v.pipe(v.any(), v.description('An array of <code>Face</code> objects. ')),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of faces.',
            ),
          ),
        ]),
        FaceModelVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListFacesResponse' }),
)

export type ListFacesResponse = v.InferOutput<typeof ListFacesResponseSchema>

export const ListFacesRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('ID of the collection from which to list the faces.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more data to retrieve), Amazon Rekognition returns a pagination token in the response. You can use this pagination token to retrieve the next set of faces.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('Maximum number of faces to return.')),
      ]),
    ),
    UserId: v.optional(
      v.intersect([
        UserIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of user IDs to filter results with when listing faces in a collection.',
          ),
        ),
      ]),
    ),
    FaceIds: v.optional(
      v.intersect([
        FaceIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of face IDs to filter results with when listing faces in a collection.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFacesRequest' }),
)

export type ListFacesRequest = v.InferOutput<typeof ListFacesRequestSchema>

export const ProjectPolicyDocumentSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
    v.minCodePoints(1),
    v.maxCodePoints(2000),
  ),
  v.metadata({ ref: 'ProjectPolicyDocument' }),
)

export type ProjectPolicyDocument = v.InferOutput<typeof ProjectPolicyDocumentSchema>

export const ProjectPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectArn: v.intersect([
          ProjectArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the project to which the project policy is attached.',
            ),
          ),
        ]),
        PolicyName: v.intersect([
          ProjectPolicyNameSchema,
          v.pipe(v.any(), v.description('The name of the project policy.')),
        ]),
        PolicyRevisionId: v.intersect([
          ProjectPolicyRevisionIdSchema,
          v.pipe(v.any(), v.description('The revision ID of the project policy.')),
        ]),
        PolicyDocument: v.intersect([
          ProjectPolicyDocumentSchema,
          v.pipe(v.any(), v.description('The JSON document for the project policy.')),
        ]),
        CreationTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The Unix datetime for the creation of the project policy.'),
          ),
        ]),
        LastUpdatedTimestamp: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The Unix datetime for when the project policy was last updated. '),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a project policy in the response from <a>ListProjectPolicies</a>. </p> <p> </p>',
    ),
  ),
  v.metadata({ ref: 'ProjectPolicy' }),
)

export type ProjectPolicy = v.InferOutput<typeof ProjectPolicySchema>

export const ProjectPoliciesSchema = v.pipe(
  v.array(ProjectPolicySchema),
  v.metadata({ ref: 'ProjectPolicies' }),
)

export type ProjectPolicies = v.InferOutput<typeof ProjectPoliciesSchema>

export const ListProjectPoliciesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProjectPolicies: v.intersect([
          ProjectPoliciesSchema,
          v.pipe(v.any(), v.description('A list of project policies attached to the project.')),
        ]),
        NextToken: v.intersect([
          ExtendedPaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the response is truncated, Amazon Rekognition returns this token that you can use in the subsequent request to retrieve the next set of project policies.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListProjectPoliciesResponse' }),
)

export type ListProjectPoliciesResponse = v.InferOutput<typeof ListProjectPoliciesResponseSchema>

export const ListProjectPoliciesPageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
  v.metadata({ ref: 'ListProjectPoliciesPageSize' }),
)

export type ListProjectPoliciesPageSize = v.InferOutput<typeof ListProjectPoliciesPageSizeSchema>

export const ListProjectPoliciesRequestSchema = v.pipe(
  v.object({
    ProjectArn: v.intersect([
      ProjectArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the project for which you want to list the project policies.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        ExtendedPaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there is more results to retrieve), Amazon Rekognition Custom Labels returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        ListProjectPoliciesPageSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return per paginated call. The largest value you can specify is 5. If you specify a value greater than 5, a ValidationException error occurs. The default value is 5. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListProjectPoliciesRequest' }),
)

export type ListProjectPoliciesRequest = v.InferOutput<typeof ListProjectPoliciesRequestSchema>

export const StreamProcessorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StreamProcessorNameSchema,
          v.pipe(v.any(), v.description('Name of the Amazon Rekognition stream processor. ')),
        ]),
        Status: v.intersect([
          StreamProcessorStatusSchema,
          v.pipe(
            v.any(),
            v.description('Current status of the Amazon Rekognition stream processor.'),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that recognizes faces or labels in a streaming video. An Amazon Rekognition stream processor is created by a call to <a>CreateStreamProcessor</a>. The request parameters for <code>CreateStreamProcessor</code> describe the Kinesis video stream source for the streaming video, face recognition parameters, and where to stream the analysis resullts. ',
    ),
  ),
  v.metadata({ ref: 'StreamProcessor' }),
)

export type StreamProcessor = v.InferOutput<typeof StreamProcessorSchema>

export const StreamProcessorListSchema = v.pipe(
  v.array(StreamProcessorSchema),
  v.metadata({ ref: 'StreamProcessorList' }),
)

export type StreamProcessorList = v.InferOutput<typeof StreamProcessorListSchema>

export const ListStreamProcessorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Rekognition Video returns this token that you can use in the subsequent request to retrieve the next set of stream processors. ',
          ),
        ),
      ]),
      StreamProcessors: v.intersect([
        StreamProcessorListSchema,
        v.pipe(v.any(), v.description('List of stream processors that you have created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListStreamProcessorsResponse' }),
)

export type ListStreamProcessorsResponse = v.InferOutput<typeof ListStreamProcessorsResponseSchema>

export const ListStreamProcessorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the previous response was incomplete (because there are more stream processors to retrieve), Amazon Rekognition Video returns a pagination token in the response. You can use this pagination token to retrieve the next set of stream processors. ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of stream processors you want Amazon Rekognition Video to return in the response. The default is 1000. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListStreamProcessorsRequest' }),
)

export type ListStreamProcessorsRequest = v.InferOutput<typeof ListStreamProcessorsRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description(' A list of key-value tags assigned to the resource. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Amazon Resource Name (ARN) of the model, collection, or stream processor that contains the tags that you want a list of. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserId: v.intersect([
          UserIdSchema,
          v.pipe(
            v.any(),
            v.description(' A provided ID for the User. Unique within the collection.'),
          ),
        ]),
        UserStatus: v.intersect([
          UserStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Communicates if the UserID has been updated with latest set of faces to be associated with the UserID. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Metadata of the user stored in a collection.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserListSchema = v.pipe(
  v.pipe(v.array(UserSchema), v.maxLength(500)),
  v.metadata({ ref: 'UserList' }),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const ListUsersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Users: v.intersect([
          UserListSchema,
          v.pipe(
            v.any(),
            v.description('List of UsersID associated with the specified collection.'),
          ),
        ]),
        NextToken: v.intersect([
          PaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A pagination token to be used with the subsequent request if the response is truncated.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          NextToken: 'MGYZLAHX1T5a....',
          Users: [
            { UserId: 'demoUser4', UserStatus: 'CREATED' },
            { UserId: 'demoUser2', UserStatus: 'CREATED' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListUsersResponse' }),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const MaxUserResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
  v.metadata({ ref: 'MaxUserResults' }),
)

export type MaxUserResults = v.InferOutput<typeof MaxUserResultsSchema>

export const ListUsersRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('The ID of an existing collection.')),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxUserResultsSchema,
        v.pipe(v.any(), v.description('Maximum number of UsersID to return. ')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Pagingation token to receive the next set of UsersID.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListUsersRequest' }),
)

export type ListUsersRequest = v.InferOutput<typeof ListUsersRequestSchema>

export const PutProjectPolicyResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PolicyRevisionId: v.intersect([
          ProjectPolicyRevisionIdSchema,
          v.pipe(v.any(), v.description('The ID of the project policy.')),
        ]),
      }),
    ),
    v.metadata({ examples: [{ PolicyRevisionId: '0123456789abcdef' }] }),
  ),
  v.metadata({ ref: 'PutProjectPolicyResponse' }),
)

export type PutProjectPolicyResponse = v.InferOutput<typeof PutProjectPolicyResponseSchema>

export const PutProjectPolicyRequestSchema = v.pipe(
  v.object({
    ProjectArn: v.intersect([
      ProjectArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the project that the project policy is attached to.',
        ),
      ),
    ]),
    PolicyName: v.intersect([
      ProjectPolicyNameSchema,
      v.pipe(v.any(), v.description('A name for the policy.')),
    ]),
    PolicyRevisionId: v.optional(
      v.intersect([
        ProjectPolicyRevisionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The revision ID for the Project Policy. Each time you modify a policy, Amazon Rekognition Custom Labels generates and assigns a new <code>PolicyRevisionId</code> and then deletes the previous version of the policy.',
          ),
        ),
      ]),
    ),
    PolicyDocument: v.intersect([
      ProjectPolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          'A resource policy to add to the model. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html">IAM JSON policy reference</a>. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutProjectPolicyRequest' }),
)

export type PutProjectPolicyRequest = v.InferOutput<typeof PutProjectPolicyRequestSchema>

export const MalformedPolicyDocumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MalformedPolicyDocumentException' }),
)

export type MalformedPolicyDocumentException = v.InferOutput<
  typeof MalformedPolicyDocumentExceptionSchema
>

export const CelebritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Urls: v.intersect([
          UrlsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of URLs pointing to additional information about the celebrity. If there is no additional information about the celebrity, this list is empty.',
            ),
          ),
        ]),
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the celebrity.')),
        ]),
        Id: v.intersect([
          RekognitionUniqueIdSchema,
          v.pipe(v.any(), v.description('A unique identifier for the celebrity. ')),
        ]),
        Face: v.intersect([
          ComparedFaceSchema,
          v.pipe(
            v.any(),
            v.description(
              "Provides information about the celebrity's face, such as its location on the image.",
            ),
          ),
        ]),
        MatchConfidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The confidence, in percentage, that Amazon Rekognition has that the recognized face is the celebrity.',
            ),
          ),
        ]),
        KnownGender: KnownGenderSchema,
      }),
    ),
    v.description(
      'Provides information about a celebrity recognized by the <a>RecognizeCelebrities</a> operation.',
    ),
  ),
  v.metadata({ ref: 'Celebrity' }),
)

export type Celebrity = v.InferOutput<typeof CelebritySchema>

export const CelebrityListSchema = v.pipe(
  v.array(CelebritySchema),
  v.metadata({ ref: 'CelebrityList' }),
)

export type CelebrityList = v.InferOutput<typeof CelebrityListSchema>

export const ComparedFaceListSchema = v.pipe(
  v.array(ComparedFaceSchema),
  v.metadata({ ref: 'ComparedFaceList' }),
)

export type ComparedFaceList = v.InferOutput<typeof ComparedFaceListSchema>

export const RecognizeCelebritiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      CelebrityFaces: v.intersect([
        CelebrityListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details about each celebrity found in the image. Amazon Rekognition can detect a maximum of 64 celebrities in an image. Each celebrity object includes the following attributes: <code>Face</code>, <code>Confidence</code>, <code>Emotions</code>, <code>Landmarks</code>, <code>Pose</code>, <code>Quality</code>, <code>Smile</code>, <code>Id</code>, <code>KnownGender</code>, <code>MatchConfidence</code>, <code>Name</code>, <code>Urls</code>.',
          ),
        ),
      ]),
      UnrecognizedFaces: v.intersect([
        ComparedFaceListSchema,
        v.pipe(v.any(), v.description('Details about each unrecognized face in the image.')),
      ]),
      OrientationCorrection: v.intersect([
        OrientationCorrectionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<note> <p>Support for estimating image orientation using the the OrientationCorrection field has ceased as of August 2021. Any returned values for this field included in an API response will always be NULL.</p> </note> <p>The orientation of the input image (counterclockwise direction). If your application displays the image, you can use this value to correct the orientation. The bounding box coordinates returned in <code>CelebrityFaces</code> and <code>UnrecognizedFaces</code> represent face locations before the image orientation is corrected. </p> <note> <p>If the input image is in .jpeg format, it might contain exchangeable image (Exif) metadata that includes the image's orientation. If so, and the Exif metadata for the input image populates the orientation field, the value of <code>OrientationCorrection</code> is null. The <code>CelebrityFaces</code> and <code>UnrecognizedFaces</code> bounding box coordinates represent face locations after Exif metadata is used to correct the image orientation. Images in .png format don't contain Exif metadata. </p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RecognizeCelebritiesResponse' }),
)

export type RecognizeCelebritiesResponse = v.InferOutput<typeof RecognizeCelebritiesResponseSchema>

export const RecognizeCelebritiesRequestSchema = v.pipe(
  v.object({
    Image: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RecognizeCelebritiesRequest' }),
)

export type RecognizeCelebritiesRequest = v.InferOutput<typeof RecognizeCelebritiesRequestSchema>

export const SearchFacesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SearchedFaceId: v.intersect([
          FaceIdSchema,
          v.pipe(
            v.any(),
            v.description('ID of the face that was searched for matches in a collection.'),
          ),
        ]),
        FaceMatches: v.intersect([
          FaceMatchListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of faces that matched the input face, along with the confidence in the match.',
            ),
          ),
        ]),
        FaceModelVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'SearchFacesResponse' }),
)

export type SearchFacesResponse = v.InferOutput<typeof SearchFacesResponseSchema>

export const MaxFacesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4096)),
  v.metadata({ ref: 'MaxFaces' }),
)

export type MaxFaces = v.InferOutput<typeof MaxFacesSchema>

export const SearchFacesRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('ID of the collection the face belongs to.')),
    ]),
    FaceId: v.intersect([
      FaceIdSchema,
      v.pipe(v.any(), v.description('ID of a face to find matches for in the collection.')),
    ]),
    MaxFaces: v.optional(
      v.intersect([
        MaxFacesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of faces to return. The operation returns the maximum number of faces with the highest confidence in the match.',
          ),
        ),
      ]),
    ),
    FaceMatchThreshold: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "Optional value specifying the minimum confidence in the face match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%. ",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchFacesRequest' }),
)

export type SearchFacesRequest = v.InferOutput<typeof SearchFacesRequestSchema>

export const SearchFacesByImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SearchedFaceBoundingBox: v.intersect([
          BoundingBoxSchema,
          v.pipe(
            v.any(),
            v.description(
              'The bounding box around the face in the input image that Amazon Rekognition used for the search.',
            ),
          ),
        ]),
        SearchedFaceConfidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The level of confidence that the <code>searchedFaceBoundingBox</code>, contains a face.',
            ),
          ),
        ]),
        FaceMatches: v.intersect([
          FaceMatchListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of faces that match the input face, along with the confidence in the match.',
            ),
          ),
        ]),
        FaceModelVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Version number of the face detection model associated with the input collection (<code>CollectionId</code>).',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'SearchFacesByImageResponse' }),
)

export type SearchFacesByImageResponse = v.InferOutput<typeof SearchFacesByImageResponseSchema>

export const SearchFacesByImageRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('ID of the collection to search.')),
    ]),
    Image: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The input image as base64-encoded bytes or an S3 object. If you use the AWS CLI to call Amazon Rekognition operations, passing base64-encoded image bytes is not supported. </p> <p>If you are using an AWS SDK to call Amazon Rekognition, you might not need to base64-encode image bytes passed using the <code>Bytes</code> field. For more information, see Images in the Amazon Rekognition developer guide.</p>',
        ),
      ),
    ]),
    MaxFaces: v.optional(
      v.intersect([
        MaxFacesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of faces to return. The operation returns the maximum number of faces with the highest confidence in the match.',
          ),
        ),
      ]),
    ),
    FaceMatchThreshold: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "(Optional) Specifies the minimum confidence in the face match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%.",
          ),
        ),
      ]),
    ),
    QualityFilter: v.optional(
      v.intersect([
        QualityFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't searched for in the collection. If you specify <code>AUTO</code>, Amazon Rekognition chooses the quality bar. If you specify <code>LOW</code>, <code>MEDIUM</code>, or <code>HIGH</code>, filtering removes all faces that don’t meet the chosen quality bar. The quality bar is based on a variety of common use cases. Low-quality detections can occur for a number of reasons. Some examples are an object that's misidentified as a face, a face that's too blurry, or a face with a pose that's too extreme to use. If you specify <code>NONE</code>, no filtering is performed. The default value is <code>NONE</code>. </p> <p>To use quality filtering, the collection you are using must be associated with version 3 of the face model or higher.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchFacesByImageRequest' }),
)

export type SearchFacesByImageRequest = v.InferOutput<typeof SearchFacesByImageRequestSchema>

export const MatchedUserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserId: v.intersect([
          UserIdSchema,
          v.pipe(
            v.any(),
            v.description('A provided ID for the UserID. Unique within the collection.'),
          ),
        ]),
        UserStatus: v.intersect([
          UserStatusSchema,
          v.pipe(v.any(), v.description('The status of the user matched to a provided FaceID.')),
        ]),
      }),
    ),
    v.description('Contains metadata for a UserID matched with a given face.'),
  ),
  v.metadata({ ref: 'MatchedUser' }),
)

export type MatchedUser = v.InferOutput<typeof MatchedUserSchema>

export const UserMatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Similarity: v.intersect([
          PercentSchema,
          v.pipe(v.any(), v.description(' Describes the UserID metadata.')),
        ]),
        User: v.intersect([
          MatchedUserSchema,
          v.pipe(
            v.any(),
            v.description(' Confidence in the match of this UserID with the input face. '),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides UserID metadata along with the confidence in the match of this UserID with the input face.',
    ),
  ),
  v.metadata({ ref: 'UserMatch' }),
)

export type UserMatch = v.InferOutput<typeof UserMatchSchema>

export const UserMatchListSchema = v.pipe(
  v.pipe(v.array(UserMatchSchema), v.maxLength(500)),
  v.metadata({ ref: 'UserMatchList' }),
)

export type UserMatchList = v.InferOutput<typeof UserMatchListSchema>

export const SearchedFaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceId: v.intersect([
          FaceIdSchema,
          v.pipe(v.any(), v.description(' Unique identifier assigned to the face.')),
        ]),
      }),
    ),
    v.description(
      'Provides face metadata such as FaceId, BoundingBox, Confidence of the input face used for search.',
    ),
  ),
  v.metadata({ ref: 'SearchedFace' }),
)

export type SearchedFace = v.InferOutput<typeof SearchedFaceSchema>

export const SearchedUserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserId: v.intersect([
          UserIdSchema,
          v.pipe(
            v.any(),
            v.description(' A provided ID for the UserID. Unique within the collection. '),
          ),
        ]),
      }),
    ),
    v.description('Contains metadata about a User searched for within a collection.'),
  ),
  v.metadata({ ref: 'SearchedUser' }),
)

export type SearchedUser = v.InferOutput<typeof SearchedUserSchema>

export const SearchUsersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserMatches: v.intersect([
          UserMatchListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of UserMatch objects that matched the input face along with the confidence in the match. Array will be empty if there are no matches.',
            ),
          ),
        ]),
        FaceModelVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Version number of the face detection model associated with the input CollectionId.',
            ),
          ),
        ]),
        SearchedFace: v.intersect([
          SearchedFaceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the ID of a face that was used to search for matches in a collection.',
            ),
          ),
        ]),
        SearchedUser: v.intersect([
          SearchedUserSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the ID of the UserID that was used to search for matches in a collection.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          FaceModelVersion: '6',
          SearchedUser: { UserId: 'DemoUser' },
          UserMatches: [
            { Similarity: 99.88186645507812, User: { UserId: 'demoUser1', UserStatus: 'ACTIVE' } },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SearchUsersResponse' }),
)

export type SearchUsersResponse = v.InferOutput<typeof SearchUsersResponseSchema>

export const SearchUsersRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of an existing collection containing the UserID, used with a UserId or FaceId. If a FaceId is provided, UserId isn’t required to be present in the Collection.',
        ),
      ),
    ]),
    UserId: v.optional(
      v.intersect([UserIdSchema, v.pipe(v.any(), v.description('ID for the existing User.'))]),
    ),
    FaceId: v.optional(
      v.intersect([FaceIdSchema, v.pipe(v.any(), v.description('ID for the existing face.'))]),
    ),
    UserMatchThreshold: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional value that specifies the minimum confidence in the matched UserID to return. Default value of 80.',
          ),
        ),
      ]),
    ),
    MaxUsers: v.optional(
      v.intersect([
        MaxUserResultsSchema,
        v.pipe(v.any(), v.description('Maximum number of identities to return.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchUsersRequest' }),
)

export type SearchUsersRequest = v.InferOutput<typeof SearchUsersRequestSchema>

export const SearchedFaceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ FaceDetail: FaceDetailSchema })),
    v.description('Contains data regarding the input face used for a search.'),
  ),
  v.metadata({ ref: 'SearchedFaceDetails' }),
)

export type SearchedFaceDetails = v.InferOutput<typeof SearchedFaceDetailsSchema>

export const UnsearchedFaceReasonSchema = v.pipe(
  v.picklist([
    'FACE_NOT_LARGEST',
    'EXCEEDS_MAX_FACES',
    'EXTREME_POSE',
    'LOW_BRIGHTNESS',
    'LOW_SHARPNESS',
    'LOW_CONFIDENCE',
    'SMALL_BOUNDING_BOX',
    'LOW_FACE_QUALITY',
  ]),
  v.metadata({ ref: 'UnsearchedFaceReason' }),
)

export type UnsearchedFaceReason = v.InferOutput<typeof UnsearchedFaceReasonSchema>

export const UnsearchedFaceReasonsSchema = v.pipe(
  v.array(UnsearchedFaceReasonSchema),
  v.metadata({ ref: 'UnsearchedFaceReasons' }),
)

export type UnsearchedFaceReasons = v.InferOutput<typeof UnsearchedFaceReasonsSchema>

export const UnsearchedFaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FaceDetails: FaceDetailSchema,
        Reasons: v.intersect([
          UnsearchedFaceReasonsSchema,
          v.pipe(v.any(), v.description(" Reasons why a face wasn't used for Search. ")),
        ]),
      }),
    ),
    v.description(
      "Face details inferred from the image but not used for search. The response attribute contains reasons for why a face wasn't used for Search. ",
    ),
  ),
  v.metadata({ ref: 'UnsearchedFace' }),
)

export type UnsearchedFace = v.InferOutput<typeof UnsearchedFaceSchema>

export const UnsearchedFacesListSchema = v.pipe(
  v.array(UnsearchedFaceSchema),
  v.metadata({ ref: 'UnsearchedFacesList' }),
)

export type UnsearchedFacesList = v.InferOutput<typeof UnsearchedFacesListSchema>

export const SearchUsersByImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserMatches: v.intersect([
          UserMatchListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of UserID objects that matched the input face, along with the confidence in the match. The returned structure will be empty if there are no matches. Returned if the SearchUsersByImageResponse action is successful.',
            ),
          ),
        ]),
        FaceModelVersion: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Version number of the face detection model associated with the input collection CollectionId.',
            ),
          ),
        ]),
        SearchedFace: v.intersect([
          SearchedFaceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of FaceDetail objects containing the BoundingBox for the largest face in image, as well as the confidence in the bounding box, that was searched for matches. If no valid face is detected in the image the response will contain no SearchedFace object.',
            ),
          ),
        ]),
        UnsearchedFaces: v.intersect([
          UnsearchedFacesListSchema,
          v.pipe(
            v.any(),
            v.description(
              "List of UnsearchedFace objects. Contains the face details infered from the specified image but not used for search. Contains reasons that describe why a face wasn't used for Search. ",
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'SearchUsersByImageResponse' }),
)

export type SearchUsersByImageResponse = v.InferOutput<typeof SearchUsersByImageResponseSchema>

export const SearchUsersByImageRequestSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(v.any(), v.description('The ID of an existing collection containing the UserID.')),
    ]),
    Image: ImageSchema,
    UserMatchThreshold: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the minimum confidence in the UserID match to return. Default value is 80.',
          ),
        ),
      ]),
    ),
    MaxUsers: v.optional(
      v.intersect([
        MaxUserResultsSchema,
        v.pipe(v.any(), v.description('Maximum number of UserIDs to return.')),
      ]),
    ),
    QualityFilter: v.optional(
      v.intersect([
        QualityFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "A filter that specifies a quality bar for how much filtering is done to identify faces. Filtered faces aren't searched for in the collection. The default value is NONE.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchUsersByImageRequest' }),
)

export type SearchUsersByImageRequest = v.InferOutput<typeof SearchUsersByImageRequestSchema>

export const StartCelebrityRecognitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the celebrity recognition analysis job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetCelebrityRecognition</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartCelebrityRecognitionResponse' }),
)

export type StartCelebrityRecognitionResponse = v.InferOutput<
  typeof StartCelebrityRecognitionResponseSchema
>

export const NotificationChannelSchema = v.pipe(
  v.pipe(
    v.object({
      SNSTopicArn: v.intersect([
        SNSTopicArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS topic to which Amazon Rekognition posts the completion status.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of an IAM role that gives Amazon Rekognition publishing permissions to the Amazon SNS topic. ',
          ),
        ),
      ]),
    }),
    v.description(
      'The Amazon Simple Notification Service topic to which Amazon Rekognition publishes the completion status of a video analysis operation. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html">Calling Amazon Rekognition Video operations</a>. Note that the Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/dg/api-video-roles.html#api-video-roles-all-topics">Giving access to multiple Amazon SNS topics</a>.',
    ),
  ),
  v.metadata({ ref: 'NotificationChannel' }),
)

export type NotificationChannel = v.InferOutput<typeof NotificationChannelSchema>

export const StartCelebrityRecognitionRequestSchema = v.pipe(
  v.object({
    Video: v.intersect([
      VideoSchema,
      v.pipe(
        v.any(),
        v.description(
          'The video in which you want to recognize celebrities. The video must be stored in an Amazon S3 bucket.',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartCelebrityRecognition</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(
      v.intersect([
        NotificationChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS topic ARN that you want Amazon Rekognition Video to publish the completion status of the celebrity recognition analysis to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartCelebrityRecognitionRequest' }),
)

export type StartCelebrityRecognitionRequest = v.InferOutput<
  typeof StartCelebrityRecognitionRequestSchema
>

export const VideoTooLargeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'VideoTooLargeException' }),
)

export type VideoTooLargeException = v.InferOutput<typeof VideoTooLargeExceptionSchema>

export const StartContentModerationResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the content analysis job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetContentModeration</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartContentModerationResponse' }),
)

export type StartContentModerationResponse = v.InferOutput<
  typeof StartContentModerationResponseSchema
>

export const StartContentModerationRequestSchema = v.pipe(
  v.object({
    Video: v.intersect([
      VideoSchema,
      v.pipe(
        v.any(),
        v.description(
          'The video in which you want to detect inappropriate, unwanted, or offensive content. The video must be stored in an Amazon S3 bucket.',
        ),
      ),
    ]),
    MinConfidence: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the minimum confidence that Amazon Rekognition must have in order to return a moderated content label. Confidence represents how certain Amazon Rekognition is that the moderated content is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition doesn't return any moderated content labels with a confidence level lower than this specified value. If you don't specify <code>MinConfidence</code>, <code>GetContentModeration</code> returns labels with confidence values greater than or equal to 50 percent.",
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartContentModeration</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(
      v.intersect([
        NotificationChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS topic ARN that you want Amazon Rekognition Video to publish the completion status of the content analysis to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartContentModerationRequest' }),
)

export type StartContentModerationRequest = v.InferOutput<
  typeof StartContentModerationRequestSchema
>

export const StartFaceDetectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the face detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetFaceDetection</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartFaceDetectionResponse' }),
)

export type StartFaceDetectionResponse = v.InferOutput<typeof StartFaceDetectionResponseSchema>

export const FaceAttributesSchema = v.pipe(
  v.picklist(['DEFAULT', 'ALL']),
  v.metadata({ ref: 'FaceAttributes' }),
)

export type FaceAttributes = v.InferOutput<typeof FaceAttributesSchema>

export const StartFaceDetectionRequestSchema = v.pipe(
  v.object({
    Video: v.intersect([
      VideoSchema,
      v.pipe(
        v.any(),
        v.description(
          'The video in which you want to detect faces. The video must be stored in an Amazon S3 bucket.',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartFaceDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(
      v.intersect([
        NotificationChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the face detection operation. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
          ),
        ),
      ]),
    ),
    FaceAttributes: v.optional(
      v.intersect([
        FaceAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The face attributes you want returned.</p> <p> <code>DEFAULT</code> - The following subset of facial attributes are returned: BoundingBox, Confidence, Pose, Quality and Landmarks. </p> <p> <code>ALL</code> - All facial attributes are returned.</p>',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartFaceDetectionRequest' }),
)

export type StartFaceDetectionRequest = v.InferOutput<typeof StartFaceDetectionRequestSchema>

export const StartFaceSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the search job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetFaceSearch</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartFaceSearchResponse' }),
)

export type StartFaceSearchResponse = v.InferOutput<typeof StartFaceSearchResponseSchema>

export const StartFaceSearchRequestSchema = v.pipe(
  v.object({
    Video: v.intersect([
      VideoSchema,
      v.pipe(
        v.any(),
        v.description(
          'The video you want to search. The video must be stored in an Amazon S3 bucket. ',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartFaceSearch</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
          ),
        ),
      ]),
    ),
    FaceMatchThreshold: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "The minimum confidence in the person match to return. For example, don't return any matches where confidence in matches is less than 70%. The default value is 80%.",
          ),
        ),
      ]),
    ),
    CollectionId: v.intersect([
      CollectionIdSchema,
      v.pipe(
        v.any(),
        v.description('ID of the collection that contains the faces you want to search for.'),
      ),
    ]),
    NotificationChannel: v.optional(
      v.intersect([
        NotificationChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the search. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartFaceSearchRequest' }),
)

export type StartFaceSearchRequest = v.InferOutput<typeof StartFaceSearchRequestSchema>

export const StartLabelDetectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the label detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetLabelDetection</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartLabelDetectionResponse' }),
)

export type StartLabelDetectionResponse = v.InferOutput<typeof StartLabelDetectionResponseSchema>

export const LabelDetectionFeatureNameSchema = v.pipe(
  v.literal('GENERAL_LABELS'),
  v.metadata({ ref: 'LabelDetectionFeatureName' }),
)

export type LabelDetectionFeatureName = v.InferOutput<typeof LabelDetectionFeatureNameSchema>

export const LabelDetectionFeatureListSchema = v.pipe(
  v.pipe(v.array(LabelDetectionFeatureNameSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'LabelDetectionFeatureList' }),
)

export type LabelDetectionFeatureList = v.InferOutput<typeof LabelDetectionFeatureListSchema>

export const LabelDetectionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ GeneralLabels: GeneralLabelsSettingsSchema })),
    v.description(
      'Contains the specified filters that should be applied to a list of returned GENERAL_LABELS.',
    ),
  ),
  v.metadata({ ref: 'LabelDetectionSettings' }),
)

export type LabelDetectionSettings = v.InferOutput<typeof LabelDetectionSettingsSchema>

export const StartLabelDetectionRequestSchema = v.pipe(
  v.object({
    Video: v.intersect([
      VideoSchema,
      v.pipe(
        v.any(),
        v.description(
          'The video in which you want to detect labels. The video must be stored in an Amazon S3 bucket.',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartLabelDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
          ),
        ),
      ]),
    ),
    MinConfidence: v.optional(
      v.intersect([
        PercentSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected label. Confidence represents how certain Amazon Rekognition is that a label is correctly identified.0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any labels with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinConfidence</code>, the operation returns labels and bounding boxes (if detected) with confidence values greater than or equal to 50 percent.</p>",
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(
      v.intersect([
        NotificationChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS topic ARN you want Amazon Rekognition Video to publish the completion status of the label detection operation to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
          ),
        ),
      ]),
    ),
    Features: v.optional(
      v.intersect([
        LabelDetectionFeatureListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The features to return after video analysis. You can specify that GENERAL_LABELS are returned.',
          ),
        ),
      ]),
    ),
    Settings: v.optional(
      v.intersect([
        LabelDetectionSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings for a StartLabelDetection request.Contains the specified parameters for the label detection request of an asynchronous label analysis operation. Settings can include filters for GENERAL_LABELS.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartLabelDetectionRequest' }),
)

export type StartLabelDetectionRequest = v.InferOutput<typeof StartLabelDetectionRequestSchema>

export const StartPersonTrackingResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the person detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetPersonTracking</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartPersonTrackingResponse' }),
)

export type StartPersonTrackingResponse = v.InferOutput<typeof StartPersonTrackingResponseSchema>

export const StartPersonTrackingRequestSchema = v.pipe(
  v.object({
    Video: v.intersect([
      VideoSchema,
      v.pipe(
        v.any(),
        v.description(
          'The video in which you want to detect people. The video must be stored in an Amazon S3 bucket.',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartPersonTracking</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(
      v.intersect([
        NotificationChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS topic ARN you want Amazon Rekognition Video to publish the completion status of the people detection operation to. The Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy.',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartPersonTrackingRequest' }),
)

export type StartPersonTrackingRequest = v.InferOutput<typeof StartPersonTrackingRequestSchema>

export const StartProjectVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          ProjectVersionStatusSchema,
          v.pipe(v.any(), v.description('The current running status of the model. ')),
        ]),
      }),
    ),
    v.metadata({ examples: [{ Status: 'STARTING' }] }),
  ),
  v.metadata({ ref: 'StartProjectVersionResponse' }),
)

export type StartProjectVersionResponse = v.InferOutput<typeof StartProjectVersionResponseSchema>

export const StartProjectVersionRequestSchema = v.pipe(
  v.object({
    ProjectVersionArn: v.intersect([
      ProjectVersionArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name(ARN) of the model version that you want to start.'),
      ),
    ]),
    MinInferenceUnits: v.intersect([
      InferenceUnitsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The minimum number of inference units to use. A single inference unit represents 1 hour of processing. </p> <p>For information about the number of transactions per second (TPS) that an inference unit can support, see <i>Running a trained Amazon Rekognition Custom Labels model</i> in the Amazon Rekognition Custom Labels Guide. </p> <p>Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. </p>',
        ),
      ),
    ]),
    MaxInferenceUnits: v.optional(
      v.intersect([
        InferenceUnitsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Rekognition Custom Labels doesn't auto-scale the model.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartProjectVersionRequest' }),
)

export type StartProjectVersionRequest = v.InferOutput<typeof StartProjectVersionRequestSchema>

export const StartSegmentDetectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier for the segment detection job. The <code>JobId</code> is returned from <code>StartSegmentDetection</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartSegmentDetectionResponse' }),
)

export type StartSegmentDetectionResponse = v.InferOutput<
  typeof StartSegmentDetectionResponseSchema
>

export const MaxPixelThresholdSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
    v.maxValue(1),
  ),
  v.metadata({ ref: 'MaxPixelThreshold' }),
)

export type MaxPixelThreshold = v.InferOutput<typeof MaxPixelThresholdSchema>

export const MinCoveragePercentageSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
    v.maxValue(100),
  ),
  v.metadata({ ref: 'MinCoveragePercentage' }),
)

export type MinCoveragePercentage = v.InferOutput<typeof MinCoveragePercentageSchema>

export const BlackFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MaxPixelThreshold: v.intersect([
          MaxPixelThresholdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> A threshold used to determine the maximum luminance value for a pixel to be considered black. In a full color range video, luminance values range from 0-255. A pixel value of 0 is pure black, and the most strict filter. The maximum black pixel value is computed as follows: max_black_pixel_value = minimum_luminance + MaxPixelThreshold *luminance_range. </p> <p>For example, for a full range video with BlackPixelThreshold = 0.1, max_black_pixel_value is 0 + 0.1 * (255-0) = 25.5.</p> <p>The default value of MaxPixelThreshold is 0.2, which maps to a max_black_pixel_value of 51 for a full range video. You can lower this threshold to be more strict on black levels.</p>',
            ),
          ),
        ]),
        MinCoveragePercentage: v.intersect([
          MinCoveragePercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The minimum percentage of pixels in a frame that need to have a luminance below the max_black_pixel_value for a frame to be considered a black frame. Luminance is calculated using the BT.709 matrix. </p> <p>The default value is 99, which means at least 99% of all pixels in the frame are black pixels as per the <code>MaxPixelThreshold</code> set. You can reduce this value to allow more noise on the black frame.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' A filter that allows you to control the black frame detection by specifying the black levels and pixel coverage of black pixels in a frame. As videos can come from multiple sources, formats, and time periods, they may contain different standards and varying noise levels for black frames that need to be accounted for. For more information, see <a>StartSegmentDetection</a>. ',
    ),
  ),
  v.metadata({ ref: 'BlackFrame' }),
)

export type BlackFrame = v.InferOutput<typeof BlackFrameSchema>

export const StartTechnicalCueDetectionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MinSegmentConfidence: v.intersect([
          SegmentConfidenceSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected segment. Confidence represents how certain Amazon Rekognition is that a segment is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any segments with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinSegmentConfidence</code>, <code>GetSegmentDetection</code> returns segments with confidence values greater than or equal to 50 percent.</p>",
            ),
          ),
        ]),
        BlackFrame: v.intersect([
          BlackFrameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A filter that allows you to control the black frame detection by specifying the black levels and pixel coverage of black pixels in a frame. Videos can come from multiple sources, formats, and time periods, with different standards and varying noise levels for black frames that need to be accounted for. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Filters for the technical segments returned by <a>GetSegmentDetection</a>. For more information, see <a>StartSegmentDetectionFilters</a>.',
    ),
  ),
  v.metadata({ ref: 'StartTechnicalCueDetectionFilter' }),
)

export type StartTechnicalCueDetectionFilter = v.InferOutput<
  typeof StartTechnicalCueDetectionFilterSchema
>

export const StartShotDetectionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MinSegmentConfidence: v.intersect([
          SegmentConfidenceSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies the minimum confidence that Amazon Rekognition Video must have in order to return a detected segment. Confidence represents how certain Amazon Rekognition is that a segment is correctly identified. 0 is the lowest confidence. 100 is the highest confidence. Amazon Rekognition Video doesn't return any segments with a confidence level lower than this specified value.</p> <p>If you don't specify <code>MinSegmentConfidence</code>, the <code>GetSegmentDetection</code> returns segments with confidence values greater than or equal to 50 percent.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Filters for the shot detection segments returned by <code>GetSegmentDetection</code>. For more information, see <a>StartSegmentDetectionFilters</a>.',
    ),
  ),
  v.metadata({ ref: 'StartShotDetectionFilter' }),
)

export type StartShotDetectionFilter = v.InferOutput<typeof StartShotDetectionFilterSchema>

export const StartSegmentDetectionFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TechnicalCueFilter: v.intersect([
          StartTechnicalCueDetectionFilterSchema,
          v.pipe(v.any(), v.description('Filters that are specific to technical cues.')),
        ]),
        ShotFilter: v.intersect([
          StartShotDetectionFilterSchema,
          v.pipe(v.any(), v.description('Filters that are specific to shot detections.')),
        ]),
      }),
    ),
    v.description(
      'Filters applied to the technical cue or shot detection segments. For more information, see <a>StartSegmentDetection</a>. ',
    ),
  ),
  v.metadata({ ref: 'StartSegmentDetectionFilters' }),
)

export type StartSegmentDetectionFilters = v.InferOutput<typeof StartSegmentDetectionFiltersSchema>

export const SegmentTypesSchema = v.pipe(
  v.pipe(v.array(SegmentTypeSchema), v.minLength(1)),
  v.metadata({ ref: 'SegmentTypes' }),
)

export type SegmentTypes = v.InferOutput<typeof SegmentTypesSchema>

export const StartSegmentDetectionRequestSchema = v.pipe(
  v.object({
    Video: VideoSchema,
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartSegmentDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidently started more than once. ',
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(
      v.intersect([
        NotificationChannelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Amazon SNS topic to which you want Amazon Rekognition Video to publish the completion status of the segment detection operation. Note that the Amazon SNS topic must have a topic name that begins with <i>AmazonRekognition</i> if you are using the AmazonRekognitionServiceRole permissions policy to access the topic.',
          ),
        ),
      ]),
    ),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            "An identifier you specify that's returned in the completion notification that's published to your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.",
          ),
        ),
      ]),
    ),
    Filters: v.optional(
      v.intersect([
        StartSegmentDetectionFiltersSchema,
        v.pipe(v.any(), v.description('Filters for technical cue or shot detection.')),
      ]),
    ),
    SegmentTypes: v.intersect([
      SegmentTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of segment types to detect in the video. Valid values are TECHNICAL_CUE and SHOT.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartSegmentDetectionRequest' }),
)

export type StartSegmentDetectionRequest = v.InferOutput<typeof StartSegmentDetectionRequestSchema>

export const StartStreamProcessorSessionIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'StartStreamProcessorSessionId' }),
)

export type StartStreamProcessorSessionId = v.InferOutput<
  typeof StartStreamProcessorSessionIdSchema
>

export const StartStreamProcessorResponseSchema = v.pipe(
  v.partial(
    v.object({
      SessionId: v.intersect([
        StartStreamProcessorSessionIdSchema,
        v.pipe(v.any(), v.description(' A unique identifier for the stream processing session. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartStreamProcessorResponse' }),
)

export type StartStreamProcessorResponse = v.InferOutput<typeof StartStreamProcessorResponseSchema>

export const KinesisVideoStreamFragmentNumberSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'KinesisVideoStreamFragmentNumber' }),
)

export type KinesisVideoStreamFragmentNumber = v.InferOutput<
  typeof KinesisVideoStreamFragmentNumberSchema
>

export const KinesisVideoStreamStartSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProducerTimestamp: v.intersect([
          ULongSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The timestamp from the producer corresponding to the fragment, in milliseconds, expressed in unix time format. ',
            ),
          ),
        ]),
        FragmentNumber: v.intersect([
          KinesisVideoStreamFragmentNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The unique identifier of the fragment. This value monotonically increases based on the ingestion order. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies the starting point in a Kinesis stream to start processing. You can use the producer timestamp or the fragment number. One of either producer timestamp or fragment number is required. If you use the producer timestamp, you must put the time in milliseconds. For more information about fragment numbers, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_reader_Fragment.html">Fragment</a>. ',
    ),
  ),
  v.metadata({ ref: 'KinesisVideoStreamStartSelector' }),
)

export type KinesisVideoStreamStartSelector = v.InferOutput<
  typeof KinesisVideoStreamStartSelectorSchema
>

export const StreamProcessingStartSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KVSStreamStartSelector: v.intersect([
          KinesisVideoStreamStartSelectorSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies the starting point in the stream to start processing. This can be done with a producer timestamp or a fragment number in a Kinesis stream. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.',
    ),
  ),
  v.metadata({ ref: 'StreamProcessingStartSelector' }),
)

export type StreamProcessingStartSelector = v.InferOutput<
  typeof StreamProcessingStartSelectorSchema
>

export const MaxDurationInSecondsULongSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(120)),
  v.metadata({ ref: 'MaxDurationInSecondsULong' }),
)

export type MaxDurationInSecondsULong = v.InferOutput<typeof MaxDurationInSecondsULongSchema>

export const StreamProcessingStopSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MaxDurationInSeconds: v.intersect([
          MaxDurationInSecondsULongSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies the maximum amount of time in seconds that you want the stream to be processed. The largest amount of time is 2 minutes. The default is 10 seconds. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Specifies when to stop processing the stream. You can specify a maximum amount of time to process the video. ',
    ),
  ),
  v.metadata({ ref: 'StreamProcessingStopSelector' }),
)

export type StreamProcessingStopSelector = v.InferOutput<typeof StreamProcessingStopSelectorSchema>

export const StartStreamProcessorRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StreamProcessorNameSchema,
      v.pipe(v.any(), v.description('The name of the stream processor to start processing.')),
    ]),
    StartSelector: v.optional(
      v.intersect([
        StreamProcessingStartSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Specifies the starting point in the Kinesis stream to start processing. You can use the producer timestamp or the fragment number. If you use the producer timestamp, you must put the time in milliseconds. For more information about fragment numbers, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/API_reader_Fragment.html">Fragment</a>. </p> <p>This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.</p>',
          ),
        ),
      ]),
    ),
    StopSelector: v.optional(
      v.intersect([
        StreamProcessingStopSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Specifies when to stop processing the stream. You can specify a maximum amount of time to process the video. </p> <p>This is a required parameter for label detection stream processors and should not be used to start a face search stream processor.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartStreamProcessorRequest' }),
)

export type StartStreamProcessorRequest = v.InferOutput<typeof StartStreamProcessorRequestSchema>

export const StartTextDetectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for the text detection job. Use <code>JobId</code> to identify the job in a subsequent call to <code>GetTextDetection</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartTextDetectionResponse' }),
)

export type StartTextDetectionResponse = v.InferOutput<typeof StartTextDetectionResponseSchema>

export const StartTextDetectionFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WordFilter: v.intersect([
          DetectionFilterSchema,
          v.pipe(
            v.any(),
            v.description('Filters focusing on qualities of the text, such as confidence or size.'),
          ),
        ]),
        RegionsOfInterest: v.intersect([
          RegionsOfInterestSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filter focusing on a certain area of the frame. Uses a <code>BoundingBox</code> object to set the region of the screen.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "Set of optional parameters that let you set the criteria text must meet to be included in your response. <code>WordFilter</code> looks at a word's height, width and minimum confidence. <code>RegionOfInterest</code> lets you set a specific region of the screen to look for text in.",
    ),
  ),
  v.metadata({ ref: 'StartTextDetectionFilters' }),
)

export type StartTextDetectionFilters = v.InferOutput<typeof StartTextDetectionFiltersSchema>

export const StartTextDetectionRequestSchema = v.pipe(
  v.object({
    Video: VideoSchema,
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Idempotent token used to identify the start request. If you use the same token with multiple <code>StartTextDetection</code> requests, the same <code>JobId</code> is returned. Use <code>ClientRequestToken</code> to prevent the same job from being accidentaly started more than once.',
          ),
        ),
      ]),
    ),
    NotificationChannel: v.optional(NotificationChannelSchema),
    JobTag: v.optional(
      v.intersect([
        JobTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier returned in the completion status published by your Amazon Simple Notification Service topic. For example, you can use <code>JobTag</code> to group related jobs and identify them in the completion notification.',
          ),
        ),
      ]),
    ),
    Filters: v.optional(
      v.intersect([
        StartTextDetectionFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional parameters that let you set criteria the text must meet to be included in your response.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartTextDetectionRequest' }),
)

export type StartTextDetectionRequest = v.InferOutput<typeof StartTextDetectionRequestSchema>

export const StopProjectVersionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          ProjectVersionStatusSchema,
          v.pipe(v.any(), v.description('The current status of the stop operation. ')),
        ]),
      }),
    ),
    v.metadata({ examples: [{ Status: 'STOPPING' }] }),
  ),
  v.metadata({ ref: 'StopProjectVersionResponse' }),
)

export type StopProjectVersionResponse = v.InferOutput<typeof StopProjectVersionResponseSchema>

export const StopProjectVersionRequestSchema = v.pipe(
  v.object({
    ProjectVersionArn: v.intersect([
      ProjectVersionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the model version that you want to delete.</p> <p>This operation requires permissions to perform the <code>rekognition:StopProjectVersion</code> action.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopProjectVersionRequest' }),
)

export type StopProjectVersionRequest = v.InferOutput<typeof StopProjectVersionRequestSchema>

export const StopStreamProcessorResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopStreamProcessorResponse' }),
)

export type StopStreamProcessorResponse = v.InferOutput<typeof StopStreamProcessorResponseSchema>

export const StopStreamProcessorRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StreamProcessorNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of a stream processor created by <a>CreateStreamProcessor</a>.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopStreamProcessorRequest' }),
)

export type StopStreamProcessorRequest = v.InferOutput<typeof StopStreamProcessorRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Amazon Resource Name (ARN) of the model, collection, or stream processor that you want to assign the tags to. ',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description(' The key-value tags to assign to the resource. ')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[\p{L}\p{Z}\p{N}_.:\/=+\-@]*$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Amazon Resource Name (ARN) of the model, collection, or stream processor that you want to remove the tags from. ',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description(' A list of the tags that you want to remove. ')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDatasetEntriesResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'UpdateDatasetEntriesResponse' }),
)

export type UpdateDatasetEntriesResponse = v.InferOutput<typeof UpdateDatasetEntriesResponseSchema>

export const GroundTruthBlobSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5242880)),
  v.metadata({ ref: 'GroundTruthBlob' }),
)

export type GroundTruthBlob = v.InferOutput<typeof GroundTruthBlobSchema>

export const DatasetChangesSchema = v.pipe(
  v.pipe(
    v.object({
      GroundTruth: v.intersect([
        GroundTruthBlobSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A Base64-encoded binary data object containing one or JSON lines that either update the dataset or are additions to the dataset. You change a dataset by calling <a>UpdateDatasetEntries</a>. If you are using an AWS SDK to call <code>UpdateDatasetEntries</code>, you don't need to encode <code>Changes</code> as the SDK encodes the data for you. </p> <p>For example JSON lines, see Image-Level labels in manifest files and and Object localization in manifest files in the <i>Amazon Rekognition Custom Labels Developer Guide</i>. </p>",
          ),
        ),
      ]),
    }),
    v.description(
      " Describes updates or additions to a dataset. A Single update or addition is an entry (JSON Line) that provides information about a single image. To update an existing entry, you match the <code>source-ref</code> field of the update entry with the <code>source-ref</code> filed of the entry that you want to update. If the <code>source-ref</code> field doesn't match an existing entry, the entry is added to dataset as a new entry. ",
    ),
  ),
  v.metadata({ ref: 'DatasetChanges' }),
)

export type DatasetChanges = v.InferOutput<typeof DatasetChangesSchema>

export const UpdateDatasetEntriesRequestSchema = v.pipe(
  v.object({
    DatasetArn: v.intersect([
      DatasetArnSchema,
      v.pipe(
        v.any(),
        v.description(' The Amazon Resource Name (ARN) of the dataset that you want to update. '),
      ),
    ]),
    Changes: v.intersect([
      DatasetChangesSchema,
      v.pipe(v.any(), v.description(' The changes that you want to make to the dataset. ')),
    ]),
  }),
  v.metadata({ ref: 'UpdateDatasetEntriesRequest' }),
)

export type UpdateDatasetEntriesRequest = v.InferOutput<typeof UpdateDatasetEntriesRequestSchema>

export const UpdateStreamProcessorResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateStreamProcessorResponse' }),
)

export type UpdateStreamProcessorResponse = v.InferOutput<
  typeof UpdateStreamProcessorResponseSchema
>

export const ConnectedHomeSettingsForUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Labels: v.intersect([
          ConnectedHomeLabelsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies what you want to detect in the video, such as people, packages, or pets. The current valid labels you can include in this list are: "PERSON", "PET", "PACKAGE", and "ALL". ',
            ),
          ),
        ]),
        MinConfidence: v.intersect([
          PercentSchema,
          v.pipe(
            v.any(),
            v.description(' The minimum confidence required to label an object in the video. '),
          ),
        ]),
      }),
    ),
    v.description(
      ' The label detection settings you want to use in your stream processor. This includes the labels you want the stream processor to detect and the minimum confidence level allowed to label objects. ',
    ),
  ),
  v.metadata({ ref: 'ConnectedHomeSettingsForUpdate' }),
)

export type ConnectedHomeSettingsForUpdate = v.InferOutput<
  typeof ConnectedHomeSettingsForUpdateSchema
>

export const StreamProcessorSettingsForUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConnectedHomeForUpdate: v.intersect([
          ConnectedHomeSettingsForUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The label detection settings you want to use for your stream processor. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' The stream processor settings that you want to update. <code>ConnectedHome</code> settings can be updated to detect different labels with a different minimum confidence. ',
    ),
  ),
  v.metadata({ ref: 'StreamProcessorSettingsForUpdate' }),
)

export type StreamProcessorSettingsForUpdate = v.InferOutput<
  typeof StreamProcessorSettingsForUpdateSchema
>

export const StreamProcessorParameterToDeleteSchema = v.pipe(
  v.picklist(['ConnectedHomeMinConfidence', 'RegionsOfInterest']),
  v.metadata({ ref: 'StreamProcessorParameterToDelete' }),
)

export type StreamProcessorParameterToDelete = v.InferOutput<
  typeof StreamProcessorParameterToDeleteSchema
>

export const StreamProcessorParametersToDeleteSchema = v.pipe(
  v.array(StreamProcessorParameterToDeleteSchema),
  v.metadata({ ref: 'StreamProcessorParametersToDelete' }),
)

export type StreamProcessorParametersToDelete = v.InferOutput<
  typeof StreamProcessorParametersToDeleteSchema
>

export const UpdateStreamProcessorRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StreamProcessorNameSchema,
      v.pipe(v.any(), v.description(' Name of the stream processor that you want to update. ')),
    ]),
    SettingsForUpdate: v.optional(
      v.intersect([
        StreamProcessorSettingsForUpdateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The stream processor settings that you want to update. Label detection settings can be updated to detect different labels with a different minimum confidence. ',
          ),
        ),
      ]),
    ),
    RegionsOfInterestForUpdate: v.optional(
      v.intersect([
        RegionsOfInterestSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies locations in the frames where Amazon Rekognition checks for objects or people. This is an optional parameter for label detection stream processors. ',
          ),
        ),
      ]),
    ),
    DataSharingPreferenceForUpdate: v.optional(
      v.intersect([
        StreamProcessorDataSharingPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Shows whether you are sharing data with Rekognition to improve model performance. You can choose this option at the account level or on a per-stream basis. Note that if you opt out at the account level this setting is ignored on individual streams. ',
          ),
        ),
      ]),
    ),
    ParametersToDelete: v.optional(
      v.intersect([
        StreamProcessorParametersToDeleteSchema,
        v.pipe(
          v.any(),
          v.description(' A list of parameters you want to delete from the stream processor. '),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateStreamProcessorRequest' }),
)

export type UpdateStreamProcessorRequest = v.InferOutput<typeof UpdateStreamProcessorRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
