import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ClassificationAnnotationSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. A confidence estimate between 0.0 and 1.0. A higher value means greater confidence that the annotation is positive. If a user approves an annotation as negative or positive, the score value remains unchanged. If a user creates an annotation, the score is 0 for negative or 1 for positive.',
    }),
  ),
}).annotate({ description: 'Contains annotation details specific to classification.' })

export type ClassificationAnnotation = Schema.Schema.Type<typeof ClassificationAnnotationSchema>

export const NormalizedVertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Required. Horizontal coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Required. Vertical coordinate.' }),
  ),
}).annotate({
  description:
    'A vertex represents a 2D point in the image. The normalized vertex coordinates are between 0 to 1 fractions relative to the original plane (image, video). E.g. if the plane (e.g. whole image) would have size 10 x 20 then a point with normalized coordinates (0.1, 0.3) would be at the position (1, 6) on that plane.',
})

export type NormalizedVertex = Schema.Schema.Type<typeof NormalizedVertexSchema>

export const BoundingPolySchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(NormalizedVertexSchema).annotate({
      description: 'Output only . The bounding polygon normalized vertices.',
    }),
  ),
}).annotate({
  description:
    'A bounding polygon of a detected object on a plane. On output both vertices and normalized_vertices are provided. The polygon is formed by connecting vertices in the order they are listed.',
})

export type BoundingPoly = Schema.Schema.Type<typeof BoundingPolySchema>

export const ImageObjectDetectionAnnotationSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description: 'Output only. The rectangle representing the object location.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The confidence that this annotation is positive for the parent example, value in [0, 1], higher means higher positivity confidence.',
    }),
  ),
}).annotate({ description: 'Annotation details for image object detection.' })

export type ImageObjectDetectionAnnotation = Schema.Schema.Type<
  typeof ImageObjectDetectionAnnotationSchema
>

export const DoubleRangeSchema = Schema.Struct({
  end: Schema.optionalKey(Schema.Number.annotate({ description: 'End of the range, exclusive.' })),
  start: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Start of the range, inclusive.' }),
  ),
}).annotate({ description: 'A range between two double numbers.' })

export type DoubleRange = Schema.Schema.Type<typeof DoubleRangeSchema>

export const TablesModelColumnInfoSchema = Schema.Struct({
  columnDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The display name of the column (same as the display_name of its ColumnSpec).',
    }),
  ),
  columnSpecName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the ColumnSpec describing the column. Not populated when this proto is outputted to BigQuery.',
    }),
  ),
  featureImportance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. When given as part of a Model (always populated): Measurement of how much model predictions correctness on the TEST data depend on values in this column. A value between 0 and 1, higher means higher influence. These values are normalized - for all input feature columns of a given model they add to 1. When given back by Predict (populated iff feature_importance param is set) or Batch Predict (populated iff feature_importance param is set): Measurement of how impactful for the prediction returned for the given row the value in this column was. Specifically, the feature importance specifies the marginal contribution that the feature made to the prediction score compared to the baseline score. These values are computed using the Sampled Shapley method.',
    }),
  ),
}).annotate({
  description:
    'An information specific to given column and Tables Model, in context of the Model and the predictions created by it.',
})

export type TablesModelColumnInfo = Schema.Schema.Type<typeof TablesModelColumnInfoSchema>

export const TablesAnnotationSchema = Schema.Struct({
  baselineScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Output only. Stores the prediction score for the baseline example, which is defined as the example with all values set to their baseline values. This is used as part of the Sampled Shapley explanation of the model's prediction. This field is populated only when feature importance is requested. For regression models, this holds the baseline prediction for the baseline example. For classification models, this holds the baseline prediction for the baseline example for the argmax class.",
    }),
  ),
  predictionInterval: Schema.optionalKey(
    DoubleRangeSchema.annotate({
      description:
        'Output only. Only populated when target_column_spec has FLOAT64 data type. An interval in which the exactly correct target value has 95% chance to be in.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. A confidence estimate between 0.0 and 1.0, inclusive. A higher value means greater confidence in the returned value. For target_column_spec of FLOAT64 data type the score is not populated.',
    }),
  ),
  tablesModelColumnInfo: Schema.optionalKey(
    Schema.Array(TablesModelColumnInfoSchema).annotate({
      description:
        "Output only. Auxiliary information for each of the model's input_feature_column_specs with respect to this particular prediction. If no other fields than column_spec_name and column_display_name would be populated, then this whole field is not.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The predicted value of the row's target_column. The value depends on the column's DataType: * CATEGORY - the predicted (with the above confidence `score`) CATEGORY value. * FLOAT64 - the predicted (with above `prediction_interval`) FLOAT64 value.",
    }),
  ),
}).annotate({ description: 'Contains annotation details specific to Tables.' })

export type TablesAnnotation = Schema.Schema.Type<typeof TablesAnnotationSchema>

export const TextSegmentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The content of the TextSegment.' }),
  ),
  endOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Zero-based character index of the first character past the end of the text segment (counting character from the beginning of the text). The character at the end_offset is NOT included in the text segment.',
    }),
  ),
  startOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Zero-based character index of the first character of the text segment (counting characters from the beginning of the text).',
    }),
  ),
}).annotate({
  description: 'A contiguous part of a text (string), assuming it has an UTF-8 NFC encoding.',
})

export type TextSegment = Schema.Schema.Type<typeof TextSegmentSchema>

export const TextExtractionAnnotationSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. A confidence estimate between 0.0 and 1.0. A higher value means greater confidence in correctness of the annotation.',
    }),
  ),
  textSegment: Schema.optionalKey(
    TextSegmentSchema.annotate({
      description:
        'An entity annotation will set this, which is the part of the original text to which the annotation pertains.',
    }),
  ),
}).annotate({ description: 'Annotation for identifying spans of text.' })

export type TextExtractionAnnotation = Schema.Schema.Type<typeof TextExtractionAnnotationSchema>

export const TextSentimentAnnotationSchema = Schema.Struct({
  sentiment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The sentiment with the semantic, as given to the AutoMl.ImportData when populating the dataset from which the model used for the prediction had been trained. The sentiment values are between 0 and Dataset.text_sentiment_dataset_metadata.sentiment_max (inclusive), with higher value meaning more positive sentiment. They are completely relative, i.e. 0 means least positive sentiment and sentiment_max means the most positive from the sentiments present in the train data. Therefore e.g. if train data had only negative sentiment, then sentiment_max, would be still negative (although least negative). The sentiment shouldn\'t be confused with "score" or "magnitude" from the previous Natural Language Sentiment Analysis API.',
    }),
  ),
}).annotate({ description: 'Contains annotation details specific to text sentiment.' })

export type TextSentimentAnnotation = Schema.Schema.Type<typeof TextSentimentAnnotationSchema>

export const TextSnippetSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The content of the text snippet as a string. Up to 250000 characters long.',
    }),
  ),
  contentUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. HTTP URI where you can download the content.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The format of content. Currently the only two allowed values are "text/html" and "text/plain". If left blank, the format is automatically determined from the type of the uploaded content.',
    }),
  ),
}).annotate({ description: 'A representation of a text snippet.' })

export type TextSnippet = Schema.Schema.Type<typeof TextSnippetSchema>

export const TranslationAnnotationSchema = Schema.Struct({
  translatedContent: Schema.optionalKey(
    TextSnippetSchema.annotate({ description: 'Output only . The translated content.' }),
  ),
}).annotate({ description: 'Annotation details specific to translation.' })

export type TranslationAnnotation = Schema.Schema.Type<typeof TranslationAnnotationSchema>

export const TimeSegmentSchema = Schema.Struct({
  endTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'End of the time segment (exclusive), represented as the duration since the example start.',
    }),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Start of the time segment (inclusive), represented as the duration since the example start.',
    }),
  ),
}).annotate({
  description: 'A time period inside of an example that has a time dimension (e.g. video).',
})

export type TimeSegment = Schema.Schema.Type<typeof TimeSegmentSchema>

export const VideoClassificationAnnotationSchema = Schema.Struct({
  classificationAnnotation: Schema.optionalKey(
    ClassificationAnnotationSchema.annotate({
      description: 'Output only . The classification details of this annotation.',
    }),
  ),
  timeSegment: Schema.optionalKey(
    TimeSegmentSchema.annotate({
      description: 'Output only . The time segment of the video to which the annotation applies.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Expresses the type of video classification. Possible values: * `segment` - Classification done on a specified by user time segment of a video. AnnotationSpec is answered to be present in that time segment, if it is present in any part of it. The video ML model evaluations are done only for this type of classification. * `shot`- Shot-level classification. AutoML Video Intelligence determines the boundaries for each camera shot in the entire segment of the video that user specified in the request configuration. AutoML Video Intelligence then returns labels and their confidence scores for each detected shot, along with the start and end time of the shot. WARNING: Model evaluation is not done for this classification type, the quality of it depends on training data, but there are no metrics provided to describe that quality. * `1s_interval` - AutoML Video Intelligence returns labels and their confidence scores for each second of the entire segment of the video that user specified in the request configuration. WARNING: Model evaluation is not done for this classification type, the quality of it depends on training data, but there are no metrics provided to describe that quality.',
    }),
  ),
}).annotate({ description: 'Contains annotation details specific to video classification.' })

export type VideoClassificationAnnotation = Schema.Schema.Type<
  typeof VideoClassificationAnnotationSchema
>

export const VideoObjectTrackingAnnotationSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description:
        'Required. The rectangle representing the object location on the frame (i.e. at the time_offset of the video).',
    }),
  ),
  instanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The instance of the object, expressed as a positive integer. Used to tell apart objects of the same type (i.e. AnnotationSpec) when multiple are present on a single example. NOTE: Instance ID prediction quality is not a part of model evaluation and is done as best effort. Especially in cases when an entity goes off-screen for a longer time (minutes), when it comes back it may be given a new instance ID.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The confidence that this annotation is positive for the video at the time_offset, value in [0, 1], higher means higher positivity confidence. For annotations created by the user the score is 1. When user approves an annotation, the original float score is kept (and not changed to 1).',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. A time (frame) of a video to which this annotation pertains. Represented as the duration since the video's start.",
    }),
  ),
}).annotate({ description: 'Annotation details for video object tracking.' })

export type VideoObjectTrackingAnnotation = Schema.Schema.Type<
  typeof VideoObjectTrackingAnnotationSchema
>

export const AnnotationPayloadSchema = Schema.Struct({
  annotationSpecId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only . The resource ID of the annotation spec that this annotation pertains to. The annotation spec comes from either an ancestor dataset, or the dataset that was used to train the model in use.',
    }),
  ),
  classification: Schema.optionalKey(
    ClassificationAnnotationSchema.annotate({
      description: 'Annotation details for content or image classification.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The value of display_name when the model was trained. Because this field returns a value at model training time, for different models trained using the same dataset, the returned value could be different as model owner could update the `display_name` between any two model training.',
    }),
  ),
  imageObjectDetection: Schema.optionalKey(
    ImageObjectDetectionAnnotationSchema.annotate({
      description: 'Annotation details for image object detection.',
    }),
  ),
  tables: Schema.optionalKey(
    TablesAnnotationSchema.annotate({ description: 'Annotation details for Tables.' }),
  ),
  textExtraction: Schema.optionalKey(
    TextExtractionAnnotationSchema.annotate({
      description: 'Annotation details for text extraction.',
    }),
  ),
  textSentiment: Schema.optionalKey(
    TextSentimentAnnotationSchema.annotate({
      description: 'Annotation details for text sentiment.',
    }),
  ),
  translation: Schema.optionalKey(
    TranslationAnnotationSchema.annotate({ description: 'Annotation details for translation.' }),
  ),
  videoClassification: Schema.optionalKey(
    VideoClassificationAnnotationSchema.annotate({
      description:
        'Annotation details for video classification. Returned for Video Classification predictions.',
    }),
  ),
  videoObjectTracking: Schema.optionalKey(
    VideoObjectTrackingAnnotationSchema.annotate({
      description: 'Annotation details for video object tracking.',
    }),
  ),
}).annotate({ description: 'Contains annotation information that is relevant to AutoML.' })

export type AnnotationPayload = Schema.Schema.Type<typeof AnnotationPayloadSchema>

export const AnnotationSpecSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the annotation spec to show in the interface. The name can be up to 32 characters long and must match the regexp `[a-zA-Z0-9_]+`.',
    }),
  ),
  exampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The number of examples in the parent dataset labeled by the annotation spec.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Resource name of the annotation spec. Form: 'projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/annotationSpecs/{annotation_spec_id}'",
    }),
  ),
}).annotate({ description: 'A definition of an annotation spec.' })

export type AnnotationSpec = Schema.Schema.Type<typeof AnnotationSpecSchema>

export const SingleCategoryStatsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of occurrences of this value in the series.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The CATEGORY value.' })),
}).annotate({ description: 'The statistics of a single CATEGORY value.' })

export type SingleCategoryStats = Schema.Schema.Type<typeof SingleCategoryStatsSchema>

export const CategoryStatsSchema = Schema.Struct({
  topCategoryStats: Schema.optionalKey(
    Schema.Array(SingleCategoryStatsSchema).annotate({
      description: 'The statistics of the top 20 CATEGORY values, ordered by count.',
    }),
  ),
}).annotate({ description: 'The data statistics of a series of CATEGORY values.' })

export type CategoryStats = Schema.Schema.Type<typeof CategoryStatsSchema>

export const HistogramBucketSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of data values that are in the bucket, i.e. are between min and max values.',
    }),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The maximum value of the bucket, exclusive unless max = `"Infinity"`, in which case it\'s inclusive.',
    }),
  ),
  min: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The minimum value of the bucket, inclusive.' }),
  ),
}).annotate({ description: 'A bucket of a histogram.' })

export type HistogramBucket = Schema.Schema.Type<typeof HistogramBucketSchema>

export const Float64StatsSchema = Schema.Struct({
  histogramBuckets: Schema.optionalKey(
    Schema.Array(HistogramBucketSchema).annotate({
      description:
        'Histogram buckets of the data series. Sorted by the min value of the bucket, ascendingly, and the number of the buckets is dynamically generated. The buckets are non-overlapping and completely cover whole FLOAT64 range with min of first bucket being `"-Infinity"`, and max of the last one being `"Infinity"`.',
    }),
  ),
  mean: Schema.optionalKey(Schema.Number.annotate({ description: 'The mean of the series.' })),
  quantiles: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'Ordered from 0 to k k-quantile values of the data series of n values. The value at index i is, approximately, the i*n/k-th smallest value in the series; for i = 0 and i = k these are, respectively, the min and max values.',
    }),
  ),
  standardDeviation: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The standard deviation of the series.' }),
  ),
}).annotate({ description: 'The data statistics of a series of FLOAT64 values.' })

export type Float64Stats = Schema.Schema.Type<typeof Float64StatsSchema>

export const UnigramStatsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of occurrences of this unigram in the series.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The unigram.' })),
}).annotate({ description: 'The statistics of a unigram.' })

export type UnigramStats = Schema.Schema.Type<typeof UnigramStatsSchema>

export const StringStatsSchema = Schema.Struct({
  topUnigramStats: Schema.optionalKey(
    Schema.Array(UnigramStatsSchema).annotate({
      description: 'The statistics of the top 20 unigrams, ordered by count.',
    }),
  ),
}).annotate({ description: 'The data statistics of a series of STRING values.' })

export type StringStats = Schema.Schema.Type<typeof StringStatsSchema>

export const GranularStatsSchema = Schema.Struct({
  buckets: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map from granularity key to example count for that key. E.g. for hour_of_day `13` means 1pm, or for month_of_year `5` means May).',
    }),
  ),
}).annotate({ description: 'Stats split by a defined in context granularity.' })

export type GranularStats = Schema.Schema.Type<typeof GranularStatsSchema>

export const TimestampStatsSchema = Schema.Struct({
  granularStats: Schema.optionalKey(
    Schema.Record(Schema.String, GranularStatsSchema).annotate({
      description:
        'The string key is the pre-defined granularity. Currently supported: hour_of_day, day_of_week, month_of_year. Granularities finer that the granularity of timestamp data are not populated (e.g. if timestamps are at day granularity, then hour_of_day is not populated).',
    }),
  ),
}).annotate({ description: 'The data statistics of a series of TIMESTAMP values.' })

