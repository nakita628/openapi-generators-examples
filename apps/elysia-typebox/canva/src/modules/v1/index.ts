import { Elysia, t } from 'elysia'
import {
  AddSuggestedEditSchema,
  AssetSchema,
  AssetMetadataSchema,
  AssetSummarySchema,
  AssetTypeSchema,
  AssetUploadErrorSchema,
  AssetUploadErrorCodeSchema,
  AssetUploadJobSchema,
  AssetUploadMetadataSchema,
  AssetUploadStatusSchema,
  AutofillErrorSchema,
  AutofillErrorCodeSchema,
  AutofillTrialInformationSchema,
  BackgroundRemovalImageTransformationSchema,
  BooleanDataTableCellSchema,
  BrandTemplateSchema,
  BrandTemplateCreateDesignRequestSchema,
  BrandTemplateItemSchema,
  BrandTemplateSummarySchema,
  CapabilitySchema,
  ChartDataFieldSchema,
  ColumnConfigSchema,
  ColumnDataTypeSchema,
  CommentSchema,
  CommentContentSchema,
  CommentObjectSchema,
  CommentObjectInputSchema,
  CommentThreadTypeSchema,
  CreateAssetUploadJobResponseSchema,
  CreateCommentRequestSchema,
  CreateCommentResponseSchema,
  CreateDesignAutofillJobRequestSchema,
  CreateDesignAutofillJobResponseSchema,
  CreateDesignAutofillJobResultSchema,
  CreateDesignExportJobRequestSchema,
  CreateDesignExportJobResponseSchema,
  CreateDesignGenerationJobRequestV2Schema,
  CreateDesignGenerationJobResponseV2Schema,
  CreateDesignImportJobResponseSchema,
  CreateDesignMergeJobRequestSchema,
  CreateDesignMergeJobResponseSchema,
  CreateDesignRequestSchema,
  CreateDesignResizeJobRequestSchema,
  CreateDesignResizeJobResponseSchema,
  CreateDesignResponseSchema,
  CreateFolderRequestSchema,
  CreateFolderResponseSchema,
  CreateFromBrandTemplateAutofillJobRequestSchema,
  CreateFromDesignAutofillJobRequestSchema,
  CreateImageGenerationJobRequestSchema,
  CreateImageGenerationJobResponseSchema,
  CreateImageToDesignImportJobRequestSchema,
  CreateImageToDesignImportJobResponseSchema,
  CreateImageTransformationJobRequestSchema,
  CreateImageTransformationJobResponseSchema,
  CreatePrintPartnerDesignExportJobRequestSchema,
  CreatePrintPartnerDesignExportJobResponseSchema,
  CreatePrintPartnerDesignRequestSchema,
  CreatePrintPartnerDesignResponseSchema,
  CreateReplyV2RequestSchema,
  CreateReplyV2ResponseSchema,
  CreateThreadRequestSchema,
  CreateThreadResponseSchema,
  CreateUrlAssetUploadJobRequestSchema,
  CreateUrlAssetUploadJobResponseSchema,
  CreateUrlImportJobRequestSchema,
  CreateUrlImportJobResponseSchema,
  CsvExportFormatSchema,
  CsvExportFormatOptionSchema,
  CustomDesignTypeInputSchema,
  DataFieldSchema,
  DataTableSchema,
  DataTableAiDisclosureSchema,
  DataTableCellSchema,
  DataTableImageMimeTypeSchema,
  DataTableImageUploadSchema,
  DataTableMediaSchema,
  DataTableRowSchema,
  DataTableVideoMimeTypeSchema,
  DataTableVideoUploadSchema,
  DatasetChartValueSchema,
  DatasetImageValueSchema,
  DatasetSheetValueSchema,
  DatasetTextValueSchema,
  DatasetValueSchema,
  DatasetVideoValueSchema,
  DateDataTableCellSchema,
  DeletePagesDesignMergeOperationSchema,
  DeleteSuggestedEditSchema,
  DesignSchema,
  DesignAnalyticsViewerFormFactorSchema,
  DesignAnalyticsViewerTypeSchema,
  DesignAnalyticsViewerVisibilitySchema,
  DesignAutofillJobSchema,
  DesignAutofillJobResultSchema,
  DesignAutofillStatusSchema,
  DesignCommentObjectSchema,
  DesignCommentObjectInputSchema,
  DesignCreateDesignRequestSchema,
  DesignExportStatusSchema,
  DesignGenerationDesignTypeInputV2Schema,
  DesignGenerationDesignTypeNameV2Schema,
  DesignGenerationDesignTypeV2Schema,
  DesignGenerationJobErrorCodeV2Schema,
  DesignGenerationJobErrorV2Schema,
  DesignGenerationJobResultV2Schema,
  DesignGenerationJobStatusV2Schema,
  DesignGenerationJobV2Schema,
  DesignGenerationOutlineSectionV2Schema,
  DesignGenerationOutlineV2Schema,
  DesignImportErrorSchema,
  DesignImportErrorCodeSchema,
  DesignImportJobSchema,
  DesignImportJobResultSchema,
  DesignImportMetadataSchema,
  DesignImportStatusSchema,
  DesignItemSchema,
  DesignLinksSchema,
  DesignMergeErrorSchema,
  DesignMergeErrorCodeSchema,
  DesignMergeJobSchema,
  DesignMergeJobResultSchema,
  DesignMergeJobStatusSchema,
  DesignMergeOperationSchema,
  DesignMergeSourceForInsertPagesOperationSchema,
  DesignPageSchema,
  DesignResizeErrorSchema,
  DesignResizeErrorCodeSchema,
  DesignResizeJobSchema,
  DesignResizeJobResultSchema,
  DesignResizeStatusSchema,
  DesignSummarySchema,
  DesignTypeCreateDesignRequestSchema,
  DesignTypeInputSchema,
  DesignTypeOutputNameSchema,
  EdDsaJwkSchema,
  ErrorSchema,
  ErrorCodeSchema,
  ExchangeAccessTokenResponseSchema,
  ExchangeAuthCodeRequestSchema,
  ExchangeClientCredentialsRequestSchema,
  ExchangeRefreshTokenRequestSchema,
  ExportErrorSchema,
  ExportErrorCodeSchema,
  ExportFormatSchema,
  ExportFormatOptionsSchema,
  ExportJobSchema,
  ExportPageSizeSchema,
  ExportQualitySchema,
  FeatureQuotaExceededErrorSchema,
  FolderSchema,
  FolderItemSchema,
  FolderItemSummarySchema,
  FormatSuggestedEditSchema,
  GeneratedImageSchema,
  GetAppJwksResponseSchema,
  GetAssetResponseSchema,
  GetAssetUploadJobResponseSchema,
  GetBrandTemplateDatasetResponseSchema,
  GetBrandTemplateResponseSchema,
  GetDesignAnalyticsLinksResponseSchema,
  GetDesignAnalyticsPageViewsRequestSchema,
  GetDesignAnalyticsPageViewsResponseSchema,
  GetDesignAnalyticsResponseSchema,
  GetDesignAnalyticsViewersResponseSchema,
  GetDesignAnalyticsViewsOverTimeResponseSchema,
  GetDesignAutofillJobResponseSchema,
  GetDesignDatasetResponseSchema,
  GetDesignExportFormatsResponseSchema,
  GetDesignExportJobResponseSchema,
  GetDesignGenerationJobResponseV2Schema,
  GetDesignImportJobResponseSchema,
  GetDesignMergeJobResponseSchema,
  GetDesignPagesResponseSchema,
  GetDesignResizeJobResponseSchema,
  GetDesignResponseSchema,
  GetFolderResponseSchema,
  GetImageGenerationJobResponseSchema,
  GetImageToDesignImportJobResponseSchema,
  GetImageTransformationJobResponseSchema,
  GetListDesignResponseSchema,
  GetPrintPartnerDesignResponseSchema,
  GetReplyResponseSchema,
  GetSigningPublicKeysResponseSchema,
  GetThreadResponseSchema,
  GetUrlAssetUploadJobResponseSchema,
  GetUrlImportJobResponseSchema,
  GetUserCapabilitiesResponseSchema,
  GifExportFormatSchema,
  GifExportFormatOptionSchema,
  HtmlBundleExportFormatSchema,
  HtmlBundleExportFormatOptionSchema,
  HtmlStandaloneExportFormatSchema,
  HtmlStandaloneExportFormatOptionSchema,
  ImageDataFieldSchema,
  ImageGenerationAspectRatioSchema,
  ImageGenerationAssetUploadSchema,
  ImageGenerationErrorSchema,
  ImageGenerationErrorCodeSchema,
  ImageGenerationJobSchema,
  ImageGenerationJobResultSchema,
  ImageGenerationJobStatusSchema,
  ImageGenerationModelSchema,
  ImageGenerationModelExpirySchema,
  ImageItemSchema,
  ImageMetadataSchema,
  ImageSourceSchema,
  ImageToDesignImportErrorSchema,
  ImageToDesignImportErrorCodeSchema,
  ImageToDesignImportJobSchema,
  ImageToDesignImportJobResultSchema,
  ImageTransformationErrorSchema,
  ImageTransformationErrorCodeSchema,
  ImageTransformationJobSchema,
  ImageTransformationJobResultSchema,
  ImageTransformationJobStatusSchema,
  ImageTransformationTypeSchema,
  ImportErrorSchema,
  ImportErrorCodeSchema,
  ImportStatusSchema,
  ImportStatusStateSchema,
  InsertPagesDesignMergeOperationSchema,
  IntrospectTokenResponseSchema,
  JpgExportFormatSchema,
  JpgExportFormatOptionSchema,
  JsonWebKeySchema,
  JsonWebKeySetSchema,
  ListBrandTemplatesResponseSchema,
  ListFolderItemsResponseSchema,
  ListRepliesResponseSchema,
  MediaCollectionDataTableCellSchema,
  MergeSourceForInsertPagesOperationSchema,
  ModifyDesignCreateDesignMergeJobRequestSchema,
  MoveFolderItemRequestSchema,
  MovePagesDesignMergeOperationSchema,
  Mp4ExportFormatSchema,
  Mp4ExportFormatOptionSchema,
  Mp4ExportQualitySchema,
  NewDesignCreateDesignMergeJobRequestSchema,
  NoneImageGenerationAssetUploadSchema,
  NumberCellMetadataSchema,
  NumberDataTableCellSchema,
  OauthErrorSchema,
  PageDimensionsSchema,
  PageViewDurationSchema,
  PageViewFilterSchema,
  PageViewFilterByLinkSchema,
  PageViewFilterByViewerSchema,
  PageViewFilterForEditorSchema,
  ParentCommentSchema,
  PdfExportFormatSchema,
  PdfExportFormatOptionSchema,
  PngExportFormatSchema,
  PngExportFormatOptionSchema,
  PptxExportFormatSchema,
  PptxExportFormatOptionSchema,
  PresetDesignTypeInputSchema,
  PresetDesignTypeNameSchema,
  PrintPartnerDesignDimensionsSchema,
  PrintPartnerDesignDimensionsUnitsSchema,
  PrintPartnerDesignSourceSchema,
  PrintPartnerDimensionsDesignSourceSchema,
  PrintPartnerExportDimensionsSchema,
  PrintPartnerExportDimensionsUnitsSchema,
  PrintPartnerExportFormatSchema,
  PrintPartnerJpgExportFormatSchema,
  PrintPartnerPdfExportFormatSchema,
  PrintPartnerPngExportFormatSchema,
  PrintPartnerProductIdDesignSourceSchema,
  PublishBrandTemplateRequestSchema,
  PublishBrandTemplateResponseSchema,
  ReplySchema,
  ReplyCommentSchema,
  RevokeTokensResponseSchema,
  SheetDataFieldSchema,
  StringDataTableCellSchema,
  SuggestedEditSchema,
  SuggestionFormatSchema,
  SuggestionStatusSchema,
  SuggestionThreadTypeSchema,
  SvgExportFormatOptionSchema,
  TeamUserSchema,
  TeamUserSummarySchema,
  TextDataFieldSchema,
  ThreadSchema,
  ThreadTypeSchema,
  ThumbnailSchema,
  TrackableLinkSchema,
  TrialInformationSchema,
  UpdateAssetRequestSchema,
  UpdateAssetResponseSchema,
  UpdateDesignAutofillJobRequestSchema,
  UpdateDesignAutofillJobResultSchema,
  UpdateFolderRequestSchema,
  UpdateFolderResponseSchema,
  UploadImageGenerationAssetUploadSchema,
  UserSchema,
  UserInfoResponseSchema,
  UserMentionSchema,
  UserProfileSchema,
  UserProfileResponseSchema,
  UsersMeResponseSchema,
  VideoMetadataSchema,
  ViewerSchema,
  ViewsAtTimeSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AddSuggestedEdit: AddSuggestedEditSchema,
    Asset: AssetSchema,
    AssetMetadata: AssetMetadataSchema,
    AssetSummary: AssetSummarySchema,
    AssetType: AssetTypeSchema,
    AssetUploadError: AssetUploadErrorSchema,
    AssetUploadErrorCode: AssetUploadErrorCodeSchema,
    AssetUploadJob: AssetUploadJobSchema,
    AssetUploadMetadata: AssetUploadMetadataSchema,
    AssetUploadStatus: AssetUploadStatusSchema,
    AutofillError: AutofillErrorSchema,
    AutofillErrorCode: AutofillErrorCodeSchema,
    AutofillTrialInformation: AutofillTrialInformationSchema,
    BackgroundRemovalImageTransformation: BackgroundRemovalImageTransformationSchema,
    BooleanDataTableCell: BooleanDataTableCellSchema,
    BrandTemplate: BrandTemplateSchema,
    BrandTemplateCreateDesignRequest: BrandTemplateCreateDesignRequestSchema,
    BrandTemplateItem: BrandTemplateItemSchema,
    BrandTemplateSummary: BrandTemplateSummarySchema,
    Capability: CapabilitySchema,
    ChartDataField: ChartDataFieldSchema,
    ColumnConfig: ColumnConfigSchema,
    ColumnDataType: ColumnDataTypeSchema,
    Comment: CommentSchema,
    CommentContent: CommentContentSchema,
    CommentObject: CommentObjectSchema,
    CommentObjectInput: CommentObjectInputSchema,
    CommentThreadType: CommentThreadTypeSchema,
    CreateAssetUploadJobResponse: CreateAssetUploadJobResponseSchema,
    CreateCommentRequest: CreateCommentRequestSchema,
    CreateCommentResponse: CreateCommentResponseSchema,
    CreateDesignAutofillJobRequest: CreateDesignAutofillJobRequestSchema,
    CreateDesignAutofillJobResponse: CreateDesignAutofillJobResponseSchema,
    CreateDesignAutofillJobResult: CreateDesignAutofillJobResultSchema,
    CreateDesignExportJobRequest: CreateDesignExportJobRequestSchema,
    CreateDesignExportJobResponse: CreateDesignExportJobResponseSchema,
    CreateDesignGenerationJobRequestV2: CreateDesignGenerationJobRequestV2Schema,
    CreateDesignGenerationJobResponseV2: CreateDesignGenerationJobResponseV2Schema,
    CreateDesignImportJobResponse: CreateDesignImportJobResponseSchema,
    CreateDesignMergeJobRequest: CreateDesignMergeJobRequestSchema,
    CreateDesignMergeJobResponse: CreateDesignMergeJobResponseSchema,
    CreateDesignRequest: CreateDesignRequestSchema,
    CreateDesignResizeJobRequest: CreateDesignResizeJobRequestSchema,
    CreateDesignResizeJobResponse: CreateDesignResizeJobResponseSchema,
    CreateDesignResponse: CreateDesignResponseSchema,
    CreateFolderRequest: CreateFolderRequestSchema,
    CreateFolderResponse: CreateFolderResponseSchema,
    CreateFromBrandTemplateAutofillJobRequest: CreateFromBrandTemplateAutofillJobRequestSchema,
    CreateFromDesignAutofillJobRequest: CreateFromDesignAutofillJobRequestSchema,
    CreateImageGenerationJobRequest: CreateImageGenerationJobRequestSchema,
    CreateImageGenerationJobResponse: CreateImageGenerationJobResponseSchema,
    CreateImageToDesignImportJobRequest: CreateImageToDesignImportJobRequestSchema,
    CreateImageToDesignImportJobResponse: CreateImageToDesignImportJobResponseSchema,
    CreateImageTransformationJobRequest: CreateImageTransformationJobRequestSchema,
    CreateImageTransformationJobResponse: CreateImageTransformationJobResponseSchema,
    CreatePrintPartnerDesignExportJobRequest: CreatePrintPartnerDesignExportJobRequestSchema,
    CreatePrintPartnerDesignExportJobResponse: CreatePrintPartnerDesignExportJobResponseSchema,
    CreatePrintPartnerDesignRequest: CreatePrintPartnerDesignRequestSchema,
    CreatePrintPartnerDesignResponse: CreatePrintPartnerDesignResponseSchema,
    CreateReplyV2Request: CreateReplyV2RequestSchema,
    CreateReplyV2Response: CreateReplyV2ResponseSchema,
    CreateThreadRequest: CreateThreadRequestSchema,
    CreateThreadResponse: CreateThreadResponseSchema,
    CreateUrlAssetUploadJobRequest: CreateUrlAssetUploadJobRequestSchema,
    CreateUrlAssetUploadJobResponse: CreateUrlAssetUploadJobResponseSchema,
    CreateUrlImportJobRequest: CreateUrlImportJobRequestSchema,
    CreateUrlImportJobResponse: CreateUrlImportJobResponseSchema,
    CsvExportFormat: CsvExportFormatSchema,
    CsvExportFormatOption: CsvExportFormatOptionSchema,
    CustomDesignTypeInput: CustomDesignTypeInputSchema,
    DataField: DataFieldSchema,
    DataTable: DataTableSchema,
    DataTableAiDisclosure: DataTableAiDisclosureSchema,
    DataTableCell: DataTableCellSchema,
    DataTableImageMimeType: DataTableImageMimeTypeSchema,
    DataTableImageUpload: DataTableImageUploadSchema,
    DataTableMedia: DataTableMediaSchema,
    DataTableRow: DataTableRowSchema,
    DataTableVideoMimeType: DataTableVideoMimeTypeSchema,
    DataTableVideoUpload: DataTableVideoUploadSchema,
    DatasetChartValue: DatasetChartValueSchema,
    DatasetImageValue: DatasetImageValueSchema,
    DatasetSheetValue: DatasetSheetValueSchema,
    DatasetTextValue: DatasetTextValueSchema,
    DatasetValue: DatasetValueSchema,
    DatasetVideoValue: DatasetVideoValueSchema,
    DateDataTableCell: DateDataTableCellSchema,
    DeletePagesDesignMergeOperation: DeletePagesDesignMergeOperationSchema,
    DeleteSuggestedEdit: DeleteSuggestedEditSchema,
    Design: DesignSchema,
    DesignAnalyticsViewerFormFactor: DesignAnalyticsViewerFormFactorSchema,
    DesignAnalyticsViewerType: DesignAnalyticsViewerTypeSchema,
    DesignAnalyticsViewerVisibility: DesignAnalyticsViewerVisibilitySchema,
    DesignAutofillJob: DesignAutofillJobSchema,
    DesignAutofillJobResult: DesignAutofillJobResultSchema,
    DesignAutofillStatus: DesignAutofillStatusSchema,
    DesignCommentObject: DesignCommentObjectSchema,
    DesignCommentObjectInput: DesignCommentObjectInputSchema,
    DesignCreateDesignRequest: DesignCreateDesignRequestSchema,
    DesignExportStatus: DesignExportStatusSchema,
    DesignGenerationDesignTypeInputV2: DesignGenerationDesignTypeInputV2Schema,
    DesignGenerationDesignTypeNameV2: DesignGenerationDesignTypeNameV2Schema,
    DesignGenerationDesignTypeV2: DesignGenerationDesignTypeV2Schema,
    DesignGenerationJobErrorCodeV2: DesignGenerationJobErrorCodeV2Schema,
    DesignGenerationJobErrorV2: DesignGenerationJobErrorV2Schema,
    DesignGenerationJobResultV2: DesignGenerationJobResultV2Schema,
    DesignGenerationJobStatusV2: DesignGenerationJobStatusV2Schema,
    DesignGenerationJobV2: DesignGenerationJobV2Schema,
    DesignGenerationOutlineSectionV2: DesignGenerationOutlineSectionV2Schema,
    DesignGenerationOutlineV2: DesignGenerationOutlineV2Schema,
    DesignImportError: DesignImportErrorSchema,
    DesignImportErrorCode: DesignImportErrorCodeSchema,
    DesignImportJob: DesignImportJobSchema,
    DesignImportJobResult: DesignImportJobResultSchema,
    DesignImportMetadata: DesignImportMetadataSchema,
    DesignImportStatus: DesignImportStatusSchema,
    DesignItem: DesignItemSchema,
    DesignLinks: DesignLinksSchema,
    DesignMergeError: DesignMergeErrorSchema,
    DesignMergeErrorCode: DesignMergeErrorCodeSchema,
    DesignMergeJob: DesignMergeJobSchema,
    DesignMergeJobResult: DesignMergeJobResultSchema,
    DesignMergeJobStatus: DesignMergeJobStatusSchema,
    DesignMergeOperation: DesignMergeOperationSchema,
    DesignMergeSourceForInsertPagesOperation: DesignMergeSourceForInsertPagesOperationSchema,
    DesignPage: DesignPageSchema,
    DesignResizeError: DesignResizeErrorSchema,
    DesignResizeErrorCode: DesignResizeErrorCodeSchema,
    DesignResizeJob: DesignResizeJobSchema,
    DesignResizeJobResult: DesignResizeJobResultSchema,
    DesignResizeStatus: DesignResizeStatusSchema,
    DesignSummary: DesignSummarySchema,
    DesignTypeCreateDesignRequest: DesignTypeCreateDesignRequestSchema,
    DesignTypeInput: DesignTypeInputSchema,
    DesignTypeOutputName: DesignTypeOutputNameSchema,
    EdDsaJwk: EdDsaJwkSchema,
    Error: ErrorSchema,
    ErrorCode: ErrorCodeSchema,
    ExchangeAccessTokenResponse: ExchangeAccessTokenResponseSchema,
    ExchangeAuthCodeRequest: ExchangeAuthCodeRequestSchema,
    ExchangeClientCredentialsRequest: ExchangeClientCredentialsRequestSchema,
    ExchangeRefreshTokenRequest: ExchangeRefreshTokenRequestSchema,
    ExportError: ExportErrorSchema,
    ExportErrorCode: ExportErrorCodeSchema,
    ExportFormat: ExportFormatSchema,
    ExportFormatOptions: ExportFormatOptionsSchema,
    ExportJob: ExportJobSchema,
    ExportPageSize: ExportPageSizeSchema,
    ExportQuality: ExportQualitySchema,
    FeatureQuotaExceededError: FeatureQuotaExceededErrorSchema,
    Folder: FolderSchema,
    FolderItem: FolderItemSchema,
    FolderItemSummary: FolderItemSummarySchema,
    FormatSuggestedEdit: FormatSuggestedEditSchema,
    GeneratedImage: GeneratedImageSchema,
    GetAppJwksResponse: GetAppJwksResponseSchema,
    GetAssetResponse: GetAssetResponseSchema,
    GetAssetUploadJobResponse: GetAssetUploadJobResponseSchema,
    GetBrandTemplateDatasetResponse: GetBrandTemplateDatasetResponseSchema,
    GetBrandTemplateResponse: GetBrandTemplateResponseSchema,
    GetDesignAnalyticsLinksResponse: GetDesignAnalyticsLinksResponseSchema,
    GetDesignAnalyticsPageViewsRequest: GetDesignAnalyticsPageViewsRequestSchema,
    GetDesignAnalyticsPageViewsResponse: GetDesignAnalyticsPageViewsResponseSchema,
    GetDesignAnalyticsResponse: GetDesignAnalyticsResponseSchema,
    GetDesignAnalyticsViewersResponse: GetDesignAnalyticsViewersResponseSchema,
    GetDesignAnalyticsViewsOverTimeResponse: GetDesignAnalyticsViewsOverTimeResponseSchema,
    GetDesignAutofillJobResponse: GetDesignAutofillJobResponseSchema,
    GetDesignDatasetResponse: GetDesignDatasetResponseSchema,
    GetDesignExportFormatsResponse: GetDesignExportFormatsResponseSchema,
    GetDesignExportJobResponse: GetDesignExportJobResponseSchema,
    GetDesignGenerationJobResponseV2: GetDesignGenerationJobResponseV2Schema,
    GetDesignImportJobResponse: GetDesignImportJobResponseSchema,
    GetDesignMergeJobResponse: GetDesignMergeJobResponseSchema,
    GetDesignPagesResponse: GetDesignPagesResponseSchema,
    GetDesignResizeJobResponse: GetDesignResizeJobResponseSchema,
    GetDesignResponse: GetDesignResponseSchema,
    GetFolderResponse: GetFolderResponseSchema,
    GetImageGenerationJobResponse: GetImageGenerationJobResponseSchema,
    GetImageToDesignImportJobResponse: GetImageToDesignImportJobResponseSchema,
    GetImageTransformationJobResponse: GetImageTransformationJobResponseSchema,
    GetListDesignResponse: GetListDesignResponseSchema,
    GetPrintPartnerDesignResponse: GetPrintPartnerDesignResponseSchema,
    GetReplyResponse: GetReplyResponseSchema,
    GetSigningPublicKeysResponse: GetSigningPublicKeysResponseSchema,
    GetThreadResponse: GetThreadResponseSchema,
    GetUrlAssetUploadJobResponse: GetUrlAssetUploadJobResponseSchema,
    GetUrlImportJobResponse: GetUrlImportJobResponseSchema,
    GetUserCapabilitiesResponse: GetUserCapabilitiesResponseSchema,
    GifExportFormat: GifExportFormatSchema,
    GifExportFormatOption: GifExportFormatOptionSchema,
    HtmlBundleExportFormat: HtmlBundleExportFormatSchema,
    HtmlBundleExportFormatOption: HtmlBundleExportFormatOptionSchema,
    HtmlStandaloneExportFormat: HtmlStandaloneExportFormatSchema,
    HtmlStandaloneExportFormatOption: HtmlStandaloneExportFormatOptionSchema,
    ImageDataField: ImageDataFieldSchema,
    ImageGenerationAspectRatio: ImageGenerationAspectRatioSchema,
    ImageGenerationAssetUpload: ImageGenerationAssetUploadSchema,
    ImageGenerationError: ImageGenerationErrorSchema,
    ImageGenerationErrorCode: ImageGenerationErrorCodeSchema,
    ImageGenerationJob: ImageGenerationJobSchema,
    ImageGenerationJobResult: ImageGenerationJobResultSchema,
    ImageGenerationJobStatus: ImageGenerationJobStatusSchema,
    ImageGenerationModel: ImageGenerationModelSchema,
    ImageGenerationModelExpiry: ImageGenerationModelExpirySchema,
    ImageItem: ImageItemSchema,
    ImageMetadata: ImageMetadataSchema,
    ImageSource: ImageSourceSchema,
    ImageToDesignImportError: ImageToDesignImportErrorSchema,
    ImageToDesignImportErrorCode: ImageToDesignImportErrorCodeSchema,
    ImageToDesignImportJob: ImageToDesignImportJobSchema,
    ImageToDesignImportJobResult: ImageToDesignImportJobResultSchema,
    ImageTransformationError: ImageTransformationErrorSchema,
    ImageTransformationErrorCode: ImageTransformationErrorCodeSchema,
    ImageTransformationJob: ImageTransformationJobSchema,
    ImageTransformationJobResult: ImageTransformationJobResultSchema,
    ImageTransformationJobStatus: ImageTransformationJobStatusSchema,
    ImageTransformationType: ImageTransformationTypeSchema,
    ImportError: ImportErrorSchema,
    ImportErrorCode: ImportErrorCodeSchema,
    ImportStatus: ImportStatusSchema,
    ImportStatusState: ImportStatusStateSchema,
    InsertPagesDesignMergeOperation: InsertPagesDesignMergeOperationSchema,
    IntrospectTokenResponse: IntrospectTokenResponseSchema,
    JpgExportFormat: JpgExportFormatSchema,
    JpgExportFormatOption: JpgExportFormatOptionSchema,
    JsonWebKey: JsonWebKeySchema,
    JsonWebKeySet: JsonWebKeySetSchema,
    ListBrandTemplatesResponse: ListBrandTemplatesResponseSchema,
    ListFolderItemsResponse: ListFolderItemsResponseSchema,
    ListRepliesResponse: ListRepliesResponseSchema,
    MediaCollectionDataTableCell: MediaCollectionDataTableCellSchema,
    MergeSourceForInsertPagesOperation: MergeSourceForInsertPagesOperationSchema,
    ModifyDesignCreateDesignMergeJobRequest: ModifyDesignCreateDesignMergeJobRequestSchema,
    MoveFolderItemRequest: MoveFolderItemRequestSchema,
    MovePagesDesignMergeOperation: MovePagesDesignMergeOperationSchema,
    Mp4ExportFormat: Mp4ExportFormatSchema,
    Mp4ExportFormatOption: Mp4ExportFormatOptionSchema,
    Mp4ExportQuality: Mp4ExportQualitySchema,
    NewDesignCreateDesignMergeJobRequest: NewDesignCreateDesignMergeJobRequestSchema,
    NoneImageGenerationAssetUpload: NoneImageGenerationAssetUploadSchema,
    NumberCellMetadata: NumberCellMetadataSchema,
    NumberDataTableCell: NumberDataTableCellSchema,
    OauthError: OauthErrorSchema,
    PageDimensions: PageDimensionsSchema,
    PageViewDuration: PageViewDurationSchema,
    PageViewFilter: PageViewFilterSchema,
    PageViewFilterByLink: PageViewFilterByLinkSchema,
    PageViewFilterByViewer: PageViewFilterByViewerSchema,
    PageViewFilterForEditor: PageViewFilterForEditorSchema,
    ParentComment: ParentCommentSchema,
    PdfExportFormat: PdfExportFormatSchema,
    PdfExportFormatOption: PdfExportFormatOptionSchema,
    PngExportFormat: PngExportFormatSchema,
    PngExportFormatOption: PngExportFormatOptionSchema,
    PptxExportFormat: PptxExportFormatSchema,
    PptxExportFormatOption: PptxExportFormatOptionSchema,
    PresetDesignTypeInput: PresetDesignTypeInputSchema,
    PresetDesignTypeName: PresetDesignTypeNameSchema,
    PrintPartnerDesignDimensions: PrintPartnerDesignDimensionsSchema,
    PrintPartnerDesignDimensionsUnits: PrintPartnerDesignDimensionsUnitsSchema,
    PrintPartnerDesignSource: PrintPartnerDesignSourceSchema,
    PrintPartnerDimensionsDesignSource: PrintPartnerDimensionsDesignSourceSchema,
    PrintPartnerExportDimensions: PrintPartnerExportDimensionsSchema,
    PrintPartnerExportDimensionsUnits: PrintPartnerExportDimensionsUnitsSchema,
    PrintPartnerExportFormat: PrintPartnerExportFormatSchema,
    PrintPartnerJpgExportFormat: PrintPartnerJpgExportFormatSchema,
    PrintPartnerPdfExportFormat: PrintPartnerPdfExportFormatSchema,
    PrintPartnerPngExportFormat: PrintPartnerPngExportFormatSchema,
    PrintPartnerProductIdDesignSource: PrintPartnerProductIdDesignSourceSchema,
    PublishBrandTemplateRequest: PublishBrandTemplateRequestSchema,
    PublishBrandTemplateResponse: PublishBrandTemplateResponseSchema,
    Reply: ReplySchema,
    ReplyComment: ReplyCommentSchema,
    RevokeTokensResponse: RevokeTokensResponseSchema,
    SheetDataField: SheetDataFieldSchema,
    StringDataTableCell: StringDataTableCellSchema,
    SuggestedEdit: SuggestedEditSchema,
    SuggestionFormat: SuggestionFormatSchema,
    SuggestionStatus: SuggestionStatusSchema,
    SuggestionThreadType: SuggestionThreadTypeSchema,
    SvgExportFormatOption: SvgExportFormatOptionSchema,
    TeamUser: TeamUserSchema,
    TeamUserSummary: TeamUserSummarySchema,
    TextDataField: TextDataFieldSchema,
    Thread: ThreadSchema,
    ThreadType: ThreadTypeSchema,
    Thumbnail: ThumbnailSchema,
    TrackableLink: TrackableLinkSchema,
    TrialInformation: TrialInformationSchema,
    UpdateAssetRequest: UpdateAssetRequestSchema,
    UpdateAssetResponse: UpdateAssetResponseSchema,
    UpdateDesignAutofillJobRequest: UpdateDesignAutofillJobRequestSchema,
    UpdateDesignAutofillJobResult: UpdateDesignAutofillJobResultSchema,
    UpdateFolderRequest: UpdateFolderRequestSchema,
    UpdateFolderResponse: UpdateFolderResponseSchema,
    UploadImageGenerationAssetUpload: UploadImageGenerationAssetUploadSchema,
    User: UserSchema,
    UserInfoResponse: UserInfoResponseSchema,
    UserMention: UserMentionSchema,
    UserProfile: UserProfileSchema,
    UserProfileResponse: UserProfileResponseSchema,
    UsersMeResponse: UsersMeResponseSchema,
    VideoMetadata: VideoMetadataSchema,
    Viewer: ViewerSchema,
    ViewsAtTime: ViewsAtTimeSchema,
  })
  .get('/v1/designs/:designId/analytics', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignAnalyticsParams,
    response: {
      200: 'GetDesignAnalyticsResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['analytics'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nGets the aggregated analytics for a design.\n\nThe response includes total views, unique viewers, and view duration metrics.",
      operationId: 'getDesignAnalytics',
      security: [{ oauthAuthCode: ['design:content:read'] }],
    },
  })
  .get('/v1/designs/:designId/analytics/viewers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignAnalyticsViewersParams,
    query: V1Model.getDesignAnalyticsViewersQuery,
    response: {
      200: 'GetDesignAnalyticsViewersResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['analytics'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists viewers for a design, ordered by most recent view first.",
      operationId: 'getDesignAnalyticsViewers',
      security: [{ oauthAuthCode: ['design:content:read'] }],
    },
  })
  .get('/v1/designs/:designId/analytics/views-over-time', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignAnalyticsViewsOverTimeParams,
    query: V1Model.getDesignAnalyticsViewsOverTimeQuery,
    response: {
      200: 'GetDesignAnalyticsViewsOverTimeResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['analytics'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists the view counts over time for a design.\n\nEach response item represents one time bucket.",
      operationId: 'getDesignAnalyticsViewsOverTime',
      security: [{ oauthAuthCode: ['design:content:read'] }],
    },
  })
  .post('/v1/designs/:designId/analytics/page-views', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignAnalyticsPageViewsParams,
    body: 'GetDesignAnalyticsPageViewsRequest',
    response: {
      200: 'GetDesignAnalyticsPageViewsResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['analytics'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists the page-level view duration data for a design.\n\nThe request body can include page filters and pagination controls.",
      operationId: 'getDesignAnalyticsPageViews',
      security: [{ oauthAuthCode: ['design:content:read'] }],
    },
  })
  .get('/v1/designs/:designId/analytics/links', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignAnalyticsLinksParams,
    query: V1Model.getDesignAnalyticsLinksQuery,
    response: {
      200: 'GetDesignAnalyticsLinksResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['analytics'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists trackable links and their metrics for a design.",
      operationId: 'getDesignAnalyticsLinks',
      security: [{ oauthAuthCode: ['design:content:read'] }],
    },
  })
  .get('/v1/apps/:appId/jwks', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAppJwksParams,
    response: { 200: 'GetAppJwksResponse', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['app'],
      description:
        'Returns the Json Web Key Set (public keys) of an app. These keys are used to\nverify JWTs sent to app backends.',
      operationId: 'getAppJwks',
    },
  })
  .get('/v1/assets/:assetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAssetParams,
    response: { 200: 'GetAssetResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['asset'],
      description: 'You can retrieve the metadata of an asset by specifying its `assetId`.',
      operationId: 'getAsset',
      security: [{ oauthAuthCode: ['asset:read'] }],
    },
  })
  .delete('/v1/assets/:assetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteAssetParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['asset'],
      description:
        "You can delete an asset by specifying its `assetId`. This operation mirrors the behavior\nin the Canva UI. Deleting an item moves it to the trash.\nDeleting an asset doesn't remove it from designs that already use it.",
      operationId: 'deleteAsset',
      security: [{ oauthAuthCode: ['asset:write'] }],
    },
  })
  .patch('/v1/assets/:assetId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateAssetParams,
    body: 'UpdateAssetRequest',
    response: { 200: 'UpdateAssetResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['asset'],
      description:
        'You can update the name and tags of an asset by specifying its `assetId`. Updating the tags\nreplaces all existing tags of the asset.',
      operationId: 'updateAsset',
      security: [{ oauthAuthCode: ['asset:write'] }],
    },
  })
  .post('/v1/asset-uploads', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.CreateAssetUploadJobHeaders,
    body: V1Model.CreateAssetUploadJobBody,
    response: { 200: 'CreateAssetUploadJobResponse', default: 'Error' },
    detail: {
      tags: ['asset'],
      description:
        "Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to upload an asset to the user's content library. Supported file types for assets are listed in the [Assets API overview](https://www.canva.dev/docs/apps/rest-apis/reference/assets/).\n\nThe request format for this endpoint is an `application/octet-stream` body of bytes. Attach\ninformation about the upload using an `Asset-Upload-Metadata` header.\n\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of asset upload jobs created with this API using the [Get asset upload job API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-asset-upload-job/).\n\n</Note>",
      operationId: 'CreateAssetUploadJob',
      security: [
        { oauthClientCredentials: ['service:asset:write'] },
        { oauthAuthCode: ['asset:write'] },
      ],
    },
  })
  .get('/v1/asset-uploads/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAssetUploadJobParams,
    response: { 200: 'GetAssetUploadJobResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['asset'],
      description:
        'Get the result of an asset upload job that was created using the [Create asset upload job API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/create-asset-upload-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'GetAssetUploadJob',
      security: [
        { oauthClientCredentials: ['service:asset:read'] },
        { oauthAuthCode: ['asset:read'] },
      ],
    },
  })
  .post('/v1/url-asset-uploads', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUrlAssetUploadJobRequest',
    response: {
      200: 'CreateUrlAssetUploadJobResponse',
      400: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['asset'],
      description:
        "Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to upload an asset from a URL to the user's content library. Supported file types for assets are listed in the [Assets API overview](https://www.canva.dev/docs/apps/rest-apis/reference/assets/).\n\n<Note>\n Uploading a video asset from a URL is limited to a maximum 100MB file size. For importing larger video files, use the [Create asset upload job API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/create-asset-upload-job/).\n</Note>\n\n<Note>\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of asset upload jobs created with this API using the [Get asset upload job via URL API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-url-asset-upload-job/).\n</Note>",
      operationId: 'createUrlAssetUploadJob',
      security: [
        { oauthClientCredentials: ['service:asset:write'] },
        { oauthAuthCode: ['asset:write'] },
      ],
    },
  })
  .get('/v1/url-asset-uploads/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getUrlAssetUploadJobParams,
    response: { 200: 'GetUrlAssetUploadJobResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['asset'],
      description:
        'Get the result of an asset upload job that was created using the [Create asset upload job via URL API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/create-url-asset-upload-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'getUrlAssetUploadJob',
      security: [
        { oauthClientCredentials: ['service:asset:read'] },
        { oauthAuthCode: ['asset:read'] },
      ],
    },
  })
  .post('/v1/autofills', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDesignAutofillJobRequest',
    response: {
      200: 'CreateDesignAutofillJobResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'FeatureQuotaExceededError',
      default: 'Error',
    },
    detail: {
      tags: ['autofill'],
      description:
        "<Availability>\nAutofill for designs and brand templates is available when your app acts on behalf of a user on Canva Pro (including Canva Education and Canva for Nonprofits), Canva Teams, or Canva Enterprise. Usage limits will be introduced in the future.\n</Availability>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to autofill a Canva design using input data. Use the `type` field to choose the source of the design:\n\n- `create_from_brand_template`: autofill a new design from a brand template. If `type` isn't specified in the request, the request type is assumed to be `create_from_brand_template`. To get a list of input data fields for a brand template, use the [Get brand template dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/get-brand-template-dataset/).\n- `create_from_design`: autofill a new design from an existing design that contains autofill data fields. To get the input data fields for an existing design, use the [Get design dataset\nAPI](https://www.canva.dev/docs/apps/rest-apis/reference/designs/get-design-dataset/).\n- `update_design`: autofill an existing design in place, rather than creating a new design. To get the input data fields for the design, use the [Get design dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/designs/get-design-dataset/).\n\nData fields in brand templates or designs might change (for example, they might be renamed or removed). If you provide data for a field name that doesn't exist, it's silently skipped. Use the Get dataset APIs to confirm the current fields before creating an autofill job.\n\nAvailable data field types to autofill include:\n\n- Images (which you can autofill with an image or a video asset)\n- Text\n- Charts\n- Sheets\n\nNOTE: For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of autofill jobs created with this API using the [Get design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/get-design-autofill-job/).",
      operationId: 'createDesignAutofillJob',
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
    },
  })
  .get('/v1/autofills/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignAutofillJobParams,
    response: { 200: 'GetDesignAutofillJobResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['autofill'],
      description:
        '<Availability>\nAutofill for designs and brand templates is available when your app acts on behalf of a user on Canva Pro (including Canva Education and Canva for Nonprofits), Canva Teams, or Canva Enterprise. Usage limits will be introduced in the future.\n</Availability>\n\nGet the result of a design autofill job that was created using the [Create design autofill job\nAPI](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'getDesignAutofillJob',
      security: [
        { oauthClientCredentials: ['service:design:meta:read'] },
        { oauthAuthCode: ['design:meta:read'] },
      ],
    },
  })
  .get('/v1/brand-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listBrandTemplatesQuery,
    response: { 200: 'ListBrandTemplatesResponse', 400: 'Error', 403: 'Error', default: 'Error' },
    detail: {
      tags: ['brand_template'],
      description:
        "AVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise).\n\nGet a list of the [brand templates](https://www.canva.com/help/publish-team-template/) the user has access to.",
      operationId: 'listBrandTemplates',
      security: [
        { oauthClientCredentials: ['service:brandtemplate:meta:read'] },
        { oauthAuthCode: ['brandtemplate:meta:read'] },
      ],
    },
  })
  .post('/v1/brand-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublishBrandTemplateRequest',
    response: {
      200: 'PublishBrandTemplateResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['brand_template'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise). Additionally, the user must have one of the following [roles](https://www.canva.com/help/roles-and-permissions/): Team admin, Brand designer, Organization admin, or Organization designer.\n\nPublishes a design as a [brand template](https://www.canva.com/help/publish-team-template/). Brand templates are design templates that can be shared across a team for consistent content creation.\n\nThis API supports two workflows:\n\n- **Initial publish**: If the design is not linked to an existing brand template, a new brand template is created.\n- **Republish**: If the design is a draft of an existing brand template (created by editing an existing template), the existing template is updated with the changes.\n\nThe API returns the published brand template immediately.\n\n<Note>\nThe `thumbnail` field might be `null` immediately after publishing, as thumbnails are generated asynchronously. You can use the [Get brand template API](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/get-brand-template/) to retrieve the thumbnail once it's ready. The brand template's `view_url` and `create_url` are available immediately.\n</Note>",
      operationId: 'publishBrandTemplate',
      security: [{ oauthAuthCode: ['brandtemplate:content:write'] }],
    },
  })
  .get('/v1/brand-templates/:brandTemplateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBrandTemplateParams,
    response: { 200: 'GetBrandTemplateResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['brand_template'],
      description:
        "AVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise).\n\nRetrieves the metadata for a brand template.",
      operationId: 'getBrandTemplate',
      security: [
        { oauthClientCredentials: ['service:brandtemplate:meta:read'] },
        { oauthAuthCode: ['brandtemplate:meta:read'] },
      ],
    },
  })
  .get('/v1/brand-templates/:brandTemplateId/dataset', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getBrandTemplateDatasetParams,
    response: {
      200: 'GetBrandTemplateDatasetResponse',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['brand_template'],
      description:
        "AVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise).\n\nGets the dataset definition of a brand template. If the brand\ntemplate contains autofill data fields, this API returns an object with the data field\nnames and the type of data they accept.\n\n<Note>\n\nTo get the dataset definition of a design, use the\n[Get design dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/designs/get-design-dataset/).\n\n</Note>\n\nAvailable data field types include:\n\n- Images (which you can autofill with an image or a video asset)\n- Text\n- Charts\n- Sheets\n\nYou can autofill a brand template using the [Create a design autofill job\nAPI](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).",
      operationId: 'getBrandTemplateDataset',
      security: [
        { oauthClientCredentials: ['service:brandtemplate:content:read'] },
        { oauthAuthCode: ['brandtemplate:content:read'] },
      ],
    },
  })
  .post('/v1/comments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCommentRequest',
    response: {
      200: 'CreateCommentResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['comment'],
      description:
        "<Warning>\n\nThis preview API is deprecated. You should use the [Create thread](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-thread/) API instead.\n\n</Warning>\n\nCreate a new top-level comment on a design.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/). A design can have a maximum\nof 1000 comments.",
      operationId: 'createComment',
      security: [{ oauthAuthCode: ['comment:write'] }],
    },
  })
  .get('/v1/designs/:designId/comments/:threadId/replies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listRepliesParams,
    query: V1Model.listRepliesQuery,
    response: { 200: 'ListRepliesResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['comment'],
      description:
        "<Warning>\nThis API is currently provided as a preview. Be aware of the following:\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n</Warning>\n\nRetrieves a list of replies for a comment or suggestion thread on a design.\n\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
      operationId: 'listReplies',
      security: [{ oauthAuthCode: ['comment:read'] }],
    },
  })
  .post('/v1/designs/:designId/comments/:threadId/replies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createReplyParams,
    body: 'CreateReplyV2Request',
    response: {
      200: 'CreateReplyV2Response',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['comment'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nCreates a reply to a comment or suggestion thread on a design.\nTo reply to an existing thread, you must provide the ID of the thread\nwhich is returned when a thread is created, or from the `thread_id` value\nof an existing reply in the thread. Each thread can\nhave a maximum of 100 replies created for it.\n\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
      operationId: 'createReply',
      security: [{ oauthAuthCode: ['comment:write'] }],
    },
  })
  .get('/v1/designs/:designId/comments/:threadId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getThreadParams,
    response: { 200: 'GetThreadResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['comment'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets a comment or suggestion thread on a design.\nTo retrieve a reply to a comment thread, use the [Get reply](https://www.canva.dev/docs/apps/rest-apis/reference/comments/get-reply/) API.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
      operationId: 'getThread',
      security: [{ oauthAuthCode: ['comment:read'] }],
    },
  })
  .get('/v1/designs/:designId/comments/:threadId/replies/:replyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getReplyParams,
    response: { 200: 'GetReplyResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['comment'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets a reply to a comment or suggestion thread on a design.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
      operationId: 'getReply',
      security: [{ oauthAuthCode: ['comment:read'] }],
    },
  })
  .post('/v1/designs/:designId/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createThreadParams,
    body: 'CreateThreadRequest',
    response: {
      200: 'CreateThreadResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['comment'],
      description:
        "<Warning>\nThis API is currently provided as a preview. Be aware of the following:\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n</Warning>\n\nCreates a new comment thread on a design.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
      operationId: 'createThread',
      security: [{ oauthAuthCode: ['comment:write'] }],
    },
  })
  .get('/v1/connect/keys', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetSigningPublicKeysResponse', default: 'Error' },
    detail: {
      tags: ['connect'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nThe Keys API (`connect/keys`) is a security measure you can use to verify the authenticity\nof webhooks you receive from the Canva REST APIs. The Keys API returns a\n[JSON Web Key (JWK)](https://www.rfc-editor.org/rfc/rfc7517#section-2), which you can use to\ndecrypt the webhook signature and verify it came from Canva and not a potentially malicious\nactor. This helps to protect your systems from\n[Replay attacks](https://owasp.org/Top10/A08_2021-Software_and_Data_Integrity_Failures/).\n\nThe keys returned by the Keys API can rotate. We recommend you cache the keys you receive\nfrom this API where possible, and only access this API when you receive a webhook signed\nwith an unrecognized key. This allows you to verify webhooks quicker than accessing this API\nevery time you receive a webhook.",
      operationId: 'getSigningPublicKeys',
    },
  })
  .get('/v1/designs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listDesignsQuery,
    response: { 200: 'GetListDesignResponse', 400: 'Error', 403: 'Error', default: 'Error' },
    detail: {
      tags: ['design'],
      description:
        "Lists metadata for all the designs in a Canva user's\n[projects](https://www.canva.com/help/find-designs-and-folders/). You can also:\n\n- Use search terms to filter the listed designs.\n- Show designs either created by, or shared with the user.\n- Sort the results.",
      operationId: 'listDesigns',
      security: [{ oauthAuthCode: ['design:meta:read'] }],
    },
  })
  .post('/v1/designs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDesignRequest',
    response: {
      200: 'CreateDesignResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design'],
      description:
        "Creates a new Canva design. To create a new design, you can:\n\n- Use a preset design type.\n- Set height and width dimensions for a custom design.\n\n  NOTE: Custom designs can have a maximum area of 25,000,000 pixels squared (for example, 5000 × 5000 pixels). Each dimension can be between 40 and 8000 pixels, but the total area must stay within this limit.\n- Create a copy of an existing design (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n- Create a new design from a brand template (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n\nFor preset and custom designs, you can also provide the `asset_id` of an asset in the user's [projects](https://www.canva.com/help/find-designs-and-folders/) to add to the new design. Currently, this only supports image assets. To list the assets in a folder in the user's projects, use the [List folder items API](https://www.canva.dev/docs/apps/rest-apis/reference/folders/list-folder-items/).\n\nAn asset provided this way is placed in the design as a single flat image, which the user can move, resize, or replace, but not edit as separate elements. If you want the elements of an image to become separate editable layers in the design, use the [Create image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-image-to-design-import-job/) instead.\n\nNOTE: Blank designs created with this API are automatically deleted if they're not edited within 7 days. These blank designs bypass the user's Canva trash and are permanently deleted.",
      operationId: 'createDesign',
      security: [{ oauthAuthCode: ['design:content:write'] }],
    },
  })
  .get('/v1/designs/:designId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignParams,
    response: { 200: 'GetDesignResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['design'],
      description:
        'Gets the metadata for a design. This includes owner information, URLs for editing and viewing, and thumbnail information.',
      operationId: 'getDesign',
      security: [{ oauthAuthCode: ['design:meta:read'] }],
    },
  })
  .get('/v1/designs/:designId/pages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignPagesParams,
    query: V1Model.getDesignPagesQuery,
    response: {
      200: 'GetDesignPagesResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nLists metadata for pages in a design, such as page-specific thumbnails.\n\nFor the specified design, you can provide `offset` and `limit` values to specify the range of pages to return.\n\nNOTE: Some design types don't have pages (for example, Canva docs).",
      operationId: 'getDesignPages',
      security: [{ oauthAuthCode: ['design:content:read'] }],
    },
  })
  .get('/v1/designs/:designId/export-formats', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignExportFormatsParams,
    response: {
      200: 'GetDesignExportFormatsResponse',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design'],
      description:
        'Lists the available file formats for [exporting a design](https://www.canva.dev/docs/apps/rest-apis/reference/exports/create-design-export-job/).\n\n<Note>\nThe available export formats depend on the design type and the types of pages in the design.\nEach format includes the page numbers that support it. If a format is supported by every page in the design, its `page_numbers` are omitted.\n</Note>',
      operationId: 'getDesignExportFormats',
      security: [
        { oauthClientCredentials: ['service:design:content:read'] },
        { oauthAuthCode: ['design:content:read'] },
      ],
    },
  })
  .get('/v1/designs/:designId/dataset', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignDatasetParams,
    response: { 200: 'GetDesignDatasetResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['design'],
      description:
        'Gets the dataset definition of a design. If the design contains autofill data fields, this API\nreturns an object with the data field names and the type of data they accept.\n\n<Note>\n\nTo get the dataset definition of a brand template, use the\n[Get brand template dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/get-brand-template-dataset/).\n\n</Note>\n\nAvailable data field types include:\n\n- Images (which you can autofill with an image or a video asset)\n- Text\n- Charts\n- Sheets\n\nUse the returned field names and types to build the `data` payload for the\n[Create a design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/)\nwith `type: create_from_design`.',
      operationId: 'getDesignDataset',
      security: [
        { oauthClientCredentials: ['service:design:content:read'] },
        { oauthAuthCode: ['design:content:read'] },
      ],
    },
  })
  .post('/v1/print-partner/designs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePrintPartnerDesignRequest',
    response: {
      200: 'CreatePrintPartnerDesignResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: This API is only available to Print Partners.\n\nCreates a new Canva design using a Print Partner product ID.\n\nPrint partner proofing information (such as bleed and page constraints) can optionally be provided in the request. The design URLs that are returned include this information, which Canva applies in the editor when opening the design.\n\nNOTE: Blank designs created with this API are automatically deleted if they're not edited within 7 days. These blank designs bypass the user's Canva trash and are permanently deleted.",
      operationId: 'createPrintPartnerDesign',
      security: [{ oauthAuthCode: ['design:content:write'] }],
    },
  })
  .get('/v1/print-partner/designs/:designId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPrintPartnerDesignParams,
    query: V1Model.getPrintPartnerDesignQuery,
    response: {
      200: 'GetPrintPartnerDesignResponse',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: This API is only available to Print Partners.\n\nGets the metadata for a design. This includes owner information, URLs for editing and viewing, and thumbnail information.\n\nPrint partner proofing information (such as bleed and page constraints) isn't stored on Canva, so you can optionally provide it in the request. The design URLs that are returned include this information, which Canva applies in the editor when opening the design.",
      operationId: 'getPrintPartnerDesign',
      security: [{ oauthAuthCode: ['design:meta:read'] }],
    },
  })
  .post('/v1/generations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDesignGenerationJobRequestV2',
    response: {
      200: 'CreateDesignGenerationJobResponseV2',
      400: 'Error',
      401: 'Error',
      402: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design_generation'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to generate a Canva design from a text brief. A successful job includes metadata for the generated design, which is saved to the user's Canva account.\n\nYou can generate a document or presentation. For presentations, you can also provide an outline of the slides to generate.\n\nRequires the `design_generation` capability. You can check whether the user has this capability using the [Get user capabilities API](https://www.canva.dev/docs/apps/rest-apis/reference/users/get-user-capabilities/).\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code. Polling for the result of a job doesn't consume any of the allowance.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of jobs created with this API using the [Get design generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/get-design-generation-job/).\n\n</Note>",
      operationId: 'createDesignGenerationJobV2',
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
    },
  })
  .get('/v1/generations/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignGenerationJobV2Params,
    response: {
      200: 'GetDesignGenerationJobResponseV2',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design_generation'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the status and result of a design generation job created using the [Create design generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/create-design-generation-job/).\n\nYou might need to make multiple requests until the job has a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).\n\nOnly the user and integration that created the job can retrieve it, and the user must be in the same team. Jobs expire 24 hours after creation.\n\nPolling doesn't consume the user's [AI credit allowance](https://www.canva.com/help/ai-access/). Reaching the AI allowance limit after job creation doesn't prevent retrieving the result.\n\nRequires the `design_generation` capability.",
      operationId: 'getDesignGenerationJobV2',
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
    },
  })
  .post('/v1/imports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.createDesignImportJobHeaders,
    body: V1Model.createDesignImportJobBody,
    response: { 200: 'CreateDesignImportJobResponse', default: 'Error' },
    detail: {
      tags: ['design_import'],
      description:
        'Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to import an external file as a new design in Canva.\n\nThe request format for this endpoint has an `application/octet-stream` body of bytes,\nand the information about the import is provided using an `Import-Metadata` header.\n\nSupported file types for imports are listed in [Design imports overview](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/#supported-file-types).\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of design import jobs created with this API using the [Get design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-design-import-job/).\n\n</Note>',
      operationId: 'createDesignImportJob',
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
    },
  })
  .get('/v1/imports/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignImportJobParams,
    response: {
      200: 'GetDesignImportJobResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design_import'],
      description:
        'Gets the result of a design import job created using the [Create design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-design-import-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'getDesignImportJob',
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
    },
  })
  .post('/v1/url-imports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUrlImportJobRequest',
    response: { 200: 'CreateUrlImportJobResponse', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['design_import'],
      description:
        'Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to import an external file from a URL as a new design in Canva.\n\nSupported file types for imports are listed in [Design imports overview](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/#supported-file-types).\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of design import jobs created with this API using the [Get URL import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-url-import-job/).\n\n</Note>',
      operationId: 'createUrlImportJob',
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
    },
  })
  .get('/v1/url-imports/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getUrlImportJobParams,
    response: {
      200: 'GetUrlImportJobResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design_import'],
      description:
        'Gets the result of a URL import job created using the [Create URL import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-url-import-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'getUrlImportJob',
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
    },
  })
  .post('/v1/image-to-design-imports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateImageToDesignImportJobRequest',
    response: {
      200: 'CreateImageToDesignImportJobResponse',
      400: 'Error',
      402: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design_import'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to convert an image into an editable design in Canva, using [Magic Layers](https://www.canva.com/magic-layers/). Elements in the image become separate editable layers in the resulting design.\n\nProvide the image as an asset that is already in the user's Canva account.\n\nThe image must be a standard photo or graphic file, such as a PNG or JPEG. Vector-based formats such as SVG, EPS, or AI files, are not supported. Video assets are not supported.\n\nThis conversion is designed for flat, non-photographic images such as posters, flyers, banners, and social graphics.\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code. Polling for the result of a job using the [Get image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-image-to-design-import-job/) doesn't consume any of the allowance.\n\nUse this API when the user wants to edit the contents of the image, such as changing its text, colors, or individual elements. If you only need to place the image into a design as a single flat image, use the [Create design API](https://www.canva.dev/docs/apps/rest-apis/reference/designs/create-design/) with an `asset_id` instead. The Create design API doesn't consume AI credits.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of image-to-design import jobs created with this API using the [Get image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-image-to-design-import-job/).\n\n</Note>",
      operationId: 'createImageToDesignImportJob',
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
    },
  })
  .get('/v1/image-to-design-imports/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getImageToDesignImportJobParams,
    response: {
      200: 'GetImageToDesignImportJobResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['design_import'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of an image-to-design import job created using the [Create image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-image-to-design-import-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
      operationId: 'getImageToDesignImportJob',
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
    },
  })
  .post('/v1/exports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDesignExportJobRequest',
    response: {
      200: 'CreateDesignExportJobResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['export'],
      description:
        'Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to export a file from Canva. Once the exported file is generated, you can download\nit using the URL(s) provided. The download URLs are only valid for 24 hours.\n\nThe request requires the design ID and the exported file format type.\n\nSupported file formats (and export file type values): JPG (`jpg`), PNG (`png`), GIF (`gif`), Microsoft PowerPoint (`pptx`), MP4 (`mp4`), PDF (`pdf`), CSV (`csv`), HTML bundle (`html_bundle`), and standalone HTML (`html_standalone`).\n\n<Note>\n\nThis endpoint has the following additional rate limits:\n\n  - **App throttle:** Each app can export a maximum of 750 times per 5-minute window, and 5,000 times per 24-hour window.\n  - **Document throttle:** Each document can be exported a maximum of 75 times per 5-minute window.\n  - **User throttle:** Each user can export a maximum of 75 times per 5-minute window, and 500 times per 24-hour window.\n\n</Note>\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of export jobs created with this API using the [Get design export job API](https://www.canva.dev/docs/apps/rest-apis/reference/exports/get-design-export-job/).\n\n</Note>',
      operationId: 'createDesignExportJob',
      security: [
        { oauthClientCredentials: ['service:design:content:read'] },
        { oauthAuthCode: ['design:content:read'] },
      ],
    },
  })
  .post('/v1/print-partner/exports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePrintPartnerDesignExportJobRequest',
    response: {
      200: 'CreatePrintPartnerDesignExportJobResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['export'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: This API is only available to Print Partners.\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to export a Print Partner file from Canva. Once the exported file is generated, you can download\nit using the URL(s) provided. The download URLs are only valid for 24 hours.\nThe request requires the design ID and exports a file as a print-quality PDF.\n\n<Note>\n\nThis endpoint has the following additional rate limits:\n\n  - **Integration throttle:** Each integration can export a maximum of 750 times per 5-minute window, and 5,000 times per 24-hour window.\n  - **Document throttle:** Each document can be exported a maximum of 75 times per 5-minute window.\n  - **User throttle:** Each user can export a maximum of 75 times per 5-minute window, and 500 times per 24-hour window.\n\n</Note>\n<Note>\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of export jobs created with this API using the [Get design export job API](https://www.canva.dev/docs/apps/rest-apis/reference/exports/get-design-export-job/).\n</Note>",
      operationId: 'createPrintPartnerDesignExportJob',
      security: [{ oauthAuthCode: ['design:content:read'] }],
    },
  })
  .get('/v1/exports/:exportId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignExportJobParams,
    response: { 200: 'GetDesignExportJobResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['export'],
      description:
        'Gets the result of a design export job that was created using the [Create design export job API](https://www.canva.dev/docs/apps/rest-apis/reference/exports/create-design-export-job/).\n\nIf the job is successful, the response includes an array\nof download URLs. Depending on the design type and export format, there is a download URL for each page in the design. The download URLs are only valid for 24 hours.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'getDesignExportJob',
      security: [
        { oauthClientCredentials: ['service:design:content:read'] },
        { oauthAuthCode: ['design:content:read'] },
      ],
    },
  })
  .get('/v1/folders/:folderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFolderParams,
    response: {
      200: 'GetFolderResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['folder'],
      description: "Gets the name and other details of a folder using a folder's `folderID`.",
      operationId: 'getFolder',
      security: [{ oauthAuthCode: ['folder:read'] }],
    },
  })
  .delete('/v1/folders/:folderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteFolderParams,
    response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['folder'],
      description:
        "Deletes a folder with the specified `folderID`.\nDeleting a folder moves the user's content in the folder to the\n[Trash](https://www.canva.com/help/deleted-designs/) and content owned by\nother users is moved to the top level of the owner's\n[projects](https://www.canva.com/help/find-designs-and-folders/).",
      operationId: 'deleteFolder',
      security: [{ oauthAuthCode: ['folder:write'] }],
    },
  })
  .patch('/v1/folders/:folderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFolderParams,
    body: 'UpdateFolderRequest',
    response: {
      200: 'UpdateFolderResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['folder'],
      description:
        "Updates a folder's details using its `folderID`.\nCurrently, you can only update a folder's name.",
      operationId: 'updateFolder',
      security: [{ oauthAuthCode: ['folder:write'] }],
    },
  })
  .get('/v1/folders/:folderId/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listFolderItemsParams,
    query: V1Model.listFolderItemsQuery,
    response: {
      200: 'ListFolderItemsResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['folder'],
      description:
        "Lists the items in a folder, including each item's `type`.\n\nFolders can contain:\n\n- Other folders.\n- Designs, such as Instagram posts, Presentations, and Documents ([Canva Docs](https://www.canva.com/create/documents/)).\n- Image assets.\n- Brand templates. To include `brand_template` items in the response, you must explicitly specify it in the `item_types` parameter.\n\n  AVAILABILITY: Brand template items are only returned for users on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise). For more information, see [Brand templates](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/).\n\nCurrently, video assets are not returned in the response.",
      operationId: 'listFolderItems',
      security: [{ oauthAuthCode: ['folder:read'] }],
    },
  })
  .post('/v1/folders/move', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MoveFolderItemRequest',
    response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['folder'],
      description:
        'Moves an item to another folder. You must specify the folder ID of the destination folder, as well as the ID of the item you want to move.\n\nNOTE: In some situations, a single item can exist in multiple folders. If you attempt to move an item that exists in multiple folders, the API returns an `item_in_multiple_folders` error. In this case, you must use the Canva UI to move the item to another folder.',
      operationId: 'moveFolderItem',
      security: [
        { oauthClientCredentials: ['service:folder:write'] },
        { oauthAuthCode: ['folder:write'] },
      ],
    },
  })
  .post('/v1/folders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateFolderRequest',
    response: {
      200: 'CreateFolderResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['folder'],
      description:
        "Creates a folder in one of the following locations:\n\n- The top level of a Canva user's [projects](https://www.canva.com/help/find-designs-and-folders/) (using the ID `root`),\n- The user's Uploads folder (using the ID `uploads`),\n- Another folder (using the parent folder's ID).\n\nWhen a folder is successfully created, the\nendpoint returns its folder ID, along with other information.",
      operationId: 'createFolder',
      security: [{ oauthAuthCode: ['folder:write'] }],
    },
  })
  .post('/v1/image-generations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateImageGenerationJobRequest',
    response: {
      200: 'CreateImageGenerationJobResponse',
      400: 'Error',
      401: 'Error',
      402: 'Error',
      403: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['image_generation'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to generate an image from a plain-text prompt. When the image is generated, you can download it using the URL provided. The download URL is only valid for 24 hours.\n\nThe request requires a prompt and an idempotency key. Call this API with a user access token that has the `asset:write` scope.\n\nTo also save the generated image to the user's Canva account as an image asset, set `asset_upload` to `type: upload`. The job then returns the asset alongside the download URL. Saving the asset requires a user access token.\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of image generation jobs created with this API using the [Get image generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/get-image-generation-job/).\n\n</Note>",
      operationId: 'createImageGenerationJob',
      security: [
        { oauthClientCredentials: ['service:asset:write'] },
        { oauthAuthCode: ['asset:write'] },
      ],
    },
  })
  .get('/v1/image-generations/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getImageGenerationJobParams,
    response: {
      200: 'GetImageGenerationJobResponse',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['image_generation'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of an image generation job that was created using the [Create image generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/create-image-generation-job/). Only the app and user that created the job can get it.\n\nIf the job is successful, the job's `result` contains a download URL for the generated image. The download URL is only valid for 24 hours. If the job was created with `asset_upload` set to `type: upload`, the `result` also contains the image asset that the image was saved as. These jobs stay `in_progress` until the asset has finished importing, so the returned asset is ready to use.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
      operationId: 'getImageGenerationJob',
      security: [
        { oauthClientCredentials: ['service:asset:write'] },
        { oauthAuthCode: ['asset:write'] },
      ],
    },
  })
  .post('/v1/image-transformations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateImageTransformationJobRequest',
    response: {
      200: 'CreateImageTransformationJobResponse',
      400: 'Error',
      401: 'Error',
      402: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['image_transformation'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to apply one or more transformations to an image asset. A successful job produces a single new image asset with all of the requested transformations applied. The source asset isn't modified, and intermediate results aren't returned.\n\nThe request requires the ID of the source asset and at least one transformation. The source asset must be an image asset, such as one created using the [Asset upload APIs](https://www.canva.dev/docs/apps/rest-apis/reference/assets/).\n\nTransformations are applied in the order provided, with each one stacked on the result of the previous one.\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code. Polling for the result of a job using the [Get image transformation job API](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/) doesn't consume any of the allowance.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of image transformation jobs created with this API using the [Get image transformation job API](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/).\n\n</Note>",
      operationId: 'createImageTransformationJob',
      security: [{ oauthAuthCode: ['asset:read', 'asset:write'] }],
    },
  })
  .get('/v1/image-transformations/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getImageTransformationJobParams,
    response: {
      200: 'GetImageTransformationJobResponse',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['image_transformation'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of an image transformation job that was created using the [Create image transformation job API](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/create-image-transformation-job/).\n\nIf the job is successful, the job's `result` contains the new image asset produced by the transformations.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
      operationId: 'getImageTransformationJob',
      security: [{ oauthAuthCode: ['asset:read'] }],
    },
  })
  .post('/v1/merges', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDesignMergeJobRequest',
    response: {
      200: 'CreateDesignMergeJobResponse',
      400: 'Error',
      402: 'Error',
      403: 'Error',
      404: 'Error',
      413: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['merge'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to merge design pages by applying page operations (such as insert, move, or delete) to produce a new design or modify an existing one.\n\nWhen the job completes successfully, the job result includes metadata for the created or updated design.\n\n<Note>\n\nAt this stage, only a single operation per request is supported by default, and passing multiple operations will fail. Contact Canva to enable multi-operation mode for your app.\n\n</Note>\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of jobs created with this API using the [Get design merge job API](https://www.canva.dev/docs/apps/rest-apis/reference/merges/get-design-merge-job/).\n\n</Note>",
      operationId: 'createDesignMergeJob',
      security: [
        { oauthClientCredentials: ['service:design:content:write', 'service:design:meta:read'] },
        { oauthAuthCode: ['design:content:write', 'design:meta:read'] },
      ],
    },
  })
  .get('/v1/merges/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignMergeJobParams,
    response: { 200: 'GetDesignMergeJobResponse', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['merge'],
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of a design merge job that was created using the [Create design merge job API](https://www.canva.dev/docs/apps/rest-apis/reference/merges/create-design-merge-job/).\n\nIf the job is successful, the response includes the job status and a `result` object with metadata for the created or updated design.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
      operationId: 'getDesignMergeJob',
      security: [
        { oauthClientCredentials: ['service:design:meta:read'] },
        { oauthAuthCode: ['design:meta:read'] },
      ],
    },
  })
  .post('/v1/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.exchangeAccessTokenBody,
    response: {
      200: 'ExchangeAccessTokenResponse',
      400: 'Error',
      401: 'Error',
      429: 'Error',
      default: 'OauthError',
    },
    detail: {
      tags: ['oauth'],
      description:
        "This endpoint implements the OAuth 2.0 `token` endpoint. For more information, see [Authentication](https://www.canva.dev/docs/apps/rest-apis/authentication/).\n\nThe way you generate an access token depends on your app type:\n\n- **Public or private apps** act on behalf of a user, using the OAuth authorization code flow with Proof Key for Code Exchange (PKCE). To generate an access token, you provide either an authorization code or a refresh token. You must first [obtain user authorization and get an authorization code](https://www.canva.dev/docs/apps/rest-apis/authentication/#obtain-user-authorization).\n- **Service apps** act on behalf of the app itself, using the OAuth client credentials flow. To generate an access token, you authenticate with your app's client ID and client secret. No user authorization is required.\n\nAccess tokens may be up to 4 KB in size, and are only valid for a specified period of time. The expiry time (currently 4 hours) is shown in the endpoint response and is subject to change.\n\n**Endpoint authentication**\n\nRequests to this endpoint require authentication with your client ID and client secret, using _one_ of the following methods:\n\n- **Basic access authentication** (Recommended): For [basic access authentication](https://en.wikipedia.org/wiki/Basic_access_authentication), the `{credentials}` string must be a Base64 encoded value of `{client id}:{client secret}`.\n- **Body parameters**: Provide your app's credentials using the `client_id` and `client_secret` body parameters.\n\nThis endpoint can't be called from a user's web-browser client because it uses client authentication with client secrets. Requests must come from your app's backend, otherwise they'll be blocked by Canva's [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policy.\n\n**Generate an access token using an authorization code**\n\nOnly public or private apps can use this grant type.\n\nTo generate an access token with an authorization code, you must:\n\n- Set `grant_type` to `authorization_code`.\n- Provide the `code_verifier` value that you generated when creating the user authorization URL.\n- Provide the authorization code you received after the user authorized the app.\n\n**Generate an access token using a refresh token**\n\nOnly public or private apps can use this grant type.\n\nUsing the `refresh_token` value from a previous user token request, you can get a new access token with the same or smaller scope as the previous one, but with a refreshed expiry time. You will also receive a new refresh token that you can use to refresh the access token again.\n\nTo refresh an existing access token, you must:\n\n- Set `grant_type` to `refresh_token`.\n- Provide the `refresh_token` from a previous token request.\n\n**Generate an access token using client credentials**\n\nOnly service apps can use this grant type. The access token acts on behalf of the app itself, so it can only use [scopes for service apps](https://www.canva.dev/docs/apps/rest-apis/scopes/#scopes-for-service-apps).\n\nTo generate an access token using client credentials, you must:\n\n- Set `grant_type` to `client_credentials`.\n- Authenticate the request with your client ID and client secret, as described in **Endpoint authentication**.\n- Optionally, set `scope` to the scopes that the token needs. If you omit `scope`, the token is granted all the scopes that are enabled for your app in the Developer Portal.\n\nThe response doesn't include a refresh token. When the access token expires, generate a new one by making the same request again.",
      operationId: 'exchangeAccessToken',
      security: [{}, { basicAuth: [] }],
    },
  })
  .post('/v1/oauth/introspect', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.introspectTokenBody,
    response: { 200: 'IntrospectTokenResponse', 400: 'Error', 401: 'Error', default: 'OauthError' },
    detail: {
      tags: ['oauth'],
      description:
        "Introspect an access token to see whether it is valid and active. You can also verify some token properties, such as its claims, scopes, and validity times.\n\nRequests to this endpoint require authentication with your client ID and client secret, using _one_ of the following methods:\n\n- **Basic access authentication** (Recommended): For [basic access authentication](https://en.wikipedia.org/wiki/Basic_access_authentication), the `{credentials}` string must be a Base64 encoded value of `{client id}:{client secret}`.\n- **Body parameters**: Provide your app's credentials using the `client_id` and `client_secret` body parameters.\n\nThis endpoint can't be called from a user's web-browser client because it uses client authentication with client secrets. Requests must come from your app's backend, otherwise they'll be blocked by Canva's [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policy.",
      operationId: 'introspectToken',
      security: [{}, { basicAuth: [] }],
    },
  })
  .post('/v1/oauth/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.revokeTokensBody,
    response: { 200: 'RevokeTokensResponse', 400: 'Error', 401: 'Error', default: 'OauthError' },
    detail: {
      tags: ['oauth'],
      description:
        "Revoke an access token or a refresh token.\n\nIf you revoke a _refresh token_, be aware that:\n\n- The refresh token's lineage is also revoked. This means that access tokens created from that refresh token are also revoked.\n- The user's consent for your app is also revoked. This means that the user must go through the OAuth process again to use your app.\n\nRequests to this endpoint require authentication with your client ID and client secret, using _one_ of the following methods:\n\n- **Basic access authentication** (Recommended): For [basic access authentication](https://en.wikipedia.org/wiki/Basic_access_authentication), the `{credentials}` string must be a Base64 encoded value of `{client id}:{client secret}`.\n- **Body parameters**: Provide your app's credentials using the `client_id` and `client_secret` body parameters.\n\nThis endpoint can't be called from a user's web-browser client because it uses client authentication with client secrets. Requests must come from your app's backend, otherwise they'll be blocked by Canva's [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policy.",
      operationId: 'revokeTokens',
      security: [{}, { basicAuth: [] }],
    },
  })
  .get('/v1/oidc/jwks', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JsonWebKeySet', default: 'Error' },
    detail: {
      tags: ['oidc'],
      description:
        'Gets the JSON Web Key Set (public keys) for OIDC. These keys are used to verify JWTs in OpenID Connect flows.',
      operationId: 'getOidcJwks',
    },
  })
  .get('/v1/oidc/userinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserInfoResponse', 401: 'Error', default: 'Error' },
    detail: {
      tags: ['oidc'],
      description:
        'Fetches the current UserInfo claims for the authorized user. This is the same fields\nreturned by a id_token returns during authorization.\n\nThe claims returned depend on the granted scopes: `profile` claims (`name`, `given_name`,\n`family_name`) are only returned when the `profile` scope is granted, and `email` claims\n(`email`, `email_verified`) are only returned when the `email` scope is granted. The\n`openid` scope is always required.',
      operationId: 'userInfo',
      security: [
        { oauthAuthCode: ['openid', 'profile', 'email'] },
        { oauthAuthCode: ['openid', 'profile'] },
        { oauthAuthCode: ['openid', 'email'] },
      ],
    },
  })
  .post('/v1/resizes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDesignResizeJobRequest',
    response: {
      200: 'CreateDesignResizeJobResponse',
      400: 'Error',
      402: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'FeatureQuotaExceededError',
      default: 'Error',
    },
    detail: {
      tags: ['resize'],
      description:
        "<Availability>\n\nTo use this API, your app must act on behalf of a user that's on a Canva plan with premium features (such as Canva Pro).\n\nUsers on the Canva Free plan have access to a limited trial. For more information, see [Trial quotas](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#trial-quotas).\n\n</Availability>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints)\nto create a resized copy of a design. The new resized design is\nadded to the top level of the user's\n[projects](https://www.canva.com/help/find-designs-and-folders/) (`root` folder).\n\nTo resize a design into a new design, you can either:\n\n  - Use a preset design type.\n  - Set height and width dimensions for a custom design.\n\nNote the following behaviors and restrictions when resizing designs:\n- Designs can be resized to a maximum area of 25,000,000 pixels squared.\n- Resizing designs using the Canva REST APIs always creates a new design. In-place resizing is currently not available in the Canva REST APIs, but can be done in the Canva UI.\n- Resizing a multi-page design results in all pages of the design being resized. Resizing a section of a design is only available in the Canva UI.\n- [Canva docs](https://www.canva.com/create/documents/) and [emails](https://www.canva.com/emails/) can't be resized, and other design types can't be resized to a Canva doc or email.\n- Canva Code designs can't be resized, and other design types can't be resized to a Canva Code design.\n\n<Note>\nFor more information on the workflow for using asynchronous jobs,\nsee [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).\nYou can check the status and get the results of resize jobs created with this API using the\n[Get design resize job API](https://www.canva.dev/docs/apps/rest-apis/reference/resizes/get-design-resize-job/).\n</Note>",
      operationId: 'createDesignResizeJob',
      security: [
        { oauthClientCredentials: ['service:design:content:read', 'service:design:content:write'] },
        { oauthAuthCode: ['design:content:read', 'design:content:write'] },
      ],
    },
  })
  .get('/v1/resizes/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDesignResizeJobParams,
    response: { 200: 'GetDesignResizeJobResponse', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['resize'],
      description:
        "<Availability>\n\nTo use this API, your app must act on behalf of a user that's on a Canva plan with premium features (such as Canva Pro).\n\nUsers on the Canva Free plan have access to a limited trial. For more information, see [Trial quotas](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#trial-quotas).\n\n</Availability>\n\nGets the result of a design resize job that was created using the [Create design resize\njob API](https://www.canva.dev/docs/apps/rest-apis/reference/resizes/create-design-resize-job/).\n\nIf the job is successful, the response includes a summary of the new resized design, including its metadata.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status.\nFor more information on the workflow for using asynchronous jobs,\nsee [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
      operationId: 'getDesignResizeJob',
      security: [
        { oauthClientCredentials: ['service:design:content:read', 'service:design:content:write'] },
        { oauthAuthCode: ['design:content:read', 'design:content:write'] },
      ],
    },
  })
  .get('/v1/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UsersMeResponse', default: 'Error' },
    detail: {
      tags: ['user'],
      description:
        'Returns the User ID and Team ID of the user\naccount associated with the provided access token.',
      operationId: 'usersMe',
      security: [{ oauthAuthCode: [] }],
    },
  })
  .get('/v1/users/me/capabilities', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetUserCapabilitiesResponse', default: 'Error' },
    detail: {
      tags: ['user'],
      description:
        'Lists the API capabilities for the user account associated with the provided access token. For more information, see [Capabilities](https://www.canva.dev/docs/apps/rest-apis/capabilities/).',
      operationId: 'getUserCapabilities',
      security: [{ oauthAuthCode: ['profile:read'] }],
    },
  })
  .get('/v1/users/me/profile', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserProfileResponse', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['user'],
      description:
        'Currently, this returns the display name of the user account associated with the provided access token. More user information is expected to be included in the future.',
      operationId: 'getUserProfile',
      security: [{ oauthAuthCode: ['profile:read'] }],
    },
  })