export type TimestampStats = Schema.Schema.Type<typeof TimestampStatsSchema>

type ArrayStatsType = { memberStats?: Schema.Schema.Type<typeof DataStatsSchema> }

export const ArrayStatsSchema: Schema.Codec<ArrayStatsType, unknown> = Schema.Struct({
  memberStats: Schema.optionalKey(
    Schema.suspend(() => DataStatsSchema).annotate({
      description:
        'Stats of all the values of all arrays, as if they were a single long series of data. The type depends on the element type of the array.',
    }),
  ),
}).annotate({ description: 'The data statistics of a series of ARRAY values.' })

export type ArrayStats = Schema.Schema.Type<typeof ArrayStatsSchema>

type DataStatsType = {
  arrayStats?: Schema.Schema.Type<typeof ArrayStatsSchema>
  categoryStats?: Schema.Schema.Type<typeof CategoryStatsSchema>
  distinctValueCount?: string
  float64Stats?: Schema.Schema.Type<typeof Float64StatsSchema>
  nullValueCount?: string
  stringStats?: Schema.Schema.Type<typeof StringStatsSchema>
  structStats?: Schema.Schema.Type<typeof StructStatsSchema>
  timestampStats?: Schema.Schema.Type<typeof TimestampStatsSchema>
  validValueCount?: string
}

export const DataStatsSchema: Schema.Codec<DataStatsType, unknown> = Schema.Struct({
  arrayStats: Schema.optionalKey(
    Schema.suspend(() => ArrayStatsSchema).annotate({
      description: 'The statistics for ARRAY DataType.',
    }),
  ),
  categoryStats: Schema.optionalKey(
    CategoryStatsSchema.annotate({ description: 'The statistics for CATEGORY DataType.' }),
  ),
  distinctValueCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of distinct values.' }),
  ),
  float64Stats: Schema.optionalKey(
    Float64StatsSchema.annotate({ description: 'The statistics for FLOAT64 DataType.' }),
  ),
  nullValueCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of values that are null.' }),
  ),
  stringStats: Schema.optionalKey(
    StringStatsSchema.annotate({ description: 'The statistics for STRING DataType.' }),
  ),
  structStats: Schema.optionalKey(
    Schema.suspend(() => StructStatsSchema).annotate({
      description: 'The statistics for STRUCT DataType.',
    }),
  ),
  timestampStats: Schema.optionalKey(
    TimestampStatsSchema.annotate({ description: 'The statistics for TIMESTAMP DataType.' }),
  ),
  validValueCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of values that are valid.' }),
  ),
}).annotate({
  description: 'The data statistics of a series of values that share the same DataType.',
})

export type DataStats = Schema.Schema.Type<typeof DataStatsSchema>

type StructStatsType = {
  fieldStats?: { [key: string]: Schema.Schema.Type<typeof DataStatsSchema> }
}

export const StructStatsSchema: Schema.Codec<StructStatsType, unknown> = Schema.Struct({
  fieldStats: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => DataStatsSchema),
    ).annotate({
      description:
        'Map from a field name of the struct to data stats aggregated over series of all data in that field across all the structs.',
    }),
  ),
}).annotate({ description: 'The data statistics of a series of STRUCT values.' })

export type StructStats = Schema.Schema.Type<typeof StructStatsSchema>

export const BigQuerySourceSchema = Schema.Struct({
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. BigQuery URI to a table, up to 2000 characters long. Accepted forms: * BigQuery path e.g. bq://projectId.bqDatasetId.bqTableId',
    }),
  ),
}).annotate({ description: 'The BigQuery location for the input content.' })

export type BigQuerySource = Schema.Schema.Type<typeof BigQuerySourceSchema>

export const GcsSourceSchema = Schema.Struct({
  inputUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Google Cloud Storage URIs to input files, up to 2000 characters long. Accepted forms: * Full object path, e.g. gs://bucket/directory/object.csv',
    }),
  ),
}).annotate({ description: 'The Google Cloud Storage location for the input content.' })

export type GcsSource = Schema.Schema.Type<typeof GcsSourceSchema>

export const BatchPredictInputConfigSchema = Schema.Struct({
  bigquerySource: Schema.optionalKey(
    BigQuerySourceSchema.annotate({ description: 'The BigQuery location for the input content.' }),
  ),
  gcsSource: Schema.optionalKey(
    GcsSourceSchema.annotate({
      description: 'The Google Cloud Storage location for the input content.',
    }),
  ),
}).annotate({
  description:
    'Input configuration for BatchPredict Action. The format of input depends on the ML problem of the model used for prediction. As input source the gcs_source is expected, unless specified otherwise. The formats are represented in EBNF with commas being literal and with non-terminal symbols defined near the end of this comment. The formats are: * For Image Classification: CSV file(s) with each line having just a single column: GCS_FILE_PATH which leads to image of up to 30MB in size. Supported extensions: .JPEG, .GIF, .PNG. This path is treated as the ID in the Batch predict output. Three sample rows: gs://folder/image1.jpeg gs://folder/image2.gif gs://folder/image3.png * For Image Object Detection: CSV file(s) with each line having just a single column: GCS_FILE_PATH which leads to image of up to 30MB in size. Supported extensions: .JPEG, .GIF, .PNG. This path is treated as the ID in the Batch predict output. Three sample rows: gs://folder/image1.jpeg gs://folder/image2.gif gs://folder/image3.png * For Video Classification: CSV file(s) with each line in format: GCS_FILE_PATH,TIME_SEGMENT_START,TIME_SEGMENT_END GCS_FILE_PATH leads to video of up to 50GB in size and up to 3h duration. Supported extensions: .MOV, .MPEG4, .MP4, .AVI. TIME_SEGMENT_START and TIME_SEGMENT_END must be within the length of the video, and end has to be after the start. Three sample rows: gs://folder/video1.mp4,10,40 gs://folder/video1.mp4,20,60 gs://folder/vid2.mov,0,inf * For Video Object Tracking: CSV file(s) with each line in format: GCS_FILE_PATH,TIME_SEGMENT_START,TIME_SEGMENT_END GCS_FILE_PATH leads to video of up to 50GB in size and up to 3h duration. Supported extensions: .MOV, .MPEG4, .MP4, .AVI. TIME_SEGMENT_START and TIME_SEGMENT_END must be within the length of the video, and end has to be after the start. Three sample rows: gs://folder/video1.mp4,10,240 gs://folder/video1.mp4,300,360 gs://folder/vid2.mov,0,inf * For Text Classification: CSV file(s) with each line having just a single column: GCS_FILE_PATH | TEXT_SNIPPET Any given text file can have size upto 128kB. Any given text snippet content must have 60,000 characters or less. Three sample rows: gs://folder/text1.txt "Some text content to predict" gs://folder/text3.pdf Supported file extensions: .txt, .pdf * For Text Sentiment: CSV file(s) with each line having just a single column: GCS_FILE_PATH | TEXT_SNIPPET Any given text file can have size upto 128kB. Any given text snippet content must have 500 characters or less. Three sample rows: gs://folder/text1.txt "Some text content to predict" gs://folder/text3.pdf Supported file extensions: .txt, .pdf * For Text Extraction .JSONL (i.e. JSON Lines) file(s) which either provide text in-line or as documents (for a single BatchPredict call only one of the these formats may be used). The in-line .JSONL file(s) contain per line a proto that wraps a temporary user-assigned TextSnippet ID (string up to 2000 characters long) called "id", a TextSnippet proto (in json representation) and zero or more TextFeature protos. Any given text snippet content must have 30,000 characters or less, and also be UTF-8 NFC encoded (ASCII already is). The IDs provided should be unique. The document .JSONL file(s) contain, per line, a proto that wraps a Document proto with input_config set. Only PDF documents are supported now, and each document must be up to 2MB large. Any given .JSONL file must be 100MB or smaller, and no more than 20 files may be given. Sample in-line JSON Lines file (presented here with artificial line breaks, but the only actual line break is denoted by \\n): { "id": "my_first_id", "text_snippet": { "content": "dog car cat"}, "text_features": [ { "text_segment": {"start_offset": 4, "end_offset": 6}, "structural_type": PARAGRAPH, "bounding_poly": { "normalized_vertices": [ {"x": 0.1, "y": 0.1}, {"x": 0.1, "y": 0.3}, {"x": 0.3, "y": 0.3}, {"x": 0.3, "y": 0.1}, ] }, } ], }\\n { "id": "2", "text_snippet": { "content": "An elaborate content", "mime_type": "text/plain" } } Sample document JSON Lines file (presented here with artificial line breaks, but the only actual line break is denoted by \\n).: { "document": { "input_config": { "gcs_source": { "input_uris": [ "gs://folder/document1.pdf" ] } } } }\\n { "document": { "input_config": { "gcs_source": { "input_uris": [ "gs://folder/document2.pdf" ] } } } } * For Tables: Either gcs_source or bigquery_source. GCS case: CSV file(s), each by itself 10GB or smaller and total size must be 100GB or smaller, where first file must have a header containing column names. If the first row of a subsequent file is the same as the header, then it is also treated as a header. All other rows contain values for the corresponding columns. The column names must contain the model\'s input_feature_column_specs\' display_name-s (order doesn\'t matter). The columns corresponding to the model\'s input feature column specs must contain values compatible with the column spec\'s data types. Prediction on all the rows, i.e. the CSV lines, will be attempted. For FORECASTING prediction_type: all columns having TIME_SERIES_AVAILABLE_PAST_ONLY type will be ignored. First three sample rows of a CSV file: "First Name","Last Name","Dob","Addresses" "John","Doe","1968-01-22","[{"status":"current","address":"123_First_Avenue","city":"Seattle","state":"WA","zip":"11111","numberOfYears":"1"},{"status":"previous","address":"456_Main_Street","city":"Portland","state":"OR","zip":"22222","numberOfYears":"5"}]" "Jane","Doe","1980-10-16","[{"status":"current","address":"789_Any_Avenue","city":"Albany","state":"NY","zip":"33333","numberOfYears":"2"},{"status":"previous","address":"321_Main_Street","city":"Hoboken","state":"NJ","zip":"44444","numberOfYears":"3"}]} BigQuery case: An URI of a BigQuery table. The user data size of the BigQuery table must be 100GB or smaller. The column names must contain the model\'s input_feature_column_specs\' display_name-s (order doesn\'t matter). The columns corresponding to the model\'s input feature column specs must contain values compatible with the column spec\'s data types. Prediction on all the rows of the table will be attempted. For FORECASTING prediction_type: all columns having TIME_SERIES_AVAILABLE_PAST_ONLY type will be ignored. Definitions: GCS_FILE_PATH = A path to file on GCS, e.g. "gs://folder/video.avi". TEXT_SNIPPET = A content of a text snippet, UTF-8 encoded, enclosed within double quotes ("") TIME_SEGMENT_START = TIME_OFFSET Expresses a beginning, inclusive, of a time segment within an example that has a time dimension (e.g. video). TIME_SEGMENT_END = TIME_OFFSET Expresses an end, exclusive, of a time segment within an example that has a time dimension (e.g. video). TIME_OFFSET = A number of seconds as measured from the start of an example (e.g. video). Fractions are allowed, up to a microsecond precision. "inf" is allowed and it means the end of the example. Errors: If any of the provided CSV files can\'t be parsed or if more than certain percent of CSV rows cannot be processed then the operation fails and prediction does not happen. Regardless of overall success or failure the per-row failures, up to a certain count cap, will be listed in Operation.metadata.partial_failures.',
})

export type BatchPredictInputConfig = Schema.Schema.Type<typeof BatchPredictInputConfigSchema>

export const BatchPredictOutputInfoSchema = Schema.Struct({
  bigqueryOutputDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path of the BigQuery dataset created, in bq://projectId.bqDatasetId format, into which the prediction output is written.',
    }),
  ),
  gcsOutputDirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full path of the Google Cloud Storage directory created, into which the prediction output is written.',
    }),
  ),
}).annotate({
  description:
    "Further describes this batch predict's output. Supplements BatchPredictOutputConfig.",
})

export type BatchPredictOutputInfo = Schema.Schema.Type<typeof BatchPredictOutputInfoSchema>

export const BatchPredictOperationMetadataSchema = Schema.Struct({
  inputConfig: Schema.optionalKey(
    BatchPredictInputConfigSchema.annotate({
      description:
        'Output only. The input config that was given upon starting this batch predict operation.',
    }),
  ),
  outputInfo: Schema.optionalKey(
    BatchPredictOutputInfoSchema.annotate({
      description: "Output only. Information further describing this batch predict's output.",
    }),
  ),
}).annotate({ description: 'Details of BatchPredict operation.' })

export type BatchPredictOperationMetadata = Schema.Schema.Type<
  typeof BatchPredictOperationMetadataSchema
>

export const BigQueryDestinationSchema = Schema.Struct({
  outputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. BigQuery URI to a project, up to 2000 characters long. Accepted forms: * BigQuery path e.g. bq://projectId',
    }),
  ),
}).annotate({ description: 'The BigQuery location for the output content.' })

export type BigQueryDestination = Schema.Schema.Type<typeof BigQueryDestinationSchema>

export const GcsDestinationSchema = Schema.Struct({
  outputUriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Google Cloud Storage URI to output directory, up to 2000 characters long. Accepted forms: * Prefix path: gs://bucket/directory The requesting user must have write permission to the bucket. The directory is created if it doesn't exist.",
    }),
  ),
}).annotate({
  description: 'The Google Cloud Storage location where the output is to be written to.',
})

export type GcsDestination = Schema.Schema.Type<typeof GcsDestinationSchema>

export const BatchPredictOutputConfigSchema = Schema.Struct({
  bigqueryDestination: Schema.optionalKey(
    BigQueryDestinationSchema.annotate({
      description: 'The BigQuery location where the output is to be written to.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GcsDestinationSchema.annotate({
      description:
        'The Google Cloud Storage location of the directory where the output is to be written to.',
    }),
  ),
}).annotate({
  description:
    'Output configuration for BatchPredict Action. As destination the gcs_destination must be set unless specified otherwise for a domain. If gcs_destination is set then in the given directory a new directory is created. Its name will be "prediction--", where timestamp is in YYYY-MM-DDThh:mm:ss.sssZ ISO-8601 format. The contents of it depends on the ML problem the predictions are made for. * For Image Classification: In the created directory files `image_classification_1.jsonl`, `image_classification_2.jsonl`,...,`image_classification_N.jsonl` will be created, where N may be 1, and depends on the total number of the successfully predicted images and annotations. A single image will be listed only once with all its annotations, and its annotations will never be split across files. Each .JSONL file will contain, per line, a JSON representation of a proto that wraps image\'s "ID" : "" followed by a list of zero or more AnnotationPayload protos (called annotations), which have classification detail populated. If prediction for any image failed (partially or completely), then an additional `errors_1.jsonl`, `errors_2.jsonl`,..., `errors_N.jsonl` files will be created (N depends on total number of failed predictions). These files will have a JSON representation of a proto that wraps the same "ID" : "" but here followed by exactly one [`google.rpc.Status`](https: //github.com/googleapis/googleapis/blob/master/google/rpc/status.proto) containing only `code` and `message`fields. * For Image Object Detection: In the created directory files `image_object_detection_1.jsonl`, `image_object_detection_2.jsonl`,...,`image_object_detection_N.jsonl` will be created, where N may be 1, and depends on the total number of the successfully predicted images and annotations. Each .JSONL file will contain, per line, a JSON representation of a proto that wraps image\'s "ID" : "" followed by a list of zero or more AnnotationPayload protos (called annotations), which have image_object_detection detail populated. A single image will be listed only once with all its annotations, and its annotations will never be split across files. If prediction for any image failed (partially or completely), then additional `errors_1.jsonl`, `errors_2.jsonl`,..., `errors_N.jsonl` files will be created (N depends on total number of failed predictions). These files will have a JSON representation of a proto that wraps the same "ID" : "" but here followed by exactly one [`google.rpc.Status`](https: //github.com/googleapis/googleapis/blob/master/google/rpc/status.proto) containing only `code` and `message`fields. * For Video Classification: In the created directory a video_classification.csv file, and a .JSON file per each video classification requested in the input (i.e. each line in given CSV(s)), will be created. The format of video_classification.csv is: GCS_FILE_PATH,TIME_SEGMENT_START,TIME_SEGMENT_END,JSON_FILE_NAME,STATUS where: GCS_FILE_PATH,TIME_SEGMENT_START,TIME_SEGMENT_END = matches 1 to 1 the prediction input lines (i.e. video_classification.csv has precisely the same number of lines as the prediction input had.) JSON_FILE_NAME = Name of .JSON file in the output directory, which contains prediction responses for the video time segment. STATUS = "OK" if prediction completed successfully, or an error code with message otherwise. If STATUS is not "OK" then the .JSON file for that line may not exist or be empty. Each .JSON file, assuming STATUS is "OK", will contain a list of AnnotationPayload protos in JSON format, which are the predictions for the video time segment the file is assigned to in the video_classification.csv. All AnnotationPayload protos will have video_classification field set, and will be sorted by video_classification.type field (note that the returned types are governed by `classifaction_types` parameter in PredictService.BatchPredictRequest.params). * For Video Object Tracking: In the created directory a video_object_tracking.csv file will be created, and multiple files video_object_trackinng_1.json, video_object_trackinng_2.json,..., video_object_trackinng_N.json, where N is the number of requests in the input (i.e. the number of lines in given CSV(s)). The format of video_object_tracking.csv is: GCS_FILE_PATH,TIME_SEGMENT_START,TIME_SEGMENT_END,JSON_FILE_NAME,STATUS where: GCS_FILE_PATH,TIME_SEGMENT_START,TIME_SEGMENT_END = matches 1 to 1 the prediction input lines (i.e. video_object_tracking.csv has precisely the same number of lines as the prediction input had.) JSON_FILE_NAME = Name of .JSON file in the output directory, which contains prediction responses for the video time segment. STATUS = "OK" if prediction completed successfully, or an error code with message otherwise. If STATUS is not "OK" then the .JSON file for that line may not exist or be empty. Each .JSON file, assuming STATUS is "OK", will contain a list of AnnotationPayload protos in JSON format, which are the predictions for each frame of the video time segment the file is assigned to in video_object_tracking.csv. All AnnotationPayload protos will have video_object_tracking field set. * For Text Classification: In the created directory files `text_classification_1.jsonl`, `text_classification_2.jsonl`,...,`text_classification_N.jsonl` will be created, where N may be 1, and depends on the total number of inputs and annotations found. Each .JSONL file will contain, per line, a JSON representation of a proto that wraps input text snippet or input text file and a list of zero or more AnnotationPayload protos (called annotations), which have classification detail populated. A single text snippet or file will be listed only once with all its annotations, and its annotations will never be split across files. If prediction for any text snippet or file failed (partially or completely), then additional `errors_1.jsonl`, `errors_2.jsonl`,..., `errors_N.jsonl` files will be created (N depends on total number of failed predictions). These files will have a JSON representation of a proto that wraps input text snippet or input text file followed by exactly one [`google.rpc.Status`](https: //github.com/googleapis/googleapis/blob/master/google/rpc/status.proto) containing only `code` and `message`. * For Text Sentiment: In the created directory files `text_sentiment_1.jsonl`, `text_sentiment_2.jsonl`,...,`text_sentiment_N.jsonl` will be created, where N may be 1, and depends on the total number of inputs and annotations found. Each .JSONL file will contain, per line, a JSON representation of a proto that wraps input text snippet or input text file and a list of zero or more AnnotationPayload protos (called annotations), which have text_sentiment detail populated. A single text snippet or file will be listed only once with all its annotations, and its annotations will never be split across files. If prediction for any text snippet or file failed (partially or completely), then additional `errors_1.jsonl`, `errors_2.jsonl`,..., `errors_N.jsonl` files will be created (N depends on total number of failed predictions). These files will have a JSON representation of a proto that wraps input text snippet or input text file followed by exactly one [`google.rpc.Status`](https: //github.com/googleapis/googleapis/blob/master/google/rpc/status.proto) containing only `code` and `message`. * For Text Extraction: In the created directory files `text_extraction_1.jsonl`, `text_extraction_2.jsonl`,...,`text_extraction_N.jsonl` will be created, where N may be 1, and depends on the total number of inputs and annotations found. The contents of these .JSONL file(s) depend on whether the input used inline text, or documents. If input was inline, then each .JSONL file will contain, per line, a JSON representation of a proto that wraps given in request text snippet\'s "id" (if specified), followed by input text snippet, and a list of zero or more AnnotationPayload protos (called annotations), which have text_extraction detail populated. A single text snippet will be listed only once with all its annotations, and its annotations will never be split across files. If input used documents, then each .JSONL file will contain, per line, a JSON representation of a proto that wraps given in request document proto, followed by its OCR-ed representation in the form of a text snippet, finally followed by a list of zero or more AnnotationPayload protos (called annotations), which have text_extraction detail populated and refer, via their indices, to the OCR-ed text snippet. A single document (and its text snippet) will be listed only once with all its annotations, and its annotations will never be split across files. If prediction for any text snippet failed (partially or completely), then additional `errors_1.jsonl`, `errors_2.jsonl`,..., `errors_N.jsonl` files will be created (N depends on total number of failed predictions). These files will have a JSON representation of a proto that wraps either the "id" : "" (in case of inline) or the document proto (in case of document) but here followed by exactly one [`google.rpc.Status`](https: //github.com/googleapis/googleapis/blob/master/google/rpc/status.proto) containing only `code` and `message`. * For Tables: Output depends on whether gcs_destination or bigquery_destination is set (either is allowed). GCS case: In the created directory files `tables_1.csv`, `tables_2.csv`,..., `tables_N.csv` will be created, where N may be 1, and depends on the total number of the successfully predicted rows. For all CLASSIFICATION prediction_type-s: Each .csv file will contain a header, listing all columns\' display_name-s given on input followed by M target column names in the format of "__score" where M is the number of distinct target values, i.e. number of distinct values in the target column of the table used to train the model. Subsequent lines will contain the respective values of successfully predicted rows, with the last, i.e. the target, columns having the corresponding prediction scores. For REGRESSION and FORECASTING prediction_type-s: Each .csv file will contain a header, listing all columns\' display_name-s given on input followed by the predicted target column with name in the format of "predicted_" Subsequent lines will contain the respective values of successfully predicted rows, with the last, i.e. the target, column having the predicted target value. If prediction for any rows failed, then an additional `errors_1.csv`, `errors_2.csv`,..., `errors_N.csv` will be created (N depends on total number of failed rows). These files will have analogous format as `tables_*.csv`, but always with a single target column having [`google.rpc.Status`](https: //github.com/googleapis/googleapis/blob/master/google/rpc/status.proto) represented as a JSON string, and containing only `code` and `message`. BigQuery case: bigquery_destination pointing to a BigQuery project must be set. In the given project a new dataset will be created with name `prediction__` where will be made BigQuery-dataset-name compatible (e.g. most special characters will become underscores), and timestamp will be in YYYY_MM_DDThh_mm_ss_sssZ "based on ISO-8601" format. In the dataset two tables will be created, `predictions`, and `errors`. The `predictions` table\'s column names will be the input columns\' display_name-s followed by the target column with name in the format of "predicted_" The input feature columns will contain the respective values of successfully predicted rows, with the target column having an ARRAY of AnnotationPayloads, represented as STRUCT-s, containing TablesAnnotation. The `errors` table contains rows for which the prediction has failed, it has analogous input columns while the target column name is in the format of "errors_", and as a value has [`google.rpc.Status`](https: //github.com/googleapis/googleapis/blob/master/google/rpc/status.proto) represented as a STRUCT, and containing only `code` and `message`.',
})

export type BatchPredictOutputConfig = Schema.Schema.Type<typeof BatchPredictOutputConfigSchema>

export const BatchPredictRequestSchema = Schema.Struct({
  inputConfig: Schema.optionalKey(
    BatchPredictInputConfigSchema.annotate({
      description: 'Required. The input configuration for batch prediction.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    BatchPredictOutputConfigSchema.annotate({
      description:
        'Required. The Configuration specifying where output predictions should be written.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Required. Additional domain-specific parameters for the predictions, any string must be up to 25000 characters long. * For Text Classification: `score_threshold` - (float) A value from 0.0 to 1.0. When the model makes predictions for a text snippet, it will only produce results that have at least this confidence score. The default is 0.5. * For Image Classification: `score_threshold` - (float) A value from 0.0 to 1.0. When the model makes predictions for an image, it will only produce results that have at least this confidence score. The default is 0.5. * For Image Object Detection: `score_threshold` - (float) When Model detects objects on the image, it will only produce bounding boxes which have at least this confidence score. Value in 0 to 1 range, default is 0.5. `max_bounding_box_count` - (int64) No more than this number of bounding boxes will be produced per image. Default is 100, the requested value may be limited by server. * For Video Classification : `score_threshold` - (float) A value from 0.0 to 1.0. When the model makes predictions for a video, it will only produce results that have at least this confidence score. The default is 0.5. `segment_classification` - (boolean) Set to true to request segment-level classification. AutoML Video Intelligence returns labels and their confidence scores for the entire segment of the video that user specified in the request configuration. The default is "true". `shot_classification` - (boolean) Set to true to request shot-level classification. AutoML Video Intelligence determines the boundaries for each camera shot in the entire segment of the video that user specified in the request configuration. AutoML Video Intelligence then returns labels and their confidence scores for each detected shot, along with the start and end time of the shot. WARNING: Model evaluation is not done for this classification type, the quality of it depends on training data, but there are no metrics provided to describe that quality. The default is "false". `1s_interval_classification` - (boolean) Set to true to request classification for a video at one-second intervals. AutoML Video Intelligence returns labels and their confidence scores for each second of the entire segment of the video that user specified in the request configuration. WARNING: Model evaluation is not done for this classification type, the quality of it depends on training data, but there are no metrics provided to describe that quality. The default is "false". * For Tables: feature_importance - (boolean) Whether feature importance should be populated in the returned TablesAnnotations. The default is false. * For Video Object Tracking: `score_threshold` - (float) When Model detects objects on video frames, it will only produce bounding boxes which have at least this confidence score. Value in 0 to 1 range, default is 0.5. `max_bounding_box_count` - (int64) No more than this number of bounding boxes will be returned per frame. Default is 100, the requested value may be limited by server. `min_bounding_box_size` - (float) Only bounding boxes with shortest edge at least that long as a relative value of video frame size will be returned. Value in 0 to 1 range. Default is 0.',
    }),
  ),
}).annotate({ description: 'Request message for PredictionService.BatchPredict.' })

export type BatchPredictRequest = Schema.Schema.Type<typeof BatchPredictRequestSchema>

export const BatchPredictResultSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional domain-specific prediction response metadata. * For Image Object Detection: `max_bounding_box_count` - (int64) At most that many bounding boxes per image could have been returned. * For Video Object Tracking: `max_bounding_box_count` - (int64) At most that many bounding boxes per frame could have been returned.',
    }),
  ),
}).annotate({
  description:
    'Result of the Batch Predict. This message is returned in response of the operation returned by the PredictionService.BatchPredict.',
})

export type BatchPredictResult = Schema.Schema.Type<typeof BatchPredictResultSchema>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const BoundingBoxMetricsEntryConfidenceMetricsEntrySchema = Schema.Struct({
  confidenceThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Output only. The confidence threshold value used to compute the metrics.',
    }),
  ),
  f1Score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. The harmonic mean of recall and precision.' }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. Precision under the given confidence threshold.' }),
  ),
  recall: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. Recall under the given confidence threshold.' }),
  ),
}).annotate({ description: 'Metrics for a single confidence threshold.' })

export type BoundingBoxMetricsEntryConfidenceMetricsEntry = Schema.Schema.Type<
  typeof BoundingBoxMetricsEntryConfidenceMetricsEntrySchema
>

export const BoundingBoxMetricsEntrySchema = Schema.Struct({
  confidenceMetricsEntries: Schema.optionalKey(
    Schema.Array(BoundingBoxMetricsEntryConfidenceMetricsEntrySchema).annotate({
      description:
        'Output only. Metrics for each label-match confidence_threshold from 0.05,0.10,...,0.95,0.96,0.97,0.98,0.99. Precision-recall curve is derived from them.',
    }),
  ),
  iouThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The intersection-over-union threshold value used to compute this metrics entry.',
    }),
  ),
  meanAveragePrecision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Output only. The mean average precision, most often close to au_prc.',
    }),
  ),
}).annotate({
  description:
    'Bounding box matching model metrics for a single intersection-over-union threshold and multiple label match confidence thresholds.',
})

export type BoundingBoxMetricsEntry = Schema.Schema.Type<typeof BoundingBoxMetricsEntrySchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const ClassificationEvaluationMetricsConfidenceMetricsEntrySchema = Schema.Struct({
  confidenceThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. Metrics are computed with an assumption that the model never returns predictions with score lower than this value.',
    }),
  ),
  f1Score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. The harmonic mean of recall and precision.' }),
  ),
  f1ScoreAt1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. The harmonic mean of recall_at1 and precision_at1.' }),
  ),
  falseNegativeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of ground truth labels that are not matched by a model created label.',
    }),
  ),
  falsePositiveCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of model created labels that do not match a ground truth label.',
    }),
  ),
  falsePositiveRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Output only. False Positive Rate for the given confidence threshold.',
    }),
  ),
  falsePositiveRateAt1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The False Positive Rate when only considering the label that has the highest prediction score and not below the confidence threshold for each example.',
    }),
  ),
  positionThreshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. Metrics are computed with an assumption that the model always returns at most this many predictions (ordered by their score, descendingly), but they all still need to meet the confidence_threshold.',
    }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. Precision for the given confidence threshold.' }),
  ),
  precisionAt1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The precision when only considering the label that has the highest prediction score and not below the confidence threshold for each example.',
    }),
  ),
  recall: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Output only. Recall (True Positive Rate) for the given confidence threshold.',
    }),
  ),
  recallAt1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The Recall (True Positive Rate) when only considering the label that has the highest prediction score and not below the confidence threshold for each example.',
    }),
  ),
  trueNegativeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of labels that were not created by the model, but if they would, they would not match a ground truth label.',
    }),
  ),
  truePositiveCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of model created labels that match a ground truth label.',
    }),
  ),
}).annotate({ description: 'Metrics for a single confidence threshold.' })

export type ClassificationEvaluationMetricsConfidenceMetricsEntry = Schema.Schema.Type<
  typeof ClassificationEvaluationMetricsConfidenceMetricsEntrySchema
>

export const ClassificationEvaluationMetricsConfusionMatrixRowSchema = Schema.Struct({
  exampleCount: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Output only. Value of the specific cell in the confusion matrix. The number of values each row has (i.e. the length of the row) is equal to the length of the `annotation_spec_id` field or, if that one is not populated, length of the display_name field.',
    }),
  ),
}).annotate({ description: 'Output only. A row in the confusion matrix.' })

export type ClassificationEvaluationMetricsConfusionMatrixRow = Schema.Schema.Type<
  typeof ClassificationEvaluationMetricsConfusionMatrixRowSchema
>

export const ConfusionMatrixSchema = Schema.Struct({
  annotationSpecId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. IDs of the annotation specs used in the confusion matrix. For Tables CLASSIFICATION prediction_type only list of annotation_spec_display_name-s is populated.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Display name of the annotation specs used in the confusion matrix, as they were at the moment of the evaluation. For Tables CLASSIFICATION prediction_type-s, distinct values of the target column at the moment of the model evaluation are populated here.',
    }),
  ),
  row: Schema.optionalKey(
    Schema.Array(ClassificationEvaluationMetricsConfusionMatrixRowSchema).annotate({
      description:
        'Output only. Rows in the confusion matrix. The number of rows is equal to the size of `annotation_spec_id`. `row[i].example_count[j]` is the number of examples that have ground truth of the `annotation_spec_id[i]` and are predicted as `annotation_spec_id[j]` by the model being evaluated.',
    }),
  ),
}).annotate({ description: 'Confusion matrix of the model running the classification.' })

export type ConfusionMatrix = Schema.Schema.Type<typeof ConfusionMatrixSchema>

export const ClassificationEvaluationMetricsSchema = Schema.Struct({
  annotationSpecId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The annotation spec ids used for this evaluation.',
    }),
  ),
  auPrc: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The Area Under Precision-Recall Curve metric. Micro-averaged for the overall evaluation.',
    }),
  ),
  auRoc: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The Area Under Receiver Operating Characteristic curve metric. Micro-averaged for the overall evaluation.',
    }),
  ),
  baseAuPrc: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The Area Under Precision-Recall Curve metric based on priors. Micro-averaged for the overall evaluation. Deprecated.',
    }),
  ),
  confidenceMetricsEntry: Schema.optionalKey(
    Schema.Array(ClassificationEvaluationMetricsConfidenceMetricsEntrySchema).annotate({
      description:
        'Output only. Metrics for each confidence_threshold in 0.00,0.05,0.10,...,0.95,0.96,0.97,0.98,0.99 and position_threshold = INT32_MAX_VALUE. ROC and precision-recall curves, and other aggregated metrics are derived from them. The confidence metrics entries may also be supplied for additional values of position_threshold, but from these no aggregated metrics are computed.',
    }),
  ),
  confusionMatrix: Schema.optionalKey(
    ConfusionMatrixSchema.annotate({
      description:
        'Output only. Confusion matrix of the evaluation. Only set for MULTICLASS classification problems where number of labels is no more than 10. Only set for model level evaluation, not for evaluation per label.',
    }),
  ),
  logLoss: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. The Log Loss metric.' }),
  ),
}).annotate({
  description:
    'Model evaluation metrics for classification problems. Note: For Video Classification this metrics only describe quality of the Video Classification predictions of "segment_classification" type.',
})

export type ClassificationEvaluationMetrics = Schema.Schema.Type<
  typeof ClassificationEvaluationMetricsSchema
>

type DataTypeType = {
  listElementType?: DataTypeType
  nullable?: boolean
  structType?: Schema.Schema.Type<typeof StructTypeSchema>
  timeFormat?: string
  typeCode?:
    | 'TYPE_CODE_UNSPECIFIED'
    | 'FLOAT64'
    | 'TIMESTAMP'
    | 'STRING'
    | 'ARRAY'
    | 'STRUCT'
    | 'CATEGORY'
}

export const DataTypeSchema: Schema.Codec<DataTypeType, unknown> = Schema.Struct({
  listElementType: Schema.optionalKey(
    Schema.suspend(() => DataTypeSchema).annotate({
      description: 'If type_code == ARRAY, then `list_element_type` is the type of the elements.',
    }),
  ),
  nullable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, this DataType can also be `NULL`. In .CSV files `NULL` value is expressed as an empty string.',
    }),
  ),
  structType: Schema.optionalKey(
    Schema.suspend(() => StructTypeSchema).annotate({
      description:
        "If type_code == STRUCT, then `struct_type` provides type information for the struct's fields.",
    }),
  ),
  timeFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If type_code == TIMESTAMP then `time_format` provides the format in which that time field is expressed. The time_format must either be one of: * `UNIX_SECONDS` * `UNIX_MILLISECONDS` * `UNIX_MICROSECONDS` * `UNIX_NANOSECONDS` (for respectively number of seconds, milliseconds, microseconds and nanoseconds since start of the Unix epoch); or be written in `strftime` syntax. If time_format is not set, then the default format as described on the type_code is used.',
    }),
  ),
  typeCode: Schema.optionalKey(
    Schema.Literals([
      'TYPE_CODE_UNSPECIFIED',
      'FLOAT64',
      'TIMESTAMP',
      'STRING',
      'ARRAY',
      'STRUCT',
      'CATEGORY',
    ]).annotate({ description: 'Required. The TypeCode for this type.' }),
  ),
}).annotate({
  description:
    'Indicated the type of data that can be stored in a structured data entity (e.g. a table).',
})

export type DataType = Schema.Schema.Type<typeof DataTypeSchema>

type StructTypeType = { fields?: { [key: string]: Schema.Schema.Type<typeof DataTypeSchema> } }

export const StructTypeSchema: Schema.Codec<StructTypeType, unknown> = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => DataTypeSchema),
    ).annotate({
      description:
        'Unordered map of struct field names to their data types. Fields cannot be added or removed via Update. Their names and data types are still mutable.',
    }),
  ),
}).annotate({ description: '`StructType` defines the DataType-s of a STRUCT type.' })

export type StructType = Schema.Schema.Type<typeof StructTypeSchema>

export const CorrelationStatsSchema = Schema.Struct({
  cramersV: Schema.optionalKey(
    Schema.Number.annotate({ description: "The correlation value using the Cramer's V measure." }),
  ),
}).annotate({
  description:
    'A correlation statistics between two series of DataType values. The series may have differing DataType-s, but within a single series the DataType must be the same.',
})

export type CorrelationStats = Schema.Schema.Type<typeof CorrelationStatsSchema>

export const CorrelatedColumnSchema = Schema.Struct({
  columnSpecId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The column_spec_id of the correlated column, which belongs to the same table as the in-context column.',
    }),
  ),
  correlationStats: Schema.optionalKey(
    CorrelationStatsSchema.annotate({
      description: 'Correlation between this and the in-context column.',
    }),
  ),
}).annotate({
  description:
    "Identifies the table's column, and its correlation with the column this ColumnSpec describes.",
})

export type CorrelatedColumn = Schema.Schema.Type<typeof CorrelatedColumnSchema>

export const ColumnSpecSchema = Schema.Struct({
  dataStats: Schema.optionalKey(
    DataStatsSchema.annotate({
      description:
        "Output only. Stats of the series of values in the column. This field may be stale, see the ancestor's Dataset.tables_dataset_metadata.stats_update_time field for the timestamp at which these stats were last updated.",
    }),
  ),
  dataType: Schema.optionalKey(
    DataTypeSchema.annotate({ description: 'The data type of elements stored in the column.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the column to show in the interface. The name can be up to 100 characters long and can consist only of ASCII Latin letters A-Z and a-z, ASCII digits 0-9, underscores(_), and forward slashes(/), and must start with a letter or a digit.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the column specs. Form: `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/tableSpecs/{table_spec_id}/columnSpecs/{column_spec_id}`',
    }),
  ),
  topCorrelatedColumns: Schema.optionalKey(
    Schema.Array(CorrelatedColumnSchema).annotate({ description: 'Deprecated.' }),
  ),
}).annotate({
  description:
    'A representation of a column in a relational table. When listing them, column specs are returned in the same order in which they were given on import . Used by: * Tables',
})

export type ColumnSpec = Schema.Schema.Type<typeof ColumnSpecSchema>

export const CreateModelOperationMetadataSchema = Schema.Struct({}).annotate({
  description: 'Details of CreateModel operation.',
})

export type CreateModelOperationMetadata = Schema.Schema.Type<
  typeof CreateModelOperationMetadataSchema
>

export const ImageClassificationDatasetMetadataSchema = Schema.Struct({
  classificationType: Schema.optionalKey(
    Schema.Literals(['CLASSIFICATION_TYPE_UNSPECIFIED', 'MULTICLASS', 'MULTILABEL']).annotate({
      description: 'Required. Type of the classification problem.',
    }),
  ),
}).annotate({ description: 'Dataset metadata that is specific to image classification.' })

export type ImageClassificationDatasetMetadata = Schema.Schema.Type<
  typeof ImageClassificationDatasetMetadataSchema
>

export const ImageObjectDetectionDatasetMetadataSchema = Schema.Struct({}).annotate({
  description: 'Dataset metadata specific to image object detection.',
})

export type ImageObjectDetectionDatasetMetadata = Schema.Schema.Type<
  typeof ImageObjectDetectionDatasetMetadataSchema
>

export const TablesDatasetMetadataSchema = Schema.Struct({
  mlUseColumnSpecId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'column_spec_id of the primary table column which specifies a possible ML use of the row, i.e. the column will be used to split the rows into TRAIN, VALIDATE and TEST sets. Required type: STRING. This column, if set, must either have all of `TRAIN`, `VALIDATE`, `TEST` among its values, or only have `TEST`, `UNASSIGNED` values. In the latter case the rows with `UNASSIGNED` value will be assigned by AutoML. Note that if a given ml use distribution makes it impossible to create a "good" model, that call will error describing the issue. If both this column_spec_id and primary table\'s time_column_spec_id are not set, then all rows are treated as `UNASSIGNED`. NOTE: Updates of this field will instantly affect any other users concurrently working with the dataset.',
    }),
  ),
  primaryTableSpecId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The table_spec_id of the primary table of this dataset.',
    }),
  ),
  statsUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The most recent timestamp when target_column_correlations field and all descendant ColumnSpec.data_stats and ColumnSpec.top_correlated_columns fields were last (re-)generated. Any changes that happened to the dataset afterwards are not reflected in these fields values. The regeneration happens in the background on a best effort basis.',
    }),
  ),
  targetColumnCorrelations: Schema.optionalKey(
    Schema.Record(Schema.String, CorrelationStatsSchema).annotate({
      description:
        'Output only. Correlations between TablesDatasetMetadata.target_column_spec_id, and other columns of the TablesDatasetMetadataprimary_table. Only set if the target column is set. Mapping from other column spec id to its CorrelationStats with the target column. This field may be stale, see the stats_update_time field for for the timestamp at which these stats were last updated.',
    }),
  ),
  targetColumnSpecId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "column_spec_id of the primary table's column that should be used as the training & prediction target. This column must be non-nullable and have one of following data types (otherwise model creation will error): * CATEGORY * FLOAT64 If the type is CATEGORY , only up to 100 unique values may exist in that column across all rows. NOTE: Updates of this field will instantly affect any other users concurrently working with the dataset.",
    }),
  ),
  weightColumnSpecId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "column_spec_id of the primary table's column that should be used as the weight column, i.e. the higher the value the more important the row will be during model training. Required type: FLOAT64. Allowed values: 0 to 10000, inclusive on both ends; 0 means the row is ignored for training. If not set all rows are assumed to have equal weight of 1. NOTE: Updates of this field will instantly affect any other users concurrently working with the dataset.",
    }),
  ),
}).annotate({ description: 'Metadata for a dataset used for AutoML Tables.' })

export type TablesDatasetMetadata = Schema.Schema.Type<typeof TablesDatasetMetadataSchema>

export const TextClassificationDatasetMetadataSchema = Schema.Struct({
  classificationType: Schema.optionalKey(
    Schema.Literals(['CLASSIFICATION_TYPE_UNSPECIFIED', 'MULTICLASS', 'MULTILABEL']).annotate({
      description: 'Required. Type of the classification problem.',
    }),
  ),
}).annotate({ description: 'Dataset metadata for classification.' })

export type TextClassificationDatasetMetadata = Schema.Schema.Type<
  typeof TextClassificationDatasetMetadataSchema
>

export const TextExtractionDatasetMetadataSchema = Schema.Struct({}).annotate({
  description: 'Dataset metadata that is specific to text extraction',
})

export type TextExtractionDatasetMetadata = Schema.Schema.Type<
  typeof TextExtractionDatasetMetadataSchema
>

export const TextSentimentDatasetMetadataSchema = Schema.Struct({
  sentimentMax: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. A sentiment is expressed as an integer ordinal, where higher value means a more positive sentiment. The range of sentiments that will be used is between 0 and sentiment_max (inclusive on both ends), and all the values in the range must be represented in the dataset before a model can be created. sentiment_max value must be between 1 and 10 (inclusive).',
    }),
  ),
}).annotate({ description: 'Dataset metadata for text sentiment.' })

export type TextSentimentDatasetMetadata = Schema.Schema.Type<
  typeof TextSentimentDatasetMetadataSchema
>

export const TranslationDatasetMetadataSchema = Schema.Struct({
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The BCP-47 language code of the source language.',
    }),
  ),
  targetLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The BCP-47 language code of the target language.',
    }),
  ),
}).annotate({ description: 'Dataset metadata that is specific to translation.' })

export type TranslationDatasetMetadata = Schema.Schema.Type<typeof TranslationDatasetMetadataSchema>

export const VideoClassificationDatasetMetadataSchema = Schema.Struct({}).annotate({
  description:
    'Dataset metadata specific to video classification. All Video Classification datasets are treated as multi label.',
})

export type VideoClassificationDatasetMetadata = Schema.Schema.Type<
  typeof VideoClassificationDatasetMetadataSchema
>

export const VideoObjectTrackingDatasetMetadataSchema = Schema.Struct({}).annotate({
  description: 'Dataset metadata specific to video object tracking.',
})

export type VideoObjectTrackingDatasetMetadata = Schema.Schema.Type<
  typeof VideoObjectTrackingDatasetMetadataSchema
>

export const DatasetSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this dataset was created.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided description of the dataset. The description can be up to 25000 characters long.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.',
    }),
  ),
  exampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of examples in the dataset.',
    }),
  ),
  imageClassificationDatasetMetadata: Schema.optionalKey(
    ImageClassificationDatasetMetadataSchema.annotate({
      description: 'Metadata for a dataset used for image classification.',
    }),
  ),
  imageObjectDetectionDatasetMetadata: Schema.optionalKey(
    ImageObjectDetectionDatasetMetadataSchema.annotate({
      description: 'Metadata for a dataset used for image object detection.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the dataset. Form: `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}`',
    }),
  ),
  tablesDatasetMetadata: Schema.optionalKey(
    TablesDatasetMetadataSchema.annotate({
      description: 'Metadata for a dataset used for Tables.',
    }),
  ),
  textClassificationDatasetMetadata: Schema.optionalKey(
    TextClassificationDatasetMetadataSchema.annotate({
      description: 'Metadata for a dataset used for text classification.',
    }),
  ),
  textExtractionDatasetMetadata: Schema.optionalKey(
    TextExtractionDatasetMetadataSchema.annotate({
      description: 'Metadata for a dataset used for text extraction.',
    }),
  ),
  textSentimentDatasetMetadata: Schema.optionalKey(
    TextSentimentDatasetMetadataSchema.annotate({
      description: 'Metadata for a dataset used for text sentiment.',
    }),
  ),
  translationDatasetMetadata: Schema.optionalKey(
    TranslationDatasetMetadataSchema.annotate({
      description: 'Metadata for a dataset used for translation.',
    }),
  ),
  videoClassificationDatasetMetadata: Schema.optionalKey(
    VideoClassificationDatasetMetadataSchema.annotate({
      description: 'Metadata for a dataset used for video classification.',
    }),
  ),
  videoObjectTrackingDatasetMetadata: Schema.optionalKey(
    VideoObjectTrackingDatasetMetadataSchema.annotate({
      description: 'Metadata for a dataset used for video object tracking.',
    }),
  ),
}).annotate({
  description:
    'A workspace for solving a single, particular machine learning (ML) problem. A workspace contains examples that may be annotated.',
})

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DeleteOperationMetadataSchema = Schema.Struct({}).annotate({
  description: 'Details of operations that perform deletes of any entities.',
})

export type DeleteOperationMetadata = Schema.Schema.Type<typeof DeleteOperationMetadataSchema>

export const DeployModelOperationMetadataSchema = Schema.Struct({}).annotate({
  description: 'Details of DeployModel operation.',
})

export type DeployModelOperationMetadata = Schema.Schema.Type<
  typeof DeployModelOperationMetadataSchema
>

export const ImageClassificationModelDeploymentMetadataSchema = Schema.Struct({
  nodeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Input only. The number of nodes to deploy the model on. A node is an abstraction of a machine resource, which can handle online prediction QPS as given in the model's node_qps. Must be between 1 and 100, inclusive on both ends.",
    }),
  ),
}).annotate({ description: 'Model deployment metadata specific to Image Classification.' })

export type ImageClassificationModelDeploymentMetadata = Schema.Schema.Type<
  typeof ImageClassificationModelDeploymentMetadataSchema
>

export const ImageObjectDetectionModelDeploymentMetadataSchema = Schema.Struct({
  nodeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Input only. The number of nodes to deploy the model on. A node is an abstraction of a machine resource, which can handle online prediction QPS as given in the model's qps_per_node. Must be between 1 and 100, inclusive on both ends.",
    }),
  ),
}).annotate({ description: 'Model deployment metadata specific to Image Object Detection.' })

export type ImageObjectDetectionModelDeploymentMetadata = Schema.Schema.Type<
  typeof ImageObjectDetectionModelDeploymentMetadataSchema
>

export const DeployModelRequestSchema = Schema.Struct({
  imageClassificationModelDeploymentMetadata: Schema.optionalKey(
    ImageClassificationModelDeploymentMetadataSchema.annotate({
      description: 'Model deployment metadata specific to Image Classification.',
    }),
  ),
  imageObjectDetectionModelDeploymentMetadata: Schema.optionalKey(
    ImageObjectDetectionModelDeploymentMetadataSchema.annotate({
      description: 'Model deployment metadata specific to Image Object Detection.',
    }),
  ),
}).annotate({ description: 'Request message for AutoMl.DeployModel.' })

export type DeployModelRequest = Schema.Schema.Type<typeof DeployModelRequestSchema>

export const DocumentDimensionsSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Height value of the document, works together with the unit.' }),
  ),
  unit: Schema.optionalKey(
    Schema.Literals([
      'DOCUMENT_DIMENSION_UNIT_UNSPECIFIED',
      'INCH',
      'CENTIMETER',
      'POINT',
    ]).annotate({ description: 'Unit of the dimension.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Width value of the document, works together with the unit.' }),
  ),
}).annotate({ description: 'Message that describes dimension of a document.' })

export type DocumentDimensions = Schema.Schema.Type<typeof DocumentDimensionsSchema>

export const DocumentInputConfigSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(
    GcsSourceSchema.annotate({
      description:
        'The Google Cloud Storage location of the document file. Only a single path should be given. Max supported size: 512MB. Supported extensions: .PDF.',
    }),
  ),
}).annotate({ description: 'Input configuration of a Document.' })

export type DocumentInputConfig = Schema.Schema.Type<typeof DocumentInputConfigSchema>

export const LayoutSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(
    BoundingPolySchema.annotate({
      description:
        'The position of the text_segment in the page. Contains exactly 4 normalized_vertices and they are connected by edges in the order provided, which will represent a rectangle parallel to the frame. The NormalizedVertex-s are relative to the page. Coordinates are based on top-left as point (0,0).',
    }),
  ),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Page number of the text_segment in the original document, starts from 1.',
    }),
  ),
  textSegment: Schema.optionalKey(
    TextSegmentSchema.annotate({
      description: 'Text Segment that represents a segment in document_text.',
    }),
  ),
  textSegmentType: Schema.optionalKey(
    Schema.Literals([
      'TEXT_SEGMENT_TYPE_UNSPECIFIED',
      'TOKEN',
      'PARAGRAPH',
      'FORM_FIELD',
      'FORM_FIELD_NAME',
      'FORM_FIELD_CONTENTS',
      'TABLE',
      'TABLE_HEADER',
      'TABLE_ROW',
      'TABLE_CELL',
    ]).annotate({ description: 'The type of the text_segment in document.' }),
  ),
}).annotate({ description: 'Describes the layout information of a text_segment in the document.' })

export type Layout = Schema.Schema.Type<typeof LayoutSchema>

export const DocumentSchema = Schema.Struct({
  documentDimensions: Schema.optionalKey(
    DocumentDimensionsSchema.annotate({
      description: 'The dimensions of the page in the document.',
    }),
  ),
  documentText: Schema.optionalKey(
    TextSnippetSchema.annotate({ description: 'The plain text version of this document.' }),
  ),
  inputConfig: Schema.optionalKey(
    DocumentInputConfigSchema.annotate({
      description: 'An input config specifying the content of the document.',
    }),
  ),
  layout: Schema.optionalKey(
    Schema.Array(LayoutSchema).annotate({
      description: 'Describes the layout of the document. Sorted by page_number.',
    }),
  ),
  pageCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of pages in the document.',
    }),
  ),
}).annotate({ description: 'A structured text document e.g. a PDF.' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const InputConfigSchema = Schema.Struct({
  bigquerySource: Schema.optionalKey(
    BigQuerySourceSchema.annotate({ description: 'The BigQuery location for the input content.' }),
  ),
  gcsSource: Schema.optionalKey(
    GcsSourceSchema.annotate({
      description:
        'The Google Cloud Storage location for the input content. In ImportData, the gcs_source points to a csv with structure described in the comment.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional domain-specific parameters describing the semantic of the imported data, any string must be up to 25000 characters long. * For Tables: `schema_inference_version` - (integer) Required. The version of the algorithm that should be used for the initial inference of the schema (columns\' DataTypes) of the table the data is being imported into. Allowed values: "1".',
    }),
  ),
}).annotate({
  description:
    'Input configuration for ImportData Action. The format of input depends on dataset_metadata the Dataset into which the import is happening has. As input source the gcs_source is expected, unless specified otherwise. Additionally any input .CSV file by itself must be 100MB or smaller, unless specified otherwise. If an "example" file (that is, image, video etc.) with identical content (even if it had different GCS_FILE_PATH) is mentioned multiple times, then its label, bounding boxes etc. are appended. The same file should be always provided with the same ML_USE and GCS_FILE_PATH, if it is not, then these values are nondeterministically selected from the given ones. The formats are represented in EBNF with commas being literal and with non-terminal symbols defined near the end of this comment. The formats are: * For Image Classification: CSV file(s) with each line in format: ML_USE,GCS_FILE_PATH,LABEL,LABEL,... GCS_FILE_PATH leads to image of up to 30MB in size. Supported extensions: .JPEG, .GIF, .PNG, .WEBP, .BMP, .TIFF, .ICO For MULTICLASS classification type, at most one LABEL is allowed per image. If an image has not yet been labeled, then it should be mentioned just once with no LABEL. Some sample rows: TRAIN,gs://folder/image1.jpg,daisy TEST,gs://folder/image2.jpg,dandelion,tulip,rose UNASSIGNED,gs://folder/image3.jpg,daisy UNASSIGNED,gs://folder/image4.jpg * For Image Object Detection: CSV file(s) with each line in format: ML_USE,GCS_FILE_PATH,(LABEL,BOUNDING_BOX | ,,,,,,,) GCS_FILE_PATH leads to image of up to 30MB in size. Supported extensions: .JPEG, .GIF, .PNG. Each image is assumed to be exhaustively labeled. The minimum allowed BOUNDING_BOX edge length is 0.01, and no more than 500 BOUNDING_BOX-es per image are allowed (one BOUNDING_BOX is defined per line). If an image has not yet been labeled, then it should be mentioned just once with no LABEL and the ",,,,,,," in place of the BOUNDING_BOX. For images which are known to not contain any bounding boxes, they should be labelled explictly as "NEGATIVE_IMAGE", followed by ",,,,,,," in place of the BOUNDING_BOX. Sample rows: TRAIN,gs://folder/image1.png,car,0.1,0.1,,,0.3,0.3,, TRAIN,gs://folder/image1.png,bike,.7,.6,,,.8,.9,, UNASSIGNED,gs://folder/im2.png,car,0.1,0.1,0.2,0.1,0.2,0.3,0.1,0.3 TEST,gs://folder/im3.png,,,,,,,,, TRAIN,gs://folder/im4.png,NEGATIVE_IMAGE,,,,,,,,, * For Video Classification: CSV file(s) with each line in format: ML_USE,GCS_FILE_PATH where ML_USE VALIDATE value should not be used. The GCS_FILE_PATH should lead to another .csv file which describes examples that have given ML_USE, using the following row format: GCS_FILE_PATH,(LABEL,TIME_SEGMENT_START,TIME_SEGMENT_END | ,,) Here GCS_FILE_PATH leads to a video of up to 50GB in size and up to 3h duration. Supported extensions: .MOV, .MPEG4, .MP4, .AVI. TIME_SEGMENT_START and TIME_SEGMENT_END must be within the length of the video, and end has to be after the start. Any segment of a video which has one or more labels on it, is considered a hard negative for all other labels. Any segment with no labels on it is considered to be unknown. If a whole video is unknown, then it shuold be mentioned just once with ",," in place of LABEL, TIME_SEGMENT_START,TIME_SEGMENT_END. Sample top level CSV file: TRAIN,gs://folder/train_videos.csv TEST,gs://folder/test_videos.csv UNASSIGNED,gs://folder/other_videos.csv Sample rows of a CSV file for a particular ML_USE: gs://folder/video1.avi,car,120,180.000021 gs://folder/video1.avi,bike,150,180.000021 gs://folder/vid2.avi,car,0,60.5 gs://folder/vid3.avi,,, * For Video Object Tracking: CSV file(s) with each line in format: ML_USE,GCS_FILE_PATH where ML_USE VALIDATE value should not be used. The GCS_FILE_PATH should lead to another .csv file which describes examples that have given ML_USE, using one of the following row format: GCS_FILE_PATH,LABEL,[INSTANCE_ID],TIMESTAMP,BOUNDING_BOX or GCS_FILE_PATH,,,,,,,,,, Here GCS_FILE_PATH leads to a video of up to 50GB in size and up to 3h duration. Supported extensions: .MOV, .MPEG4, .MP4, .AVI. Providing INSTANCE_IDs can help to obtain a better model. When a specific labeled entity leaves the video frame, and shows up afterwards it is not required, albeit preferable, that the same INSTANCE_ID is given to it. TIMESTAMP must be within the length of the video, the BOUNDING_BOX is assumed to be drawn on the closest video\'s frame to the TIMESTAMP. Any mentioned by the TIMESTAMP frame is expected to be exhaustively labeled and no more than 500 BOUNDING_BOX-es per frame are allowed. If a whole video is unknown, then it should be mentioned just once with ",,,,,,,,,," in place of LABEL, [INSTANCE_ID],TIMESTAMP,BOUNDING_BOX. Sample top level CSV file: TRAIN,gs://folder/train_videos.csv TEST,gs://folder/test_videos.csv UNASSIGNED,gs://folder/other_videos.csv Seven sample rows of a CSV file for a particular ML_USE: gs://folder/video1.avi,car,1,12.10,0.8,0.8,0.9,0.8,0.9,0.9,0.8,0.9 gs://folder/video1.avi,car,1,12.90,0.4,0.8,0.5,0.8,0.5,0.9,0.4,0.9 gs://folder/video1.avi,car,2,12.10,.4,.2,.5,.2,.5,.3,.4,.3 gs://folder/video1.avi,car,2,12.90,.8,.2,,,.9,.3,, gs://folder/video1.avi,bike,,12.50,.45,.45,,,.55,.55,, gs://folder/video2.avi,car,1,0,.1,.9,,,.9,.1,, gs://folder/video2.avi,,,,,,,,,,, * For Text Extraction: CSV file(s) with each line in format: ML_USE,GCS_FILE_PATH GCS_FILE_PATH leads to a .JSONL (that is, JSON Lines) file which either imports text in-line or as documents. Any given .JSONL file must be 100MB or smaller. The in-line .JSONL file contains, per line, a proto that wraps a TextSnippet proto (in json representation) followed by one or more AnnotationPayload protos (called annotations), which have display_name and text_extraction detail populated. The given text is expected to be annotated exhaustively, for example, if you look for animals and text contains "dolphin" that is not labeled, then "dolphin" is assumed to not be an animal. Any given text snippet content must be 10KB or smaller, and also be UTF-8 NFC encoded (ASCII already is). The document .JSONL file contains, per line, a proto that wraps a Document proto. The Document proto must have either document_text or input_config set. In document_text case, the Document proto may also contain the spatial information of the document, including layout, document dimension and page number. In input_config case, only PDF documents are supported now, and each document may be up to 2MB large. Currently, annotations on documents cannot be specified at import. Three sample CSV rows: TRAIN,gs://folder/file1.jsonl VALIDATE,gs://folder/file2.jsonl TEST,gs://folder/file3.jsonl Sample in-line JSON Lines file for entity extraction (presented here with artificial line breaks, but the only actual line break is denoted by \\n).: { "document": { "document_text": {"content": "dog cat"} "layout": [ { "text_segment": { "start_offset": 0, "end_offset": 3, }, "page_number": 1, "bounding_poly": { "normalized_vertices": [ {"x": 0.1, "y": 0.1}, {"x": 0.1, "y": 0.3}, {"x": 0.3, "y": 0.3}, {"x": 0.3, "y": 0.1}, ], }, "text_segment_type": TOKEN, }, { "text_segment": { "start_offset": 4, "end_offset": 7, }, "page_number": 1, "bounding_poly": { "normalized_vertices": [ {"x": 0.4, "y": 0.1}, {"x": 0.4, "y": 0.3}, {"x": 0.8, "y": 0.3}, {"x": 0.8, "y": 0.1}, ], }, "text_segment_type": TOKEN, } ], "document_dimensions": { "width": 8.27, "height": 11.69, "unit": INCH, } "page_count": 1, }, "annotations": [ { "display_name": "animal", "text_extraction": {"text_segment": {"start_offset": 0, "end_offset": 3}} }, { "display_name": "animal", "text_extraction": {"text_segment": {"start_offset": 4, "end_offset": 7}} } ], }\\n { "text_snippet": { "content": "This dog is good." }, "annotations": [ { "display_name": "animal", "text_extraction": { "text_segment": {"start_offset": 5, "end_offset": 8} } } ] } Sample document JSON Lines file (presented here with artificial line breaks, but the only actual line break is denoted by \\n).: { "document": { "input_config": { "gcs_source": { "input_uris": [ "gs://folder/document1.pdf" ] } } } }\\n { "document": { "input_config": { "gcs_source": { "input_uris": [ "gs://folder/document2.pdf" ] } } } } * For Text Classification: CSV file(s) with each line in format: ML_USE,(TEXT_SNIPPET | GCS_FILE_PATH),LABEL,LABEL,... TEXT_SNIPPET and GCS_FILE_PATH are distinguished by a pattern. If the column content is a valid gcs file path, i.e. prefixed by "gs://", it will be treated as a GCS_FILE_PATH, else if the content is enclosed within double quotes (""), it is treated as a TEXT_SNIPPET. In the GCS_FILE_PATH case, the path must lead to a .txt file with UTF-8 encoding, for example, "gs://folder/content.txt", and the content in it is extracted as a text snippet. In TEXT_SNIPPET case, the column content excluding quotes is treated as to be imported text snippet. In both cases, the text snippet/file size must be within 128kB. Maximum 100 unique labels are allowed per CSV row. Sample rows: TRAIN,"They have bad food and very rude",RudeService,BadFood TRAIN,gs://folder/content.txt,SlowService TEST,"Typically always bad service there.",RudeService VALIDATE,"Stomach ache to go.",BadFood * For Text Sentiment: CSV file(s) with each line in format: ML_USE,(TEXT_SNIPPET | GCS_FILE_PATH),SENTIMENT TEXT_SNIPPET and GCS_FILE_PATH are distinguished by a pattern. If the column content is a valid gcs file path, that is, prefixed by "gs://", it is treated as a GCS_FILE_PATH, otherwise it is treated as a TEXT_SNIPPET. In the GCS_FILE_PATH case, the path must lead to a .txt file with UTF-8 encoding, for example, "gs://folder/content.txt", and the content in it is extracted as a text snippet. In TEXT_SNIPPET case, the column content itself is treated as to be imported text snippet. In both cases, the text snippet must be up to 500 characters long. Sample rows: TRAIN,"@freewrytin this is way too good for your product",2 TRAIN,"I need this product so bad",3 TEST,"Thank you for this product.",4 VALIDATE,gs://folder/content.txt,2 * For Tables: Either gcs_source or bigquery_source can be used. All inputs is concatenated into a single primary_table For gcs_source: CSV file(s), where the first row of the first file is the header, containing unique column names. If the first row of a subsequent file is the same as the header, then it is also treated as a header. All other rows contain values for the corresponding columns. Each .CSV file by itself must be 10GB or smaller, and their total size must be 100GB or smaller. First three sample rows of a CSV file: "Id","First Name","Last Name","Dob","Addresses" "1","John","Doe","1968-01-22","[{"status":"current","address":"123_First_Avenue","city":"Seattle","state":"WA","zip":"11111","numberOfYears":"1"},{"status":"previous","address":"456_Main_Street","city":"Portland","state":"OR","zip":"22222","numberOfYears":"5"}]" "2","Jane","Doe","1980-10-16","[{"status":"current","address":"789_Any_Avenue","city":"Albany","state":"NY","zip":"33333","numberOfYears":"2"},{"status":"previous","address":"321_Main_Street","city":"Hoboken","state":"NJ","zip":"44444","numberOfYears":"3"}]} For bigquery_source: An URI of a BigQuery table. The user data size of the BigQuery table must be 100GB or smaller. An imported table must have between 2 and 1,000 columns, inclusive, and between 1000 and 100,000,000 rows, inclusive. There are at most 5 import data running in parallel. Definitions: ML_USE = "TRAIN" | "VALIDATE" | "TEST" | "UNASSIGNED" Describes how the given example (file) should be used for model training. "UNASSIGNED" can be used when user has no preference. GCS_FILE_PATH = A path to file on GCS, e.g. "gs://folder/image1.png". LABEL = A display name of an object on an image, video etc., e.g. "dog". Must be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores(_), and ASCII digits 0-9. For each label an AnnotationSpec is created which display_name becomes the label; AnnotationSpecs are given back in predictions. INSTANCE_ID = A positive integer that identifies a specific instance of a labeled entity on an example. Used e.g. to track two cars on a video while being able to tell apart which one is which. BOUNDING_BOX = VERTEX,VERTEX,VERTEX,VERTEX | VERTEX,,,VERTEX,, A rectangle parallel to the frame of the example (image, video). If 4 vertices are given they are connected by edges in the order provided, if 2 are given they are recognized as diagonally opposite vertices of the rectangle. VERTEX = COORDINATE,COORDINATE First coordinate is horizontal (x), the second is vertical (y). COORDINATE = A float in 0 to 1 range, relative to total length of image or video in given dimension. For fractions the leading non-decimal 0 can be omitted (i.e. 0.3 = .3). Point 0,0 is in top left. TIME_SEGMENT_START = TIME_OFFSET Expresses a beginning, inclusive, of a time segment within an example that has a time dimension (e.g. video). TIME_SEGMENT_END = TIME_OFFSET Expresses an end, exclusive, of a time segment within an example that has a time dimension (e.g. video). TIME_OFFSET = A number of seconds as measured from the start of an example (e.g. video). Fractions are allowed, up to a microsecond precision. "inf" is allowed, and it means the end of the example. TEXT_SNIPPET = A content of a text snippet, UTF-8 encoded, enclosed within double quotes (""). SENTIMENT = An integer between 0 and Dataset.text_sentiment_dataset_metadata.sentiment_max (inclusive). Describes the ordinal of the sentiment - higher value means a more positive sentiment. All the values are completely relative, i.e. neither 0 needs to mean a negative or neutral sentiment nor sentiment_max needs to mean a positive one - it is just required that 0 is the least positive sentiment in the data, and sentiment_max is the most positive one. The SENTIMENT shouldn\'t be confused with "score" or "magnitude" from the previous Natural Language Sentiment Analysis API. All SENTIMENT values between 0 and sentiment_max must be represented in the imported data. On prediction the same 0 to sentiment_max range will be used. The difference between neighboring sentiment values needs not to be uniform, e.g. 1 and 2 may be similar whereas the difference between 2 and 3 may be huge. Errors: If any of the provided CSV files can\'t be parsed or if more than certain percent of CSV rows cannot be processed then the operation fails and nothing is imported. Regardless of overall success or failure the per-row failures, up to a certain count cap, is listed in Operation.metadata.partial_failures. ',
})

export type InputConfig = Schema.Schema.Type<typeof InputConfigSchema>

export const ImageSchema = Schema.Struct({
  imageBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Image content represented as a stream of bytes. Note: As with all `bytes` fields, protobuffers use a pure binary representation, whereas JSON representations use base64.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    InputConfigSchema.annotate({
      description: 'An input config specifying the content of the image.',
    }),
  ),
  thumbnailUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. HTTP URI to the thumbnail image.' }),
  ),
}).annotate({
  description: 'A representation of an image. Only images up to 30MB in size are supported.',
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const RowSchema = Schema.Struct({
  columnSpecIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The resource IDs of the column specs describing the columns of the row. If set must contain, but possibly in a different order, all input feature column_spec_ids of the Model this row is being passed to. Note: The below `values` field must match order of this field, if this field is set.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'Required. The values of the row cells, given in the same order as the column_spec_ids, or, if not set, then in the same order as input feature column_specs of the Model this row is being passed to.',
    }),
  ),
}).annotate({ description: 'A representation of a row in a relational table.' })

export type Row = Schema.Schema.Type<typeof RowSchema>

export const ExamplePayloadSchema = Schema.Struct({
  document: Schema.optionalKey(DocumentSchema.annotate({ description: 'Example document.' })),
  image: Schema.optionalKey(ImageSchema.annotate({ description: 'Example image.' })),
  row: Schema.optionalKey(RowSchema.annotate({ description: 'Example relational table row.' })),
  textSnippet: Schema.optionalKey(TextSnippetSchema.annotate({ description: 'Example text.' })),
}).annotate({ description: 'Example data used for training or prediction.' })

export type ExamplePayload = Schema.Schema.Type<typeof ExamplePayloadSchema>

export const ExportDataOutputInfoSchema = Schema.Struct({
  bigqueryOutputDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path of the BigQuery dataset created, in bq://projectId.bqDatasetId format, into which the exported data is written.',
    }),
  ),
  gcsOutputDirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full path of the Google Cloud Storage directory created, into which the exported data is written.',
    }),
  ),
}).annotate({
  description: "Further describes this export data's output. Supplements OutputConfig.",
})

export type ExportDataOutputInfo = Schema.Schema.Type<typeof ExportDataOutputInfoSchema>

export const ExportDataOperationMetadataSchema = Schema.Struct({
  outputInfo: Schema.optionalKey(
    ExportDataOutputInfoSchema.annotate({
      description: "Output only. Information further describing this export data's output.",
    }),
  ),
}).annotate({ description: 'Details of ExportData operation.' })

export type ExportDataOperationMetadata = Schema.Schema.Type<
  typeof ExportDataOperationMetadataSchema
>

export const OutputConfigSchema = Schema.Struct({
  bigqueryDestination: Schema.optionalKey(
    BigQueryDestinationSchema.annotate({
      description: 'The BigQuery location where the output is to be written to.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GcsDestinationSchema.annotate({
      description:
        'The Google Cloud Storage location where the output is to be written to. For Image Object Detection, Text Extraction, Video Classification and Tables, in the given directory a new directory will be created with name: export_data-- where timestamp is in YYYY-MM-DDThh:mm:ss.sssZ ISO-8601 format. All export output will be written into that directory.',
    }),
  ),
}).annotate({
  description:
    '* For Translation: CSV file `translation.csv`, with each line in format: ML_USE,GCS_FILE_PATH GCS_FILE_PATH leads to a .TSV file which describes examples that have given ML_USE, using the following row format per line: TEXT_SNIPPET (in source language) \\t TEXT_SNIPPET (in target language) * For Tables: Output depends on whether the dataset was imported from GCS or BigQuery. GCS case: gcs_destination must be set. Exported are CSV file(s) `tables_1.csv`, `tables_2.csv`,...,`tables_N.csv` with each having as header line the table\'s column names, and all other lines contain values for the header columns. BigQuery case: bigquery_destination pointing to a BigQuery project must be set. In the given project a new dataset will be created with name `export_data__` where will be made BigQuery-dataset-name compatible (e.g. most special characters will become underscores), and timestamp will be in YYYY_MM_DDThh_mm_ss_sssZ "based on ISO-8601" format. In that dataset a new table called `primary_table` will be created, and filled with precisely the same data as this obtained on import.',
})

export type OutputConfig = Schema.Schema.Type<typeof OutputConfigSchema>

export const ExportDataRequestSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    OutputConfigSchema.annotate({ description: 'Required. The desired output location.' }),
  ),
}).annotate({ description: 'Request message for AutoMl.ExportData.' })

export type ExportDataRequest = Schema.Schema.Type<typeof ExportDataRequestSchema>

export const ExportEvaluatedExamplesOutputInfoSchema = Schema.Struct({
  bigqueryOutputDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path of the BigQuery dataset created, in bq://projectId.bqDatasetId format, into which the output of export evaluated examples is written.',
    }),
  ),
}).annotate({
  description:
    'Further describes the output of the evaluated examples export. Supplements ExportEvaluatedExamplesOutputConfig.',
})

export type ExportEvaluatedExamplesOutputInfo = Schema.Schema.Type<
  typeof ExportEvaluatedExamplesOutputInfoSchema
>

export const ExportEvaluatedExamplesOperationMetadataSchema = Schema.Struct({
  outputInfo: Schema.optionalKey(
    ExportEvaluatedExamplesOutputInfoSchema.annotate({
      description:
        'Output only. Information further describing the output of this evaluated examples export.',
    }),
  ),
}).annotate({ description: 'Details of EvaluatedExamples operation.' })

export type ExportEvaluatedExamplesOperationMetadata = Schema.Schema.Type<
  typeof ExportEvaluatedExamplesOperationMetadataSchema
>

export const ExportEvaluatedExamplesOutputConfigSchema = Schema.Struct({
  bigqueryDestination: Schema.optionalKey(
    BigQueryDestinationSchema.annotate({
      description: 'The BigQuery location where the output is to be written to.',
    }),
  ),
}).annotate({
  description:
    'Output configuration for ExportEvaluatedExamples Action. Note that this call is available only for 30 days since the moment the model was evaluated. The output depends on the domain, as follows (note that only examples from the TEST set are exported): * For Tables: bigquery_destination pointing to a BigQuery project must be set. In the given project a new dataset will be created with name `export_evaluated_examples__` where will be made BigQuery-dataset-name compatible (e.g. most special characters will become underscores), and timestamp will be in YYYY_MM_DDThh_mm_ss_sssZ "based on ISO-8601" format. In the dataset an `evaluated_examples` table will be created. It will have all the same columns as the primary_table of the dataset from which the model was created, as they were at the moment of model\'s evaluation (this includes the target column with its ground truth), followed by a column called "predicted_". That last column will contain the model\'s prediction result for each respective row, given as ARRAY of AnnotationPayloads, represented as STRUCT-s, containing TablesAnnotation.',
})

export type ExportEvaluatedExamplesOutputConfig = Schema.Schema.Type<
  typeof ExportEvaluatedExamplesOutputConfigSchema
>

export const ExportEvaluatedExamplesRequestSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    ExportEvaluatedExamplesOutputConfigSchema.annotate({
      description: 'Required. The desired output location and configuration.',
    }),
  ),
}).annotate({ description: 'Request message for AutoMl.ExportEvaluatedExamples.' })

export type ExportEvaluatedExamplesRequest = Schema.Schema.Type<
  typeof ExportEvaluatedExamplesRequestSchema
>

export const ExportModelOutputInfoSchema = Schema.Struct({
  gcsOutputDirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full path of the Google Cloud Storage directory created, into which the model will be exported.',
    }),
  ),
}).annotate({
  description: 'Further describes the output of model export. Supplements ModelExportOutputConfig.',
})

export type ExportModelOutputInfo = Schema.Schema.Type<typeof ExportModelOutputInfoSchema>

export const ExportModelOperationMetadataSchema = Schema.Struct({
  outputInfo: Schema.optionalKey(
    ExportModelOutputInfoSchema.annotate({
      description: 'Output only. Information further describing the output of this model export.',
    }),
  ),
}).annotate({ description: 'Details of ExportModel operation.' })

export type ExportModelOperationMetadata = Schema.Schema.Type<
  typeof ExportModelOperationMetadataSchema
>

export const GcrDestinationSchema = Schema.Struct({
  outputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Google Contained Registry URI of the new image, up to 2000 characters long. See https: //cloud.google.com/container-registry/do // cs/pushing-and-pulling#pushing_an_image_to_a_registry Accepted forms: * [HOSTNAME]/[PROJECT-ID]/[IMAGE] * [HOSTNAME]/[PROJECT-ID]/[IMAGE]:[TAG] The requesting user must have permission to push images the project.',
    }),
  ),
}).annotate({ description: 'The GCR location where the image must be pushed to.' })

export type GcrDestination = Schema.Schema.Type<typeof GcrDestinationSchema>

export const ModelExportOutputConfigSchema = Schema.Struct({
  gcrDestination: Schema.optionalKey(
    GcrDestinationSchema.annotate({
      description:
        'The GCR location where model image is to be pushed to. This location may only be set for the following model formats: "docker". The model image will be created under the given URI.',
    }),
  ),
  gcsDestination: Schema.optionalKey(
    GcsDestinationSchema.annotate({
      description:
        'The Google Cloud Storage location where the model is to be written to. This location may only be set for the following model formats: "tflite", "edgetpu_tflite", "tf_saved_model", "tf_js", "core_ml". Under the directory given as the destination a new one with name "model-export--", where timestamp is in YYYY-MM-DDThh:mm:ss.sssZ ISO-8601 format, will be created. Inside the model and any of its supporting files will be written.',
    }),
  ),
  modelFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The format in which the model must be exported. The available, and default, formats depend on the problem and model type (if given problem and type combination doesn\'t have a format listed, it means its models are not exportable): * For Image Classification mobile-low-latency-1, mobile-versatile-1, mobile-high-accuracy-1: "tflite" (default), "edgetpu_tflite", "tf_saved_model", "tf_js", "docker". * For Image Classification mobile-core-ml-low-latency-1, mobile-core-ml-versatile-1, mobile-core-ml-high-accuracy-1: "core_ml" (default). * For Image Object Detection mobile-low-latency-1, mobile-versatile-1, mobile-high-accuracy-1: "tflite", "tf_saved_model", "tf_js". * For Video Classification cloud, "tf_saved_model". * For Video Object Tracking cloud, "tf_saved_model". * For Video Object Tracking mobile-versatile-1: "tflite", "edgetpu_tflite", "tf_saved_model", "docker". * For Video Object Tracking mobile-coral-versatile-1: "tflite", "edgetpu_tflite", "docker". * For Video Object Tracking mobile-coral-low-latency-1: "tflite", "edgetpu_tflite", "docker". * For Video Object Tracking mobile-jetson-versatile-1: "tf_saved_model", "docker". * For Tables: "docker". Formats description: * tflite - Used for Android mobile devices. * edgetpu_tflite - Used for [Edge TPU](https://cloud.google.com/edge-tpu/) devices. * tf_saved_model - A tensorflow model in SavedModel format. * tf_js - A [TensorFlow.js](https://www.tensorflow.org/js) model that can be used in the browser and in Node.js using JavaScript. * docker - Used for Docker containers. Use the params field to customize the container. The container is verified to work correctly on ubuntu 16.04 operating system. See more at [containers quickstart](https: //cloud.google.com/vision/automl/docs/containers-gcs-quickstart) * core_ml - Used for iOS mobile devices.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional model-type and format specific parameters describing the requirements for the to be exported model files, any string must be up to 25000 characters long. * For `docker` format: `cpu_architecture` - (string) "x86_64" (default). `gpu_architecture` - (string) "none" (default), "nvidia".',
    }),
  ),
}).annotate({ description: 'Output configuration for ModelExport Action.' })

export type ModelExportOutputConfig = Schema.Schema.Type<typeof ModelExportOutputConfigSchema>

export const ExportModelRequestSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    ModelExportOutputConfigSchema.annotate({
      description: 'Required. The desired output location and configuration.',
    }),
  ),
}).annotate({
  description:
    'Request message for AutoMl.ExportModel. Models need to be enabled for exporting, otherwise an error code will be returned.',
})

export type ExportModelRequest = Schema.Schema.Type<typeof ExportModelRequestSchema>

export const ImageClassificationModelMetadataSchema = Schema.Struct({
  baseModelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ID of the `base` model. If it is specified, the new model will be created based on the `base` model. Otherwise, the new model will be created from scratch. The `base` model must be in the same `project` and `location` as the new model to create, and have the same `model_type`.',
    }),
  ),
  modelType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Type of the model. The available values are: * `cloud` - Model to be used via prediction calls to AutoML API. This is the default value. * `mobile-low-latency-1` - A model that, in addition to providing prediction via AutoML API, can also be exported (see AutoMl.ExportModel) and used on a mobile or edge device with TensorFlow afterwards. Expected to have low latency, but may have lower prediction quality than other models. * `mobile-versatile-1` - A model that, in addition to providing prediction via AutoML API, can also be exported (see AutoMl.ExportModel) and used on a mobile or edge device with TensorFlow afterwards. * `mobile-high-accuracy-1` - A model that, in addition to providing prediction via AutoML API, can also be exported (see AutoMl.ExportModel) and used on a mobile or edge device with TensorFlow afterwards. Expected to have a higher latency, but should also have a higher prediction quality than other models. * `mobile-core-ml-low-latency-1` - A model that, in addition to providing prediction via AutoML API, can also be exported (see AutoMl.ExportModel) and used on a mobile device with Core ML afterwards. Expected to have low latency, but may have lower prediction quality than other models. * `mobile-core-ml-versatile-1` - A model that, in addition to providing prediction via AutoML API, can also be exported (see AutoMl.ExportModel) and used on a mobile device with Core ML afterwards. * `mobile-core-ml-high-accuracy-1` - A model that, in addition to providing prediction via AutoML API, can also be exported (see AutoMl.ExportModel) and used on a mobile device with Core ML afterwards. Expected to have a higher latency, but should also have a higher prediction quality than other models.',
    }),
  ),
  nodeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of nodes this model is deployed on. A node is an abstraction of a machine resource, which can handle online prediction QPS as given in the node_qps field.',
    }),
  ),
  nodeQps: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Output only. An approximate number of online prediction QPS that can be supported by this model per each node on which it is deployed.',
    }),
  ),
  stopReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The reason that this create model operation stopped, e.g. `BUDGET_REACHED`, `MODEL_CONVERGED`.',
    }),
  ),
  trainBudget: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The train budget of creating this model, expressed in hours. The actual `train_cost` will be equal or less than this value.',
    }),
  ),
  trainCost: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The actual train cost of creating this model, expressed in hours. If this model is created from a `base` model, the train cost used to create the `base` model are not included.',
    }),
  ),
}).annotate({ description: 'Model metadata for image classification.' })

export type ImageClassificationModelMetadata = Schema.Schema.Type<
  typeof ImageClassificationModelMetadataSchema
>

export const ImageObjectDetectionEvaluationMetricsSchema = Schema.Struct({
  boundingBoxMeanAveragePrecision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The single metric for bounding boxes evaluation: the mean_average_precision averaged over all bounding_box_metrics_entries.',
    }),
  ),
  boundingBoxMetricsEntries: Schema.optionalKey(
    Schema.Array(BoundingBoxMetricsEntrySchema).annotate({
      description:
        'Output only. The bounding boxes match metrics for each Intersection-over-union threshold 0.05,0.10,...,0.95,0.96,0.97,0.98,0.99 and each label confidence threshold 0.05,0.10,...,0.95,0.96,0.97,0.98,0.99 pair.',
    }),
  ),
  evaluatedBoundingBoxCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The total number of bounding boxes (i.e. summed over all images) the ground truth used to create this evaluation had.',
    }),
  ),
}).annotate({
  description:
    'Model evaluation metrics for image object detection problems. Evaluates prediction quality of labeled bounding boxes.',
})

export type ImageObjectDetectionEvaluationMetrics = Schema.Schema.Type<
  typeof ImageObjectDetectionEvaluationMetricsSchema
>

export const ImageObjectDetectionModelMetadataSchema = Schema.Struct({
  modelType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Type of the model. The available values are: * `cloud-high-accuracy-1` - (default) A model to be used via prediction calls to AutoML API. Expected to have a higher latency, but should also have a higher prediction quality than other models. * `cloud-low-latency-1` - A model to be used via prediction calls to AutoML API. Expected to have low latency, but may have lower prediction quality than other models. * `mobile-low-latency-1` - A model that, in addition to providing prediction via AutoML API, can also be exported (see AutoMl.ExportModel) and used on a mobile or edge device with TensorFlow afterwards. Expected to have low latency, but may have lower prediction quality than other models. * `mobile-versatile-1` - A model that, in addition to providing prediction via AutoML API, can also be exported (see AutoMl.ExportModel) and used on a mobile or edge device with TensorFlow afterwards. * `mobile-high-accuracy-1` - A model that, in addition to providing prediction via AutoML API, can also be exported (see AutoMl.ExportModel) and used on a mobile or edge device with TensorFlow afterwards. Expected to have a higher latency, but should also have a higher prediction quality than other models.',
    }),
  ),
  nodeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of nodes this model is deployed on. A node is an abstraction of a machine resource, which can handle online prediction QPS as given in the qps_per_node field.',
    }),
  ),
  nodeQps: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Output only. An approximate number of online prediction QPS that can be supported by this model per each node on which it is deployed.',
    }),
  ),
  stopReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The reason that this create model operation stopped, e.g. `BUDGET_REACHED`, `MODEL_CONVERGED`.',
    }),
  ),
  trainBudgetMilliNodeHours: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The train budget of creating this model, expressed in milli node hours i.e. 1,000 value in this field means 1 node hour. The actual `train_cost` will be equal or less than this value. If further model training ceases to provide any improvements, it will stop without using full budget and the stop_reason will be `MODEL_CONVERGED`. Note, node_hour = actual_hour * number_of_nodes_invovled. For model type `cloud-high-accuracy-1`(default) and `cloud-low-latency-1`, the train budget must be between 20,000 and 900,000 milli node hours, inclusive. The default value is 216, 000 which represents one day in wall time. For model type `mobile-low-latency-1`, `mobile-versatile-1`, `mobile-high-accuracy-1`, `mobile-core-ml-low-latency-1`, `mobile-core-ml-versatile-1`, `mobile-core-ml-high-accuracy-1`, the train budget must be between 1,000 and 100,000 milli node hours, inclusive. The default value is 24, 000 which represents one day in wall time.',
    }),
  ),
  trainCostMilliNodeHours: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The actual train cost of creating this model, expressed in milli node hours, i.e. 1,000 value in this field means 1 node hour. Guaranteed to not exceed the train budget.',
    }),
  ),
}).annotate({ description: 'Model metadata specific to image object detection.' })

export type ImageObjectDetectionModelMetadata = Schema.Schema.Type<
  typeof ImageObjectDetectionModelMetadataSchema
>

export const ImportDataOperationMetadataSchema = Schema.Struct({}).annotate({
  description: 'Details of ImportData operation.',
})

export type ImportDataOperationMetadata = Schema.Schema.Type<
  typeof ImportDataOperationMetadataSchema
>

export const ImportDataRequestSchema = Schema.Struct({
  inputConfig: Schema.optionalKey(
    InputConfigSchema.annotate({
      description:
        'Required. The desired input location and its domain specific semantics, if any.',
    }),
  ),
}).annotate({ description: 'Request message for AutoMl.ImportData.' })

export type ImportDataRequest = Schema.Schema.Type<typeof ImportDataRequestSchema>

export const ListColumnSpecsResponseSchema = Schema.Struct({
  columnSpecs: Schema.optionalKey(
    Schema.Array(ColumnSpecSchema).annotate({ description: 'The column specs read.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass to ListColumnSpecsRequest.page_token to obtain that page.',
    }),
  ),
}).annotate({ description: 'Response message for AutoMl.ListColumnSpecs.' })

export type ListColumnSpecsResponse = Schema.Schema.Type<typeof ListColumnSpecsResponseSchema>

export const ListDatasetsResponseSchema = Schema.Struct({
  datasets: Schema.optionalKey(
    Schema.Array(DatasetSchema).annotate({ description: 'The datasets read.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass to ListDatasetsRequest.page_token to obtain that page.',
    }),
  ),
}).annotate({ description: 'Response message for AutoMl.ListDatasets.' })

export type ListDatasetsResponse = Schema.Schema.Type<typeof ListDatasetsResponseSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const RegressionEvaluationMetricsSchema = Schema.Struct({
  meanAbsoluteError: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. Mean Absolute Error (MAE).' }),
  ),
  meanAbsolutePercentageError: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. Mean absolute percentage error. Only set if all ground truth values are are positive.',
    }),
  ),
  rSquared: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. R squared.' }),
  ),
  rootMeanSquaredError: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. Root Mean Squared Error (RMSE).' }),
  ),
  rootMeanSquaredLogError: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. Root mean squared log error.' }),
  ),
}).annotate({ description: 'Metrics for regression problems.' })

export type RegressionEvaluationMetrics = Schema.Schema.Type<
  typeof RegressionEvaluationMetricsSchema
>

export const TextExtractionEvaluationMetricsConfidenceMetricsEntrySchema = Schema.Struct({
  confidenceThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The confidence threshold value used to compute the metrics. Only annotations with score of at least this threshold are considered to be ones the model would return.',
    }),
  ),
  f1Score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. The harmonic mean of recall and precision.' }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. Precision under the given confidence threshold.' }),
  ),
  recall: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. Recall under the given confidence threshold.' }),
  ),
}).annotate({ description: 'Metrics for a single confidence threshold.' })

export type TextExtractionEvaluationMetricsConfidenceMetricsEntry = Schema.Schema.Type<
  typeof TextExtractionEvaluationMetricsConfidenceMetricsEntrySchema
>

export const TextExtractionEvaluationMetricsSchema = Schema.Struct({
  auPrc: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. The Area under precision recall curve metric.' }),
  ),
  confidenceMetricsEntries: Schema.optionalKey(
    Schema.Array(TextExtractionEvaluationMetricsConfidenceMetricsEntrySchema).annotate({
      description:
        'Output only. Metrics that have confidence thresholds. Precision-recall curve can be derived from it.',
    }),
  ),
}).annotate({ description: 'Model evaluation metrics for text extraction problems.' })

export type TextExtractionEvaluationMetrics = Schema.Schema.Type<
  typeof TextExtractionEvaluationMetricsSchema
>

export const TextSentimentEvaluationMetricsSchema = Schema.Struct({
  annotationSpecId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. The annotation spec ids used for this evaluation. Deprecated .',
    }),
  ),
  confusionMatrix: Schema.optionalKey(
    ConfusionMatrixSchema.annotate({
      description:
        'Output only. Confusion matrix of the evaluation. Only set for the overall model evaluation, not for evaluation of a single annotation spec.',
    }),
  ),
  f1Score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. The harmonic mean of recall and precision.' }),
  ),
  linearKappa: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. Linear weighted kappa. Only set for the overall model evaluation, not for evaluation of a single annotation spec.',
    }),
  ),
  meanAbsoluteError: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. Mean absolute error. Only set for the overall model evaluation, not for evaluation of a single annotation spec.',
    }),
  ),
  meanSquaredError: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. Mean squared error. Only set for the overall model evaluation, not for evaluation of a single annotation spec.',
    }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. Precision.' }),
  ),
  quadraticKappa: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. Quadratic weighted kappa. Only set for the overall model evaluation, not for evaluation of a single annotation spec.',
    }),
  ),
  recall: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Output only. Recall.' }),
  ),
}).annotate({ description: 'Model evaluation metrics for text sentiment problems.' })

export type TextSentimentEvaluationMetrics = Schema.Schema.Type<
  typeof TextSentimentEvaluationMetricsSchema
>

export const TranslationEvaluationMetricsSchema = Schema.Struct({
  baseBleuScore: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Output only. BLEU score for base model.' }),
  ),
  bleuScore: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Output only. BLEU score.' }),
  ),
}).annotate({ description: 'Evaluation metrics for the dataset.' })

export type TranslationEvaluationMetrics = Schema.Schema.Type<
  typeof TranslationEvaluationMetricsSchema
>

export const VideoObjectTrackingEvaluationMetricsSchema = Schema.Struct({
  boundingBoxMeanAveragePrecision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The single metric for bounding boxes evaluation: the mean_average_precision averaged over all bounding_box_metrics_entries.',
    }),
  ),
  boundingBoxMetricsEntries: Schema.optionalKey(
    Schema.Array(BoundingBoxMetricsEntrySchema).annotate({
      description:
        'Output only. The bounding boxes match metrics for each Intersection-over-union threshold 0.05,0.10,...,0.95,0.96,0.97,0.98,0.99 and each label confidence threshold 0.05,0.10,...,0.95,0.96,0.97,0.98,0.99 pair.',
    }),
  ),
  evaluatedBoundingBoxCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The total number of bounding boxes (i.e. summed over all frames) the ground truth used to create this evaluation had.',
    }),
  ),
  evaluatedFrameCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of video frames used to create this evaluation.',
    }),
  ),
}).annotate({
  description:
    'Model evaluation metrics for video object tracking problems. Evaluates prediction quality of both labeled bounding boxes and labeled tracks (i.e. series of bounding boxes sharing same label and instance ID).',
})

export type VideoObjectTrackingEvaluationMetrics = Schema.Schema.Type<
  typeof VideoObjectTrackingEvaluationMetricsSchema
>

export const ModelEvaluationSchema = Schema.Struct({
  annotationSpecId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The ID of the annotation spec that the model evaluation applies to. The The ID is empty for the overall model evaluation. For Tables annotation specs in the dataset do not exist and this ID is always not set, but for CLASSIFICATION prediction_type-s the display_name field is used.',
    }),
  ),
  classificationEvaluationMetrics: Schema.optionalKey(
    ClassificationEvaluationMetricsSchema.annotate({
      description:
        'Model evaluation metrics for image, text, video and tables classification. Tables problem is considered a classification when the target column is CATEGORY DataType.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this model evaluation was created.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The value of display_name at the moment when the model was trained. Because this field returns a value at model training time, for different models trained from the same dataset, the values may differ, since display names could had been changed between the two model's trainings. For Tables CLASSIFICATION prediction_type-s distinct values of the target column at the moment of the model evaluation are populated here. The display_name is empty for the overall model evaluation.",
    }),
  ),
  evaluatedExampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The number of examples used for model evaluation, i.e. for which ground truth from time of model creation is compared against the predicted annotations created by the model. For overall ModelEvaluation (i.e. with annotation_spec_id not set) this is the total number of all examples used for evaluation. Otherwise, this is the count of examples that according to the ground truth were annotated by the annotation_spec_id.',
    }),
  ),
  imageObjectDetectionEvaluationMetrics: Schema.optionalKey(
    ImageObjectDetectionEvaluationMetricsSchema.annotate({
      description: 'Model evaluation metrics for image object detection.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the model evaluation. Format: `projects/{project_id}/locations/{location_id}/models/{model_id}/modelEvaluations/{model_evaluation_id}`',
    }),
  ),
  regressionEvaluationMetrics: Schema.optionalKey(
    RegressionEvaluationMetricsSchema.annotate({
      description:
        'Model evaluation metrics for Tables regression. Tables problem is considered a regression when the target column has FLOAT64 DataType.',
    }),
  ),
  textExtractionEvaluationMetrics: Schema.optionalKey(
    TextExtractionEvaluationMetricsSchema.annotate({
      description: 'Evaluation metrics for text extraction models.',
    }),
  ),
  textSentimentEvaluationMetrics: Schema.optionalKey(
    TextSentimentEvaluationMetricsSchema.annotate({
      description: 'Evaluation metrics for text sentiment models.',
    }),
  ),
  translationEvaluationMetrics: Schema.optionalKey(
    TranslationEvaluationMetricsSchema.annotate({
      description: 'Model evaluation metrics for translation.',
    }),
  ),
  videoObjectTrackingEvaluationMetrics: Schema.optionalKey(
    VideoObjectTrackingEvaluationMetricsSchema.annotate({
      description: 'Model evaluation metrics for video object tracking.',
    }),
  ),
}).annotate({ description: 'Evaluation results of a model.' })

export type ModelEvaluation = Schema.Schema.Type<typeof ModelEvaluationSchema>

export const ListModelEvaluationsResponseSchema = Schema.Struct({
  modelEvaluation: Schema.optionalKey(
    Schema.Array(ModelEvaluationSchema).annotate({
      description: 'List of model evaluations in the requested page.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass to the ListModelEvaluationsRequest.page_token field of a new AutoMl.ListModelEvaluations request to obtain that page.',
    }),
  ),
}).annotate({ description: 'Response message for AutoMl.ListModelEvaluations.' })

export type ListModelEvaluationsResponse = Schema.Schema.Type<
  typeof ListModelEvaluationsResponseSchema
>

export const TablesModelMetadataSchema = Schema.Struct({
  disableEarlyStopping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Use the entire training budget. This disables the early stopping feature. By default, the early stopping feature is enabled, which means that AutoML Tables might stop training before the entire training budget has been used.',
    }),
  ),
  inputFeatureColumnSpecs: Schema.optionalKey(
    Schema.Array(ColumnSpecSchema).annotate({
      description:
        "Column specs of the dataset's primary table's columns, on which the model is trained and which are used as the input for predictions. The target_column as well as, according to dataset's state upon model creation, weight_column, and ml_use_column must never be included here. Only 3 fields are used: * name - May be set on CreateModel, if set only the columns specified are used, otherwise all primary table's columns (except the ones listed above) are used for the training and prediction input. * display_name - Output only. * data_type - Output only.",
    }),
  ),
  optimizationObjective: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Objective function the model is optimizing towards. The training process creates a model that maximizes/minimizes the value of the objective function over the validation set. The supported optimization objectives depend on the prediction type. If the field is not set, a default objective function is used. CLASSIFICATION_BINARY: "MAXIMIZE_AU_ROC" (default) - Maximize the area under the receiver operating characteristic (ROC) curve. "MINIMIZE_LOG_LOSS" - Minimize log loss. "MAXIMIZE_AU_PRC" - Maximize the area under the precision-recall curve. "MAXIMIZE_PRECISION_AT_RECALL" - Maximize precision for a specified recall value. "MAXIMIZE_RECALL_AT_PRECISION" - Maximize recall for a specified precision value. CLASSIFICATION_MULTI_CLASS : "MINIMIZE_LOG_LOSS" (default) - Minimize log loss. REGRESSION: "MINIMIZE_RMSE" (default) - Minimize root-mean-squared error (RMSE). "MINIMIZE_MAE" - Minimize mean-absolute error (MAE). "MINIMIZE_RMSLE" - Minimize root-mean-squared log error (RMSLE).',
    }),
  ),
  optimizationObjectivePrecisionValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Required when optimization_objective is "MAXIMIZE_RECALL_AT_PRECISION". Must be between 0 and 1, inclusive.',
    }),
  ),
  optimizationObjectiveRecallValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Required when optimization_objective is "MAXIMIZE_PRECISION_AT_RECALL". Must be between 0 and 1, inclusive.',
    }),
  ),
  tablesModelColumnInfo: Schema.optionalKey(
    Schema.Array(TablesModelColumnInfoSchema).annotate({
      description:
        'Output only. Auxiliary information for each of the input_feature_column_specs with respect to this particular model.',
    }),
  ),
  targetColumnSpec: Schema.optionalKey(
    ColumnSpecSchema.annotate({
      description:
        "Column spec of the dataset's primary table's column the model is predicting. Snapshotted when model creation started. Only 3 fields are used: name - May be set on CreateModel, if it's not then the ColumnSpec corresponding to the current target_column_spec_id of the dataset the model is trained from is used. If neither is set, CreateModel will error. display_name - Output only. data_type - Output only.",
    }),
  ),
  trainBudgetMilliNodeHours: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The train budget of creating this model, expressed in milli node hours i.e. 1,000 value in this field means 1 node hour. The training cost of the model will not exceed this budget. The final cost will be attempted to be close to the budget, though may end up being (even) noticeably smaller - at the backend's discretion. This especially may happen when further model training ceases to provide any improvements. If the budget is set to a value known to be insufficient to train a model for the given dataset, the training won't be attempted and will error. The train budget must be between 1,000 and 72,000 milli node hours, inclusive.",
    }),
  ),
  trainCostMilliNodeHours: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The actual training cost of the model, expressed in milli node hours, i.e. 1,000 value in this field means 1 node hour. Guaranteed to not exceed the train budget.',
    }),
  ),
}).annotate({ description: 'Model metadata specific to AutoML Tables.' })

export type TablesModelMetadata = Schema.Schema.Type<typeof TablesModelMetadataSchema>

export const TextClassificationModelMetadataSchema = Schema.Struct({
  classificationType: Schema.optionalKey(
    Schema.Literals(['CLASSIFICATION_TYPE_UNSPECIFIED', 'MULTICLASS', 'MULTILABEL']).annotate({
      description: 'Output only. Classification type of the dataset used to train this model.',
    }),
  ),
}).annotate({ description: 'Model metadata that is specific to text classification.' })

export type TextClassificationModelMetadata = Schema.Schema.Type<
  typeof TextClassificationModelMetadataSchema
>

export const TextExtractionModelMetadataSchema = Schema.Struct({
  modelHint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the scope of model use case. * `default`: Use to train a general text extraction model. Default value. * `health_care`: Use to train a text extraction model that is tuned for healthcare applications.',
    }),
  ),
}).annotate({ description: 'Model metadata that is specific to text extraction.' })

export type TextExtractionModelMetadata = Schema.Schema.Type<
  typeof TextExtractionModelMetadataSchema
>

export const TextSentimentModelMetadataSchema = Schema.Struct({}).annotate({
  description: 'Model metadata that is specific to text sentiment.',
})

export type TextSentimentModelMetadata = Schema.Schema.Type<typeof TextSentimentModelMetadataSchema>

export const TranslationModelMetadataSchema = Schema.Struct({
  baseModel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the model to use as a baseline to train the custom model. If unset, we use the default base model provided by Google Translate. Format: `projects/{project_id}/locations/{location_id}/models/{model_id}`',
    }),
  ),
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Inferred from the dataset. The source languge (The BCP-47 language code) that is used for training.',
    }),
  ),
  targetLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The target languge (The BCP-47 language code) that is used for training.',
    }),
  ),
}).annotate({ description: 'Model metadata that is specific to translation.' })

export type TranslationModelMetadata = Schema.Schema.Type<typeof TranslationModelMetadataSchema>

export const VideoClassificationModelMetadataSchema = Schema.Struct({}).annotate({
  description: 'Model metadata specific to video classification.',
})

export type VideoClassificationModelMetadata = Schema.Schema.Type<
  typeof VideoClassificationModelMetadataSchema
>

export const VideoObjectTrackingModelMetadataSchema = Schema.Struct({}).annotate({
  description: 'Model metadata specific to video object tracking.',
})

export type VideoObjectTrackingModelMetadata = Schema.Schema.Type<
  typeof VideoObjectTrackingModelMetadataSchema
>

export const ModelSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Timestamp when the model training finished and can be used for prediction.',
    }),
  ),
  datasetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource ID of the dataset used to create the model. The dataset must come from the same ancestor project and location.',
    }),
  ),
  deploymentState: Schema.optionalKey(
    Schema.Literals(['DEPLOYMENT_STATE_UNSPECIFIED', 'DEPLOYED', 'UNDEPLOYED']).annotate({
      description:
        'Output only. Deployment state of the model. A model can only serve prediction requests after it gets deployed.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9. It must start with a letter.',
    }),
  ),
  imageClassificationModelMetadata: Schema.optionalKey(
    ImageClassificationModelMetadataSchema.annotate({
      description: 'Metadata for image classification models.',
    }),
  ),
  imageObjectDetectionModelMetadata: Schema.optionalKey(
    ImageObjectDetectionModelMetadataSchema.annotate({
      description: 'Metadata for image object detection models.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the model. Format: `projects/{project_id}/locations/{location_id}/models/{model_id}`',
    }),
  ),
  tablesModelMetadata: Schema.optionalKey(
    TablesModelMetadataSchema.annotate({ description: 'Metadata for Tables models.' }),
  ),
  textClassificationModelMetadata: Schema.optionalKey(
    TextClassificationModelMetadataSchema.annotate({
      description: 'Metadata for text classification models.',
    }),
  ),
  textExtractionModelMetadata: Schema.optionalKey(
    TextExtractionModelMetadataSchema.annotate({
      description: 'Metadata for text extraction models.',
    }),
  ),
  textSentimentModelMetadata: Schema.optionalKey(
    TextSentimentModelMetadataSchema.annotate({
      description: 'Metadata for text sentiment models.',
    }),
  ),
  trainExampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The number of examples in the training set used for the model creation.',
      readOnly: true,
    }),
  ),
  translationModelMetadata: Schema.optionalKey(
    TranslationModelMetadataSchema.annotate({ description: 'Metadata for translation models.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this model was last updated.',
    }),
  ),
  validateExampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The number of examples in the validation set used for the model creation.',
      readOnly: true,
    }),
  ),
  videoClassificationModelMetadata: Schema.optionalKey(
    VideoClassificationModelMetadataSchema.annotate({
      description: 'Metadata for video classification models.',
    }),
  ),
  videoObjectTrackingModelMetadata: Schema.optionalKey(
    VideoObjectTrackingModelMetadataSchema.annotate({
      description: 'Metadata for video object tracking models.',
    }),
  ),
}).annotate({ description: 'API proto representing a trained machine learning model.' })

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const ListModelsResponseSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.Array(ModelSchema).annotate({ description: 'List of models in the requested page.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass to ListModelsRequest.page_token to obtain that page.',
    }),
  ),
}).annotate({ description: 'Response message for AutoMl.ListModels.' })

export type ListModelsResponse = Schema.Schema.Type<typeof ListModelsResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const TableSpecSchema = Schema.Struct({
  columnCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of columns of the table. That is, the number of child ColumnSpec-s.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.',
    }),
  ),
  inputConfigs: Schema.optionalKey(
    Schema.Array(InputConfigSchema).annotate({
      description:
        'Output only. Input configs via which data currently residing in the table had been imported.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the table spec. Form: `projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/tableSpecs/{table_spec_id}`',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The number of rows (i.e. examples) in the table.',
    }),
  ),
  timeColumnSpecId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "column_spec_id of the time column. Only used if the parent dataset's ml_use_column_spec_id is not set. Used to split rows into TRAIN, VALIDATE and TEST sets such that oldest rows go to TRAIN set, newest to TEST, and those in between to VALIDATE. Required type: TIMESTAMP. If both this column and ml_use_column are not set, then ML use of all rows will be assigned by AutoML. NOTE: Updates of this field will instantly affect any other users concurrently working with the dataset.",
    }),
  ),
  validRowCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The number of valid rows (i.e. without values that don't match DataType-s of their columns).",
    }),
  ),
}).annotate({
  description:
    "A specification of a relational table. The table's schema is represented via its child column specs. It is pre-populated as part of ImportData by schema inference algorithm, the version of which is a required parameter of ImportData InputConfig. Note: While working with a table, at times the schema may be inconsistent with the data in the table (e.g. string in a FLOAT64 column). The consistency validation is done upon creation of a model. Used by: * Tables",
})

export type TableSpec = Schema.Schema.Type<typeof TableSpecSchema>

export const ListTableSpecsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass to ListTableSpecsRequest.page_token to obtain that page.',
    }),
  ),
  tableSpecs: Schema.optionalKey(
    Schema.Array(TableSpecSchema).annotate({ description: 'The table specs read.' }),
  ),
}).annotate({ description: 'Response message for AutoMl.ListTableSpecs.' })

export type ListTableSpecsResponse = Schema.Schema.Type<typeof ListTableSpecsResponseSchema>

export const UndeployModelOperationMetadataSchema = Schema.Struct({}).annotate({
  description: 'Details of UndeployModel operation.',
})

export type UndeployModelOperationMetadata = Schema.Schema.Type<
  typeof UndeployModelOperationMetadataSchema
>

export const OperationMetadataSchema = Schema.Struct({
  batchPredictDetails: Schema.optionalKey(
    BatchPredictOperationMetadataSchema.annotate({
      description: 'Details of BatchPredict operation.',
    }),
  ),
  createModelDetails: Schema.optionalKey(
    CreateModelOperationMetadataSchema.annotate({
      description: 'Details of CreateModel operation.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Time when the operation was created.' }),
  ),
  deleteDetails: Schema.optionalKey(
    DeleteOperationMetadataSchema.annotate({ description: 'Details of a Delete operation.' }),
  ),
  deployModelDetails: Schema.optionalKey(
    DeployModelOperationMetadataSchema.annotate({
      description: 'Details of a DeployModel operation.',
    }),
  ),
  exportDataDetails: Schema.optionalKey(
    ExportDataOperationMetadataSchema.annotate({ description: 'Details of ExportData operation.' }),
  ),
  exportEvaluatedExamplesDetails: Schema.optionalKey(
    ExportEvaluatedExamplesOperationMetadataSchema.annotate({
      description: 'Details of ExportEvaluatedExamples operation.',
    }),
  ),
  exportModelDetails: Schema.optionalKey(
    ExportModelOperationMetadataSchema.annotate({
      description: 'Details of ExportModel operation.',
    }),
  ),
  importDataDetails: Schema.optionalKey(
    ImportDataOperationMetadataSchema.annotate({ description: 'Details of ImportData operation.' }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. This field should never exceed 20 entries. Status details field will contain standard GCP error details.",
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Progress of operation. Range: [0, 100]. Not used currently.',
    }),
  ),
  undeployModelDetails: Schema.optionalKey(
    UndeployModelOperationMetadataSchema.annotate({
      description: 'Details of an UndeployModel operation.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the operation was updated for the last time.',
    }),
  ),
}).annotate({
  description: 'Metadata used across all long running operations returned by AutoML API.',
})

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const PolicySchema = Schema.Struct({
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const PredictRequestSchema = Schema.Struct({
  params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional domain-specific parameters, any string must be up to 25000 characters long. * For Image Classification: `score_threshold` - (float) A value from 0.0 to 1.0. When the model makes predictions for an image, it will only produce results that have at least this confidence score. The default is 0.5. * For Image Object Detection: `score_threshold` - (float) When Model detects objects on the image, it will only produce bounding boxes which have at least this confidence score. Value in 0 to 1 range, default is 0.5. `max_bounding_box_count` - (int64) No more than this number of bounding boxes will be returned in the response. Default is 100, the requested value may be limited by server. * For Tables: feature_importance - (boolean) Whether feature importance should be populated in the returned TablesAnnotation. The default is false.',
    }),
  ),
  payload: Schema.optionalKey(
    ExamplePayloadSchema.annotate({
      description:
        'Required. Payload to perform a prediction on. The payload must match the problem type that the model was trained to solve.',
    }),
  ),
}).annotate({ description: 'Request message for PredictionService.Predict.' })

export type PredictRequest = Schema.Schema.Type<typeof PredictRequestSchema>

export const PredictResponseSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional domain-specific prediction response metadata. * For Image Object Detection: `max_bounding_box_count` - (int64) At most that many bounding boxes per image could have been returned. * For Text Sentiment: `sentiment_score` - (float, deprecated) A value between -1 and 1, -1 maps to least positive sentiment, while 1 maps to the most positive one and the higher the score, the more positive the sentiment in the document is. Yet these values are relative to the training data, so e.g. if all data was positive then -1 will be also positive (though the least). The sentiment_score shouldn\'t be confused with "score" or "magnitude" from the previous Natural Language Sentiment Analysis API.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Array(AnnotationPayloadSchema).annotate({
      description:
        'Prediction result. Translation and Text Sentiment will return precisely one payload.',
    }),
  ),
  preprocessedInput: Schema.optionalKey(
    ExamplePayloadSchema.annotate({
      description:
        "The preprocessed example that AutoML actually makes prediction on. Empty if AutoML does not preprocess the input example. * For Text Extraction: If the input is a .pdf file, the OCR'ed text will be provided in document_text.",
    }),
  ),
}).annotate({ description: 'Response message for PredictionService.Predict.' })

export type PredictResponse = Schema.Schema.Type<typeof PredictResponseSchema>

export const SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = Schema.Schema.Type<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = Schema.Schema.Type<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

export const UndeployModelRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for AutoMl.UndeployModel.',
})

export type UndeployModelRequest = Schema.Schema.Type<typeof UndeployModelRequestSchema>

export const WaitOperationRequestSchema = Schema.Struct({
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
    }),
  ),
}).annotate({ description: 'The request message for Operations.WaitOperation.' })

export type WaitOperationRequest = Schema.Schema.Type<typeof WaitOperationRequestSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const getV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      fieldMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ColumnSpecSchema),
  response: Schema.toStandardSchemaV1(ColumnSpecSchema),
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1beta1NameBatchPredictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchPredictRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1beta1NameDeployHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeployModelRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExportModelRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameExportDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExportDataRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameExportEvaluatedExamplesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExportEvaluatedExamplesRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameImportDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImportDataRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NamePredictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PredictRequestSchema),
  response: Schema.toStandardSchemaV1(PredictResponseSchema),
})

export const postV1beta1NameUndeployHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UndeployModelRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1NameWaitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WaitOperationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentColumnSpecsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      fieldMask: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListColumnSpecsResponseSchema),
})

export const getV1beta1ParentDatasetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDatasetsResponseSchema),
})

export const postV1beta1ParentDatasetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatasetSchema),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getV1beta1ParentModelEvaluationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListModelEvaluationsResponseSchema),
})

export const getV1beta1ParentModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListModelsResponseSchema),
})

export const postV1beta1ParentModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ModelSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentTableSpecsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      fieldMask: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTableSpecsResponseSchema),
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'options.requestedPolicyVersion': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})
