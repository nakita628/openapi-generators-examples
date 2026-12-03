import { t } from 'elysia'

export const AnalyticsDataLinkInterfaceSchema = t.Object(
  { initialization_vector: t.String(), url: t.String() },
  {
    description:
      'Interface LinkInterface Represents link with collected data and initialized vector for decryption.',
  },
)

export const AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\BulkSummaryInterface',
  },
)

export const AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema = t.Object(
  {
    error_code: t.Integer({ maximum: 9007199254740991, description: 'Error code' }),
    id: t.Integer({ maximum: 9007199254740991, description: 'Id' }),
    result_message: t.String({ description: 'Result message' }),
    status: t.Integer({ maximum: 9007199254740991, description: 'Operation status' }),
  },
  {
    description:
      "Getter Class OperationsStatusInterface Instead of OperationInterface this class don't provide all operation data and not responsive to set any data, just to get operation data without serialized_data and result_serialized_data",
  },
)

export const AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema = t.Object(
  {
    bulk_id: t.String({ description: 'Bulk uuid' }),
    description: t.String({ description: 'Bulk description' }),
    extension_attributes: t.Optional(AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema),
    operation_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of operations scheduled in scope of this bulk',
    }),
    operations_list: t.Array(AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema, {
      description: 'List of operation with statuses (short data).',
    }),
    start_time: t.String({ description: 'Bulk scheduled time' }),
    user_id: t.Integer({ maximum: 9007199254740991, description: 'User id' }),
  },
  {
    description:
      'Interface BulkStatusInterface Bulk summary data with list of operations items summary data.',
  },
)

export const AsynchronousOperationsDataOperationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\OperationInterface',
  },
)

export const AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema = t.Object(
  {
    bulk_uuid: t.String({ description: 'Bulk uuid' }),
    error_code: t.Integer({ maximum: 9007199254740991, description: 'Error code' }),
    extension_attributes: t.Optional(AsynchronousOperationsDataOperationExtensionInterfaceSchema),
    id: t.Integer({ maximum: 9007199254740991, description: 'Id' }),
    result_message: t.String({ description: 'Result message' }),
    result_serialized_data: t.String({ description: 'Serialized Data' }),
    serialized_data: t.String({ description: 'Data' }),
    status: t.Integer({ maximum: 9007199254740991, description: 'Operation status' }),
    topic_name: t.String({ description: 'Queue Topic' }),
  },
  { description: '' },
)

export const AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema = t.Object(
  {
    bulk_id: t.String({ description: 'Bulk uuid' }),
    description: t.String({ description: 'Bulk description' }),
    extension_attributes: t.Optional(AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema),
    operation_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of operations scheduled in scope of this bulk',
    }),
    operations_list: t.Array(AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema, {
      description: 'Operations list.',
    }),
    start_time: t.String({ description: 'Bulk scheduled time' }),
    user_id: t.Integer({ maximum: 9007199254740991, description: 'User id' }),
  },
  {
    description:
      'Interface BulkStatusInterface Bulk summary data with list of operations items full data.',
  },
)

export const BundleDataBundleOptionExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\BundleOptionInterface',
  },
)

export const BundleDataBundleOptionInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(BundleDataBundleOptionExtensionInterfaceSchema),
    option_id: t.Integer({ maximum: 9007199254740991, description: 'Bundle option id.' }),
    option_qty: t.Integer({ maximum: 9007199254740991, description: 'Bundle option quantity.' }),
    option_selections: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Bundle option selection ids.',
    }),
  },
  { description: 'Interface BundleOptionInterface' },
)

export const BundleDataLinkExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\LinkInterface' },
)

export const BundleDataLinkInterfaceSchema = t.Object(
  {
    can_change_quantity: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Whether quantity could be changed' }),
    ),
    extension_attributes: t.Optional(BundleDataLinkExtensionInterfaceSchema),
    id: t.Optional(t.String({ description: 'The identifier' })),
    is_default: t.Boolean({ description: 'Is default' }),
    option_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Option id' })),
    position: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Position' })),
    price: t.Number({ description: 'Price' }),
    price_type: t.Integer({ maximum: 9007199254740991, description: 'Price type' }),
    qty: t.Optional(t.Number({ description: 'Qty' })),
    sku: t.Optional(t.String({ description: 'Linked product sku' })),
  },
  { description: 'Interface LinkInterface' },
)

export const BundleDataOptionExtensionInterfaceSchema = t.Object(
  {},
  {
    description: 'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionInterface',
  },
)

export const BundleDataOptionInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(BundleDataOptionExtensionInterfaceSchema),
    option_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Option id' })),
    position: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Option position' })),
    product_links: t.Optional(
      t.Array(BundleDataLinkInterfaceSchema, { description: 'Product links' }),
    ),
    required: t.Optional(t.Boolean({ description: 'Is required option' })),
    sku: t.Optional(t.String({ description: 'Product sku' })),
    title: t.Optional(t.String({ description: 'Option title' })),
    type: t.Optional(t.String({ description: 'Input type' })),
  },
  { description: 'Interface OptionInterface' },
)

export const BundleDataOptionTypeExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionTypeInterface',
  },
)

export const BundleDataOptionTypeInterfaceSchema = t.Object(
  {
    code: t.String({ description: 'Type code' }),
    extension_attributes: t.Optional(BundleDataOptionTypeExtensionInterfaceSchema),
    label: t.String({ description: 'Type label' }),
  },
  { description: 'Interface OptionTypeInterface' },
)

export const CatalogDataBasePriceExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\BasePriceInterface',
  },
)

export const CatalogDataBasePriceInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogDataBasePriceExtensionInterfaceSchema),
    price: t.Number({ description: 'Price.' }),
    sku: t.String({ description: 'SKU.' }),
    store_id: t.Integer({ maximum: 9007199254740991, description: 'Store id.' }),
  },
  { description: 'Price interface.' },
)

export const FrameworkAttributeInterfaceSchema = t.Object(
  {
    attribute_code: t.String({ description: 'Attribute code' }),
    value: t.String({ description: 'Attribute value' }),
  },
  { description: 'Interface for custom attribute value.' },
)

export const CatalogDataEavAttributeExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\EavAttributeInterface',
  },
)

export const EavDataAttributeFrontendLabelInterfaceSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'Option label' })),
    store_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Store id' })),
  },
  { description: 'Interface AttributeFrontendLabelInterface' },
)

export const EavDataAttributeOptionLabelInterfaceSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'Option label' })),
    store_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Store id' })),
  },
  { description: 'Interface AttributeOptionLabelInterface' },
)

export const EavDataAttributeOptionInterfaceSchema = t.Object(
  {
    is_default: t.Optional(t.Boolean({ description: 'Default' })),
    label: t.String({ description: 'Option label' }),
    sort_order: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Option order' })),
    store_labels: t.Optional(
      t.Array(EavDataAttributeOptionLabelInterfaceSchema, {
        description: 'Option label for store scopes',
      }),
    ),
    value: t.String({ description: 'Option value' }),
  },
  { description: 'Created from:' },
)

export const EavDataAttributeValidationRuleInterfaceSchema = t.Object(
  {
    key: t.String({ description: 'Object key' }),
    value: t.String({ description: 'Object value' }),
  },
  { description: 'Interface AttributeValidationRuleInterface' },
)

export const CatalogDataCategoryAttributeInterfaceSchema = t.Object(
  {
    apply_to: t.Optional(t.Array(t.String(), { description: 'Apply to value for the element' })),
    attribute_code: t.String({ description: 'Code of the attribute.' }),
    attribute_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Id of the attribute.' }),
    ),
    backend_model: t.Optional(t.String({ description: 'Backend model' })),
    backend_type: t.Optional(t.String({ description: 'Backend type.' })),
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    default_frontend_label: t.Optional(
      t.String({ description: 'Frontend label for default store' }),
    ),
    default_value: t.Optional(t.String({ description: 'Default value for the element.' })),
    entity_type_id: t.String({ description: 'Entity type id' }),
    extension_attributes: t.Optional(CatalogDataEavAttributeExtensionInterfaceSchema),
    frontend_class: t.Optional(t.String({ description: 'Frontend class of attribute' })),
    frontend_input: t.String({ description: 'HTML for input element.' }),
    frontend_labels: t.Array(EavDataAttributeFrontendLabelInterfaceSchema, {
      description: 'Frontend label for each store',
    }),
    is_comparable: t.Optional(
      t.String({ description: 'The attribute can be compared on the frontend' }),
    ),
    is_filterable: t.Optional(t.Boolean({ description: 'It used in layered navigation' })),
    is_filterable_in_grid: t.Optional(
      t.Boolean({ description: 'It is filterable in catalog product grid' }),
    ),
    is_filterable_in_search: t.Optional(
      t.Boolean({ description: 'It is used in search results layered navigation' }),
    ),
    is_html_allowed_on_front: t.Optional(
      t.Boolean({ description: 'The HTML tags are allowed on the frontend' }),
    ),
    is_required: t.Boolean({ description: 'Attribute is required.' }),
    is_searchable: t.Optional(
      t.String({ description: 'The attribute can be used in Quick Search' }),
    ),
    is_unique: t.Optional(t.String({ description: 'This is a unique attribute' })),
    is_used_for_promo_rules: t.Optional(
      t.String({ description: 'The attribute can be used for promo rules' }),
    ),
    is_used_in_grid: t.Optional(t.Boolean({ description: 'It is used in catalog product grid' })),
    is_user_defined: t.Optional(
      t.Boolean({ description: 'Current attribute has been defined by a user.' }),
    ),
    is_visible: t.Optional(t.Boolean({ description: 'Attribute is visible on frontend.' })),
    is_visible_in_advanced_search: t.Optional(
      t.String({ description: 'The attribute can be used in Advanced Search' }),
    ),
    is_visible_in_grid: t.Optional(
      t.Boolean({ description: 'It is visible in catalog product grid' }),
    ),
    is_visible_on_front: t.Optional(
      t.String({ description: 'The attribute is visible on the frontend' }),
    ),
    is_wysiwyg_enabled: t.Optional(t.Boolean({ description: 'WYSIWYG flag' })),
    note: t.Optional(t.String({ description: 'The note attribute for the element.' })),
    options: t.Optional(
      t.Array(EavDataAttributeOptionInterfaceSchema, {
        description: 'Options of the attribute (key => value pairs for select)',
      }),
    ),
    position: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Position' })),
    scope: t.Optional(t.String({ description: 'Attribute scope' })),
    source_model: t.Optional(t.String({ description: 'Source model' })),
    used_for_sort_by: t.Optional(
      t.Boolean({ description: 'It is used for sorting in product listing' }),
    ),
    used_in_product_listing: t.Optional(
      t.String({ description: 'The attribute can be used in product listing' }),
    ),
    validation_rules: t.Optional(
      t.Array(EavDataAttributeValidationRuleInterfaceSchema, { description: 'Validation rules.' }),
    ),
  },
  { description: '' },
)

export const FrameworkFilterSchema = t.Object(
  {
    condition_type: t.Optional(t.String({ description: 'Condition type' })),
    field: t.String({ description: 'Field' }),
    value: t.String({ description: 'Value' }),
  },
  { description: 'Filter which can be used by any methods from service layer.' },
)

export const FrameworkSearchFilterGroupSchema = t.Object(
  {
    filters: t.Optional(
      t.Array(FrameworkFilterSchema, { description: 'A list of filters in this group' }),
    ),
  },
  { description: 'Groups two or more filters together using a logical OR' },
)

export const FrameworkSortOrderSchema = t.Object(
  {
    direction: t.String({ description: 'Sorting direction.' }),
    field: t.String({ description: 'Sorting field.' }),
  },
  { description: 'Data object for sort order.' },
)

export const FrameworkSearchCriteriaInterfaceSchema = t.Object(
  {
    current_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page.' }),
    ),
    filter_groups: t.Array(FrameworkSearchFilterGroupSchema, {
      description: 'A list of filter groups.',
    }),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Page size.' })),
    sort_orders: t.Optional(t.Array(FrameworkSortOrderSchema, { description: 'Sort order.' })),
  },
  { description: 'Search criteria interface.' },
)

export const CatalogDataCategoryAttributeSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CatalogDataCategoryAttributeInterfaceSchema, {
      description: 'Attributes list.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: '' },
)

export const CatalogDataCategoryExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryInterface',
  },
)

export const CatalogDataCategoryInterfaceSchema = t.Object(
  {
    available_sort_by: t.Optional(t.Array(t.String())),
    children: t.Optional(t.String()),
    created_at: t.Optional(t.String()),
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    extension_attributes: t.Optional(CatalogDataCategoryExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    include_in_menu: t.Optional(t.Boolean()),
    is_active: t.Optional(t.Boolean({ description: 'Whether category is active' })),
    level: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Category level' })),
    name: t.Optional(t.String({ description: 'Category name' })),
    parent_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Parent category ID' }),
    ),
    path: t.Optional(t.String()),
    position: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Category position' }),
    ),
    updated_at: t.Optional(t.String()),
  },
  { description: '' },
)

export const CatalogDataCategoryLinkExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryLinkInterface',
  },
)

export const CatalogDataCategoryLinkInterfaceSchema = t.Object(
  {
    category_id: t.String({ description: 'Category id' }),
    extension_attributes: t.Optional(CatalogDataCategoryLinkExtensionInterfaceSchema),
    position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const CatalogDataCategoryProductLinkExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryProductLinkInterface',
  },
)

export const CatalogDataCategoryProductLinkInterfaceSchema = t.Object(
  {
    category_id: t.String({ description: 'Category id' }),
    extension_attributes: t.Optional(CatalogDataCategoryProductLinkExtensionInterfaceSchema),
    position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sku: t.Optional(t.String()),
  },
  { description: '' },
)

export const CatalogDataCategorySearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CatalogDataCategoryInterfaceSchema, { description: 'Categories' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: '' },
)

export const CatalogDataCategoryTreeInterfaceSchema = t.Recursive((Self) =>
  t.Object(
    {
      children_data: t.Array(Self),
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      is_active: t.Boolean({ description: 'Whether category is active' }),
      level: t.Integer({ maximum: 9007199254740991, description: 'Category level' }),
      name: t.String({ description: 'Category name' }),
      parent_id: t.Integer({ maximum: 9007199254740991, description: 'Parent category ID' }),
      position: t.Integer({ maximum: 9007199254740991, description: 'Category position' }),
      product_count: t.Integer({ maximum: 9007199254740991, description: 'Product count' }),
    },
    { description: '' },
  ),
)

export const CatalogDataCostExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CostInterface' },
)

export const CatalogDataCostInterfaceSchema = t.Object(
  {
    cost: t.Number({ description: 'Cost value.' }),
    extension_attributes: t.Optional(CatalogDataCostExtensionInterfaceSchema),
    sku: t.String({ description: 'SKU.' }),
    store_id: t.Integer({ maximum: 9007199254740991, description: 'Store id.' }),
  },
  { description: 'Cost interface.' },
)

export const FrameworkDataImageContentInterfaceSchema = t.Object(
  {
    base64_encoded_data: t.String({ description: 'Media data (base64 encoded content)' }),
    name: t.String({ description: 'Image name' }),
    type: t.String({ description: 'MIME type' }),
  },
  { description: 'Image Content data interface' },
)

export const CatalogDataCustomOptionExtensionInterfaceSchema = t.Object(
  { file_info: t.Optional(FrameworkDataImageContentInterfaceSchema) },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CustomOptionInterface',
  },
)

export const CatalogDataCustomOptionInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogDataCustomOptionExtensionInterfaceSchema),
    option_id: t.String({ description: 'Option id' }),
    option_value: t.String({ description: 'Option value' }),
  },
  { description: 'Interface CustomOptionInterface' },
)

export const CatalogDataPriceUpdateResultExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface',
  },
)

export const CatalogDataPriceUpdateResultInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogDataPriceUpdateResultExtensionInterfaceSchema),
    message: t.String({
      description:
        'Error message, that contains description of error occurred during price update.',
    }),
    parameters: t.Array(t.String(), {
      description: 'Parameters, that could be displayed in error message placeholders.',
    }),
  },
  { description: 'Interface returned in case of incorrect price passed to efficient price API.' },
)

export const CatalogDataProductAttributeInterfaceSchema = t.Object(
  {
    apply_to: t.Optional(t.Array(t.String(), { description: 'Apply to value for the element' })),
    attribute_code: t.String({ description: 'Code of the attribute.' }),
    attribute_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Id of the attribute.' }),
    ),
    backend_model: t.Optional(t.String({ description: 'Backend model' })),
    backend_type: t.Optional(t.String({ description: 'Backend type.' })),
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    default_frontend_label: t.Optional(
      t.String({ description: 'Frontend label for default store' }),
    ),
    default_value: t.Optional(t.String({ description: 'Default value for the element.' })),
    entity_type_id: t.String({ description: 'Entity type id' }),
    extension_attributes: t.Optional(CatalogDataEavAttributeExtensionInterfaceSchema),
    frontend_class: t.Optional(t.String({ description: 'Frontend class of attribute' })),
    frontend_input: t.String({ description: 'HTML for input element.' }),
    frontend_labels: t.Array(EavDataAttributeFrontendLabelInterfaceSchema, {
      description: 'Frontend label for each store',
    }),
    is_comparable: t.Optional(
      t.String({ description: 'The attribute can be compared on the frontend' }),
    ),
    is_filterable: t.Optional(t.Boolean({ description: 'It used in layered navigation' })),
    is_filterable_in_grid: t.Optional(
      t.Boolean({ description: 'It is filterable in catalog product grid' }),
    ),
    is_filterable_in_search: t.Optional(
      t.Boolean({ description: 'It is used in search results layered navigation' }),
    ),
    is_html_allowed_on_front: t.Optional(
      t.Boolean({ description: 'The HTML tags are allowed on the frontend' }),
    ),
    is_required: t.Boolean({ description: 'Attribute is required.' }),
    is_searchable: t.Optional(
      t.String({ description: 'The attribute can be used in Quick Search' }),
    ),
    is_unique: t.Optional(t.String({ description: 'This is a unique attribute' })),
    is_used_for_promo_rules: t.Optional(
      t.String({ description: 'The attribute can be used for promo rules' }),
    ),
    is_used_in_grid: t.Optional(t.Boolean({ description: 'It is used in catalog product grid' })),
    is_user_defined: t.Optional(
      t.Boolean({ description: 'Current attribute has been defined by a user.' }),
    ),
    is_visible: t.Optional(t.Boolean({ description: 'Attribute is visible on frontend.' })),
    is_visible_in_advanced_search: t.Optional(
      t.String({ description: 'The attribute can be used in Advanced Search' }),
    ),
    is_visible_in_grid: t.Optional(
      t.Boolean({ description: 'It is visible in catalog product grid' }),
    ),
    is_visible_on_front: t.Optional(
      t.String({ description: 'The attribute is visible on the frontend' }),
    ),
    is_wysiwyg_enabled: t.Optional(t.Boolean({ description: 'WYSIWYG flag' })),
    note: t.Optional(t.String({ description: 'The note attribute for the element.' })),
    options: t.Optional(
      t.Array(EavDataAttributeOptionInterfaceSchema, {
        description: 'Options of the attribute (key => value pairs for select)',
      }),
    ),
    position: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Position' })),
    scope: t.Optional(t.String({ description: 'Attribute scope' })),
    source_model: t.Optional(t.String({ description: 'Source model' })),
    used_for_sort_by: t.Optional(
      t.Boolean({ description: 'It is used for sorting in product listing' }),
    ),
    used_in_product_listing: t.Optional(
      t.String({ description: 'The attribute can be used in product listing' }),
    ),
    validation_rules: t.Optional(
      t.Array(EavDataAttributeValidationRuleInterfaceSchema, { description: 'Validation rules.' }),
    ),
  },
  { description: '' },
)

export const FrameworkDataVideoContentInterfaceSchema = t.Object(
  {
    media_type: t.String({ description: 'MIME type' }),
    video_description: t.String({ description: 'Video Description' }),
    video_metadata: t.String({ description: 'Metadata' }),
    video_provider: t.String({ description: 'Provider' }),
    video_title: t.String({ description: 'Title' }),
    video_url: t.String({ description: 'Video URL' }),
  },
  { description: 'Video Content data interface' },
)

export const CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema = t.Object(
  { video_content: t.Optional(FrameworkDataVideoContentInterfaceSchema) },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeMediaGalleryEntryInterface',
  },
)

export const CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema = t.Object(
  {
    content: t.Optional(FrameworkDataImageContentInterfaceSchema),
    disabled: t.Boolean({ description: 'If gallery entry is hidden from product page' }),
    extension_attributes: t.Optional(
      CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema,
    ),
    file: t.Optional(t.String({ description: 'File path' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Gallery entry ID' })),
    label: t.String({ description: 'Gallery entry alternative text' }),
    media_type: t.String({ description: 'Media type' }),
    position: t.Integer({
      maximum: 9007199254740991,
      description: 'Gallery entry position (sort order)',
    }),
    types: t.Array(t.String(), {
      description: 'Gallery entry image types (thumbnail, image, small_image etc)',
    }),
  },
  { description: '' },
)

export const CatalogDataProductAttributeSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CatalogDataProductAttributeInterfaceSchema, { description: 'Attributes list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: '' },
)

export const CatalogDataProductAttributeTypeExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeTypeInterface',
  },
)

export const CatalogDataProductAttributeTypeInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogDataProductAttributeTypeExtensionInterfaceSchema),
    label: t.String({ description: 'Type label' }),
    value: t.String({ description: 'Value' }),
  },
  { description: '' },
)

export const CatalogDataProductCustomOptionExtensionInterfaceSchema = t.Object(
  { vertex_flex_field: t.Optional(t.String()) },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionInterface',
  },
)

export const CatalogDataProductCustomOptionValuesInterfaceSchema = t.Object(
  {
    option_type_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Option type id' }),
    ),
    price: t.Number({ description: 'Price' }),
    price_type: t.String({ description: 'Price type' }),
    sku: t.Optional(t.String({ description: 'Sku' })),
    sort_order: t.Integer({ maximum: 9007199254740991, description: 'Sort order' }),
    title: t.String({ description: 'Option title' }),
  },
  { description: '' },
)

export const CatalogDataProductCustomOptionInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogDataProductCustomOptionExtensionInterfaceSchema),
    file_extension: t.Optional(t.String()),
    image_size_x: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    image_size_y: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_require: t.Boolean({ description: 'Is require' }),
    max_characters: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    option_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Option id' })),
    price: t.Optional(t.Number({ description: 'Price' })),
    price_type: t.Optional(t.String({ description: 'Price type' })),
    product_sku: t.String({ description: 'Product SKU' }),
    sku: t.Optional(t.String({ description: 'Sku' })),
    sort_order: t.Integer({ maximum: 9007199254740991, description: 'Sort order' }),
    title: t.String({ description: 'Option title' }),
    type: t.String({ description: 'Option type' }),
    values: t.Optional(t.Array(CatalogDataProductCustomOptionValuesInterfaceSchema)),
  },
  { description: '' },
)

export const CatalogDataProductCustomOptionTypeExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionTypeInterface',
  },
)

export const CatalogDataProductCustomOptionTypeInterfaceSchema = t.Object(
  {
    code: t.String({ description: 'Option type code' }),
    extension_attributes: t.Optional(CatalogDataProductCustomOptionTypeExtensionInterfaceSchema),
    group: t.String({ description: 'Option type group' }),
    label: t.String({ description: 'Option type label' }),
  },
  { description: '' },
)

export const ConfigurableProductDataOptionExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionInterface',
  },
)

export const ConfigurableProductDataOptionValueExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionValueInterface',
  },
)

export const ConfigurableProductDataOptionValueInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(ConfigurableProductDataOptionValueExtensionInterfaceSchema),
    value_index: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Interface OptionValueInterface' },
)

export const ConfigurableProductDataOptionInterfaceSchema = t.Object(
  {
    attribute_id: t.Optional(t.String()),
    extension_attributes: t.Optional(ConfigurableProductDataOptionExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_use_default: t.Optional(t.Boolean()),
    label: t.Optional(t.String()),
    position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    product_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    values: t.Optional(t.Array(ConfigurableProductDataOptionValueInterfaceSchema)),
  },
  { description: 'Interface OptionInterface' },
)

export const DownloadableDataLinkExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\LinkInterface',
  },
)

export const DownloadableDataFileContentExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\File\\ContentInterface',
  },
)

export const DownloadableDataFileContentInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(DownloadableDataFileContentExtensionInterfaceSchema),
    file_data: t.String({ description: 'Data (base64 encoded content)' }),
    name: t.String({ description: 'File name' }),
  },
  { description: '' },
)

export const DownloadableDataLinkInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(DownloadableDataLinkExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Sample(or link) id' })),
    is_shareable: t.Integer({ maximum: 9007199254740991, description: 'Shareable status' }),
    link_file: t.Optional(t.String({ description: 'relative file path' })),
    link_file_content: t.Optional(DownloadableDataFileContentInterfaceSchema),
    link_type: t.String(),
    link_url: t.Optional(t.String({ description: "Link url or null when type is 'file'" })),
    number_of_downloads: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Of downloads per user' }),
    ),
    price: t.Number({ description: 'Price' }),
    sample_file: t.Optional(t.String({ description: 'relative file path' })),
    sample_file_content: t.Optional(DownloadableDataFileContentInterfaceSchema),
    sample_type: t.String(),
    sample_url: t.Optional(t.String({ description: 'file URL' })),
    sort_order: t.Integer({ maximum: 9007199254740991 }),
    title: t.Optional(t.String()),
  },
  { description: '' },
)

export const DownloadableDataSampleExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\SampleInterface',
  },
)

export const DownloadableDataSampleInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(DownloadableDataSampleExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Sample(or link) id' })),
    sample_file: t.Optional(t.String({ description: 'relative file path' })),
    sample_file_content: t.Optional(DownloadableDataFileContentInterfaceSchema),
    sample_type: t.String(),
    sample_url: t.Optional(t.String({ description: 'file URL' })),
    sort_order: t.Integer({ maximum: 9007199254740991, description: 'Order index for sample' }),
    title: t.String({ description: 'Title' }),
  },
  { description: '' },
)

export const GiftCardDataGiftcardAmountExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftcardAmountInterface',
  },
)

export const GiftCardDataGiftcardAmountInterfaceSchema = t.Object(
  {
    attribute_id: t.Integer({ maximum: 9007199254740991 }),
    extension_attributes: t.Optional(GiftCardDataGiftcardAmountExtensionInterfaceSchema),
    value: t.Number(),
    website_id: t.Integer({ maximum: 9007199254740991 }),
    website_value: t.Number(),
  },
  {
    description:
      'Interface GiftcardAmountInterface: this interface is used to serialize and deserialize EAV attribute giftcard_amounts',
  },
)

export const CatalogInventoryDataStockItemExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockItemInterface',
  },
)

export const CatalogInventoryDataStockItemInterfaceSchema = t.Object(
  {
    backorders: t.Integer({ maximum: 9007199254740991, description: 'Backorders status' }),
    enable_qty_increments: t.Boolean({ description: 'Whether Quantity Increments is enabled' }),
    extension_attributes: t.Optional(CatalogInventoryDataStockItemExtensionInterfaceSchema),
    is_decimal_divided: t.Boolean(),
    is_in_stock: t.Boolean({ description: 'Stock Availability' }),
    is_qty_decimal: t.Boolean(),
    item_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    low_stock_date: t.String(),
    manage_stock: t.Boolean({ description: 'Can Manage Stock' }),
    max_sale_qty: t.Number({ description: 'Maximum Qty Allowed in Shopping Cart data wrapper' }),
    min_qty: t.Number({ description: 'Minimal quantity available for item status in stock' }),
    min_sale_qty: t.Number({
      description: 'Minimum Qty Allowed in Shopping Cart or NULL when there is no limitation',
    }),
    notify_stock_qty: t.Number({ description: 'Notify for Quantity Below data wrapper' }),
    product_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    qty: t.Number(),
    qty_increments: t.Number({ description: 'Quantity Increments data wrapper' }),
    show_default_notification_message: t.Boolean(),
    stock_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Stock identifier' })),
    stock_status_changed_auto: t.Integer({ maximum: 9007199254740991 }),
    use_config_backorders: t.Boolean(),
    use_config_enable_qty_inc: t.Boolean(),
    use_config_manage_stock: t.Boolean(),
    use_config_max_sale_qty: t.Boolean(),
    use_config_min_qty: t.Boolean(),
    use_config_min_sale_qty: t.Integer({ maximum: 9007199254740991 }),
    use_config_notify_stock_qty: t.Boolean(),
    use_config_qty_increments: t.Boolean(),
  },
  { description: 'Interface StockItem' },
)

export const CatalogDataProductExtensionInterfaceSchema = t.Object(
  {
    bundle_product_options: t.Optional(t.Array(BundleDataOptionInterfaceSchema)),
    category_links: t.Optional(t.Array(CatalogDataCategoryLinkInterfaceSchema)),
    configurable_product_links: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    configurable_product_options: t.Optional(t.Array(ConfigurableProductDataOptionInterfaceSchema)),
    downloadable_product_links: t.Optional(t.Array(DownloadableDataLinkInterfaceSchema)),
    downloadable_product_samples: t.Optional(t.Array(DownloadableDataSampleInterfaceSchema)),
    giftcard_amounts: t.Optional(t.Array(GiftCardDataGiftcardAmountInterfaceSchema)),
    stock_item: t.Optional(CatalogInventoryDataStockItemInterfaceSchema),
    website_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductInterface',
  },
)

export const CatalogDataProductLinkExtensionInterfaceSchema = t.Object(
  { qty: t.Optional(t.Number()) },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkInterface',
  },
)

export const CatalogDataProductLinkInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogDataProductLinkExtensionInterfaceSchema),
    link_type: t.String({ description: 'Link type' }),
    linked_product_sku: t.String({ description: 'Linked product sku' }),
    linked_product_type: t.String({ description: 'Linked product type (simple, virtual, etc)' }),
    position: t.Integer({ maximum: 9007199254740991, description: 'Linked item position' }),
    sku: t.String({ description: 'SKU' }),
  },
  { description: '' },
)

export const CatalogDataProductTierPriceExtensionInterfaceSchema = t.Object(
  {
    percentage_value: t.Optional(t.Number()),
    website_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTierPriceInterface',
  },
)

export const CatalogDataProductTierPriceInterfaceSchema = t.Object(
  {
    customer_group_id: t.Integer({ maximum: 9007199254740991, description: 'Customer group id' }),
    extension_attributes: t.Optional(CatalogDataProductTierPriceExtensionInterfaceSchema),
    qty: t.Number({ description: 'Tier qty' }),
    value: t.Number({ description: 'Price value' }),
  },
  { description: '' },
)

export const CatalogDataProductInterfaceSchema = t.Object(
  {
    attribute_set_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Attribute set id' }),
    ),
    created_at: t.Optional(t.String({ description: 'Created date' })),
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    extension_attributes: t.Optional(CatalogDataProductExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id' })),
    media_gallery_entries: t.Optional(
      t.Array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema, {
        description: 'Media gallery entries',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name' })),
    options: t.Optional(
      t.Array(CatalogDataProductCustomOptionInterfaceSchema, {
        description: 'List of product options',
      }),
    ),
    price: t.Optional(t.Number({ description: 'Price' })),
    product_links: t.Optional(
      t.Array(CatalogDataProductLinkInterfaceSchema, { description: 'Product links info' }),
    ),
    sku: t.String({ description: 'Sku' }),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Status' })),
    tier_prices: t.Optional(
      t.Array(CatalogDataProductTierPriceInterfaceSchema, {
        description: 'List of product tier prices',
      }),
    ),
    type_id: t.Optional(t.String({ description: 'Type id' })),
    updated_at: t.Optional(t.String({ description: 'Updated date' })),
    visibility: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Visibility' })),
    weight: t.Optional(t.Number({ description: 'Weight' })),
  },
  { description: '' },
)

export const CatalogDataProductLinkAttributeExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkAttributeInterface',
  },
)

export const CatalogDataProductLinkAttributeInterfaceSchema = t.Object(
  {
    code: t.String({ description: 'Attribute code' }),
    extension_attributes: t.Optional(CatalogDataProductLinkAttributeExtensionInterfaceSchema),
    type: t.String({ description: 'Attribute type' }),
  },
  { description: '' },
)

export const CatalogDataProductLinkTypeExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkTypeInterface',
  },
)

export const CatalogDataProductLinkTypeInterfaceSchema = t.Object(
  {
    code: t.Integer({ maximum: 9007199254740991, description: 'Link type code' }),
    extension_attributes: t.Optional(CatalogDataProductLinkTypeExtensionInterfaceSchema),
    name: t.String({ description: 'Link type name' }),
  },
  { description: '' },
)

export const ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\ConfigurableItemOptionValueInterface',
  },
)

export const ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(
      ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema,
    ),
    option_id: t.String({ description: 'Option SKU' }),
    option_value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Item id' })),
  },
  { description: 'Interface ConfigurableItemOptionValueInterface' },
)

export const DownloadableDataDownloadableOptionInterfaceSchema = t.Object(
  {
    downloadable_links: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'The list of downloadable links',
    }),
  },
  { description: 'Downloadable Option' },
)

export const GiftCardDataGiftCardOptionExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftCardOptionInterface',
  },
)

export const GiftCardDataGiftCardOptionInterfaceSchema = t.Object(
  {
    custom_giftcard_amount: t.Optional(t.Number({ description: 'Gift card open amount value.' })),
    extension_attributes: t.Optional(GiftCardDataGiftCardOptionExtensionInterfaceSchema),
    giftcard_amount: t.String({ description: 'Gift card amount.' }),
    giftcard_message: t.Optional(t.String({ description: 'Giftcard message.' })),
    giftcard_recipient_email: t.String({ description: 'Gift card recipient email.' }),
    giftcard_recipient_name: t.String({ description: 'Gift card recipient name.' }),
    giftcard_sender_email: t.String({ description: 'Gift card sender email.' }),
    giftcard_sender_name: t.String({ description: 'Gift card sender name.' }),
  },
  { description: 'Interface GiftCardOptionInterface' },
)

export const CatalogDataProductOptionExtensionInterfaceSchema = t.Object(
  {
    bundle_options: t.Optional(t.Array(BundleDataBundleOptionInterfaceSchema)),
    configurable_item_options: t.Optional(
      t.Array(ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema),
    ),
    custom_options: t.Optional(t.Array(CatalogDataCustomOptionInterfaceSchema)),
    downloadable_option: t.Optional(DownloadableDataDownloadableOptionInterfaceSchema),
    giftcard_item_option: t.Optional(GiftCardDataGiftCardOptionInterfaceSchema),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductOptionInterface',
  },
)

export const CatalogDataProductOptionInterfaceSchema = t.Object(
  { extension_attributes: t.Optional(CatalogDataProductOptionExtensionInterfaceSchema) },
  { description: 'Product option interface' },
)

export const CatalogDataProductRenderButtonExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ButtonInterface',
  },
)

export const CatalogDataProductRenderButtonInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogDataProductRenderButtonExtensionInterfaceSchema),
    post_data: t.String({ description: 'Post data' }),
    required_options: t.Boolean({ description: 'Flag whether a product has options or not' }),
    url: t.String({ description: 'Url, needed to add product to cart' }),
  },
  {
    description:
      'Button interface. This interface represents all manner of product buttons: add to cart, add to compare, etc... The buttons describes by this interface should have interaction with backend',
  },
)

export const CatalogDataProductRenderExtensionInterfaceSchema = t.Object(
  {
    review_html: t.Optional(t.String()),
    wishlist_button: t.Optional(CatalogDataProductRenderButtonInterfaceSchema),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRenderInterface',
  },
)

export const CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\FormattedPriceInfoInterface',
  },
)

export const CatalogDataProductRenderFormattedPriceInfoInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(
      CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema,
    ),
    final_price: t.String({ description: 'Html with final price' }),
    max_price: t.String({ description: 'Max price of a product' }),
    max_regular_price: t.String({ description: 'Max regular price' }),
    minimal_price: t.String({ description: 'The minimal price of the product or variation' }),
    minimal_regular_price: t.String({ description: 'Minimal regular price' }),
    regular_price: t.String({
      description:
        'Price - is price of product without discounts and special price with taxes and fixed product tax',
    }),
    special_price: t.String({ description: 'Special price' }),
  },
  {
    description:
      'Formatted Price interface. Aggregate formatted html with price representations. E.g.: <span class="price">$9.00</span> Consider currency, rounding and html',
  },
)

export const CatalogDataProductRenderImageExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ImageInterface',
  },
)

export const CatalogDataProductRenderImageInterfaceSchema = t.Object(
  {
    code: t.String({ description: 'Image code' }),
    extension_attributes: t.Optional(CatalogDataProductRenderImageExtensionInterfaceSchema),
    height: t.Number({ description: 'Image height' }),
    label: t.String({ description: 'Image label' }),
    resized_height: t.Number({ description: 'Resize height' }),
    resized_width: t.Number({ description: 'Resize width' }),
    url: t.String({ description: 'Image url' }),
    width: t.Number({ description: 'Image width in px' }),
  },
  {
    description:
      'Product Render image interface. Represents physical characteristics of image, that can be used in product listing or product view',
  },
)

export const MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Msrp\\Api\\Data\\ProductRender\\MsrpPriceInfoInterface',
  },
)

export const MsrpDataProductRenderMsrpPriceInfoInterfaceSchema = t.Object(
  {
    explanation_message: t.String(),
    extension_attributes: t.Optional(MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema),
    is_applicable: t.String(),
    is_shown_price_on_gesture: t.String(),
    msrp_message: t.String(),
    msrp_price: t.String(),
  },
  { description: 'Price interface.' },
)

export const WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Weee\\Api\\Data\\ProductRender\\WeeeAdjustmentAttributeInterface',
  },
)

export const WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema = t.Object(
  {
    amount: t.String({ description: 'Weee attribute amount' }),
    amount_excl_tax: t.String({ description: 'Product amount exclude tax' }),
    attribute_code: t.String({ description: 'Weee attribute code' }),
    extension_attributes: WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema,
    tax_amount: t.String({ description: 'Tax which is calculated to fixed product tax attribute' }),
    tax_amount_incl_tax: t.String({ description: 'Tax amount of weee attribute' }),
  },
  { description: 'List of all weee attributes, their amounts, etc.., that product has' },
)

export const CatalogDataProductRenderPriceInfoExtensionInterfaceSchema = t.Recursive((Self) =>
  t.Object(
    {
      msrp: t.Optional(MsrpDataProductRenderMsrpPriceInfoInterfaceSchema),
      tax_adjustments: t.Optional(
        t.Object(
          {
            extension_attributes: t.Optional(Self),
            final_price: t.Number({ description: 'Final price' }),
            formatted_prices: CatalogDataProductRenderFormattedPriceInfoInterfaceSchema,
            max_price: t.Number({ description: 'Max price of a product' }),
            max_regular_price: t.Number({ description: 'Max regular price' }),
            minimal_price: t.Number(),
            minimal_regular_price: t.Number({ description: 'Minimal regular price' }),
            regular_price: t.Number({ description: 'Regular price' }),
            special_price: t.Number({ description: 'Special price' }),
          },
          { description: 'Price interface.' },
        ),
      ),
      weee_adjustment: t.Optional(t.String()),
      weee_attributes: t.Optional(
        t.Array(WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema),
      ),
    },
    {
      description:
        'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\PriceInfoInterface',
    },
  ),
)

export const CatalogDataProductRenderPriceInfoInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogDataProductRenderPriceInfoExtensionInterfaceSchema),
    final_price: t.Number({ description: 'Final price' }),
    formatted_prices: CatalogDataProductRenderFormattedPriceInfoInterfaceSchema,
    max_price: t.Number({ description: 'Max price of a product' }),
    max_regular_price: t.Number({ description: 'Max regular price' }),
    minimal_price: t.Number(),
    minimal_regular_price: t.Number({ description: 'Minimal regular price' }),
    regular_price: t.Number({ description: 'Regular price' }),
    special_price: t.Number({ description: 'Special price' }),
  },
  { description: 'Price interface.' },
)

export const CatalogDataProductRenderInterfaceSchema = t.Object(
  {
    add_to_cart_button: CatalogDataProductRenderButtonInterfaceSchema,
    add_to_compare_button: CatalogDataProductRenderButtonInterfaceSchema,
    currency_code: t.String({ description: 'Current or desired currency code to product' }),
    extension_attributes: CatalogDataProductRenderExtensionInterfaceSchema,
    id: t.Integer({ maximum: 9007199254740991, description: 'Product identifier' }),
    images: t.Array(CatalogDataProductRenderImageInterfaceSchema, {
      description: 'Enough information, that needed to render image on front',
    }),
    is_salable: t.String({ description: 'Information about product saleability (In Stock)' }),
    name: t.String({ description: 'Product name' }),
    price_info: CatalogDataProductRenderPriceInfoInterfaceSchema,
    store_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Information about current store id or requested store id',
    }),
    type: t.String({ description: 'Product type. Such as bundle, grouped, simple, etc...' }),
    url: t.String({ description: 'Product url' }),
  },
  {
    description:
      'Represents Data Object which holds enough information to render product This information is put into part as Add To Cart or Add to Compare Data or Price Data',
  },
)

export const CatalogDataProductRenderSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CatalogDataProductRenderInterfaceSchema, {
      description: 'List of products rendered information',
    }),
  },
  { description: 'Dto that holds render information about products' },
)

export const CatalogDataProductSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CatalogDataProductInterfaceSchema, { description: 'Attributes list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: '' },
)

export const CatalogDataProductTypeExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTypeInterface',
  },
)

export const CatalogDataProductTypeInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogDataProductTypeExtensionInterfaceSchema),
    label: t.String({ description: 'Product type label' }),
    name: t.String({ description: 'Product type code' }),
  },
  { description: 'Product type details' },
)

export const CatalogDataProductWebsiteLinkInterfaceSchema = t.Object(
  {
    sku: t.String(),
    website_id: t.Integer({ maximum: 9007199254740991, description: 'Website ids' }),
  },
  { description: '' },
)

export const CatalogDataSpecialPriceExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\SpecialPriceInterface',
  },
)

export const CatalogDataSpecialPriceInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogDataSpecialPriceExtensionInterfaceSchema),
    price: t.Number({ description: 'Product special price value.' }),
    price_from: t.String({ description: 'Start date for special price in Y-m-d H:i:s format.' }),
    price_to: t.String({ description: 'End date for special price in Y-m-d H:i:s format.' }),
    sku: t.String({ description: 'SKU of product, that contains special price value.' }),
    store_id: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of store, that contains special price value.',
    }),
  },
  {
    description:
      'Product Special Price Interface is used to encapsulate data that can be processed by efficient price API.',
  },
)

export const CatalogDataTierPriceExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\TierPriceInterface',
  },
)

export const CatalogDataTierPriceInterfaceSchema = t.Object(
  {
    customer_group: t.String({ description: 'Customer group.' }),
    extension_attributes: t.Optional(CatalogDataTierPriceExtensionInterfaceSchema),
    price: t.Number({ description: 'Tier price.' }),
    price_type: t.String({ description: 'Tier price type.' }),
    quantity: t.Number({ description: 'Quantity.' }),
    sku: t.String({ description: 'SKU.' }),
    website_id: t.Integer({ maximum: 9007199254740991, description: 'Website id.' }),
  },
  { description: 'Tier price interface.' },
)

export const FrameworkCriteriaInterfaceSchema = t.Recursive((Self) =>
  t.Object(
    {
      criteria_list: t.Array(Self, {
        description: 'Criteria objects added to current Composite Criteria',
      }),
      filters: t.Array(t.String(), { description: 'List of filters' }),
      limit: t.Array(t.String(), { description: 'Limit' }),
      mapper_interface_name: t.String({ description: 'Associated Mapper Interface name' }),
      orders: t.Array(t.String(), { description: 'Ordering criteria' }),
    },
    { description: 'Interface CriteriaInterface' },
  ),
)

export const CatalogInventoryStockItemCriteriaInterfaceSchema = t.Object(
  {
    criteria_list: t.Array(FrameworkCriteriaInterfaceSchema, {
      description: 'Criteria objects added to current Composite Criteria',
    }),
    filters: t.Array(t.String(), { description: 'List of filters' }),
    limit: t.Array(t.String(), { description: 'Limit' }),
    mapper_interface_name: t.String({ description: 'Associated Mapper Interface name' }),
    orders: t.Array(t.String(), { description: 'Ordering criteria' }),
  },
  { description: 'Interface StockItemCriteriaInterface' },
)

export const CatalogInventoryDataStockItemCollectionInterfaceSchema = t.Object(
  {
    items: t.Array(CatalogInventoryDataStockItemInterfaceSchema, { description: 'Items' }),
    search_criteria: CatalogInventoryStockItemCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface StockItemCollectionInterface' },
)

export const CatalogInventoryDataStockStatusExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockStatusInterface',
  },
)

export const CatalogInventoryDataStockStatusInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CatalogInventoryDataStockStatusExtensionInterfaceSchema),
    product_id: t.Integer({ maximum: 9007199254740991 }),
    qty: t.Integer({ maximum: 9007199254740991 }),
    stock_id: t.Integer({ maximum: 9007199254740991 }),
    stock_item: CatalogInventoryDataStockItemInterfaceSchema,
    stock_status: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Interface StockStatusInterface' },
)

export const CheckoutAgreementsDataAgreementExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\CheckoutAgreements\\Api\\Data\\AgreementInterface',
  },
)

export const CheckoutAgreementsDataAgreementInterfaceSchema = t.Object(
  {
    agreement_id: t.Integer({ maximum: 9007199254740991, description: 'Agreement ID.' }),
    checkbox_text: t.String({ description: 'Agreement checkbox text.' }),
    content: t.String({ description: 'Agreement content.' }),
    content_height: t.Optional(
      t.String({ description: 'Agreement content height. Otherwise, null.' }),
    ),
    extension_attributes: t.Optional(CheckoutAgreementsDataAgreementExtensionInterfaceSchema),
    is_active: t.Boolean({ description: 'Agreement status.' }),
    is_html: t.Boolean({ description: '* true - HTML. * false - plain text.' }),
    mode: t.Integer({ maximum: 9007199254740991, description: 'The agreement applied mode.' }),
    name: t.String({ description: 'Agreement name.' }),
  },
  { description: 'Interface AgreementInterface' },
)

export const CheckoutDataPaymentDetailsExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\PaymentDetailsInterface',
  },
)

export const QuoteDataPaymentMethodInterfaceSchema = t.Object(
  {
    code: t.String({ description: 'Payment method code' }),
    title: t.String({ description: 'Payment method title' }),
  },
  { description: 'Interface PaymentMethodInterface' },
)

export const NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema = t.Object(
  {
    base_cost_total: t.Number({ description: 'Total cost for quote in base currency.' }),
    base_original_price_incl_tax: t.Number({
      description: 'Original price with included tax for quote in base currency.',
    }),
    base_original_tax: t.Number({ description: 'Original tax amount for quote in base currency.' }),
    base_original_total: t.Number({ description: 'Original quote total in base currency.' }),
    base_to_quote_rate: t.Number({ description: 'Base currency to quote currency rate.' }),
    cost_total: t.Number({ description: 'Total cost for quote.' }),
    created_at: t.String({ description: 'The cart creation date and time.' }),
    customer_group: t.Integer({ maximum: 9007199254740991, description: 'Customer group id.' }),
    items_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of different items or products in the cart.',
    }),
    negotiated_price_type: t.Integer({
      maximum: 9007199254740991,
      description: 'Negotiable quote type.',
    }),
    negotiated_price_value: t.Number({ description: 'Negotiable price value for quote.' }),
    original_price_incl_tax: t.Number({
      description: 'Original price with included tax for quote.',
    }),
    original_tax: t.Number({ description: 'Original tax amount for quote.' }),
    original_total: t.Number({ description: 'Original quote total.' }),
    quote_status: t.String({ description: 'Negotiable quote status.' }),
    updated_at: t.String({ description: 'The cart last update date and time.' }),
  },
  { description: 'Extension attribute for quote totals model.' },
)

export const QuoteDataTotalsExtensionInterfaceSchema = t.Object(
  {
    base_customer_balance_amount: t.Optional(t.Number()),
    base_reward_currency_amount: t.Optional(t.Number()),
    coupon_label: t.Optional(t.String()),
    customer_balance_amount: t.Optional(t.Number()),
    negotiable_quote_totals: t.Optional(NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema),
    reward_currency_amount: t.Optional(t.Number()),
    reward_points_balance: t.Optional(t.Number()),
  },
  { description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsInterface' },
)

export const NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemTotalsInterface',
  },
)

export const NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema = t.Object(
  {
    base_cart_price: t.Number({ description: 'Cart price for quote item in base currency.' }),
    base_cart_price_incl_tax: t.Number({
      description: 'Cart price with included tax for quote item in base currency.',
    }),
    base_cart_tax: t.Number({
      description: 'Tax from catalog price for quote item in base currency.',
    }),
    base_catalog_price: t.Number({ description: 'Catalog price for quote item in base currency.' }),
    base_catalog_price_incl_tax: t.Number({
      description: 'Catalog price with included tax for quote item in base currency.',
    }),
    cart_price: t.Number({ description: 'Cart price for quote item.' }),
    cart_price_incl_tax: t.Number({ description: 'Cart price with included tax for quote item.' }),
    cart_tax: t.Number({ description: 'Tax from catalog price for quote item.' }),
    catalog_price: t.Number({ description: 'Catalog price for quote item.' }),
    catalog_price_incl_tax: t.Number({
      description: 'Catalog price with included tax for quote item.',
    }),
    cost: t.Number({ description: 'Cost for quote item.' }),
    extension_attributes: t.Optional(
      NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema,
    ),
  },
  { description: 'Extension attribute for quote item totals model.' },
)

export const QuoteDataTotalsItemExtensionInterfaceSchema = t.Object(
  {
    negotiable_quote_item_totals: t.Optional(
      NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema,
    ),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsItemInterface',
  },
)

export const QuoteDataTotalsItemInterfaceSchema = t.Object(
  {
    base_discount_amount: t.Optional(
      t.Number({ description: 'Discount amount in base currency. Otherwise, null.' }),
    ),
    base_price: t.Number({ description: 'Item price in base currency.' }),
    base_price_incl_tax: t.Optional(
      t.Number({ description: 'Price including tax in base currency. Otherwise, null.' }),
    ),
    base_row_total: t.Number({ description: 'Row total in base currency.' }),
    base_row_total_incl_tax: t.Optional(
      t.Number({ description: 'Row total including tax in base currency. Otherwise, null.' }),
    ),
    base_tax_amount: t.Optional(
      t.Number({ description: 'Tax amount in base currency. Otherwise, null.' }),
    ),
    discount_amount: t.Optional(
      t.Number({ description: 'Discount amount in quote currency. Otherwise, null.' }),
    ),
    discount_percent: t.Optional(t.Number({ description: 'Discount percent. Otherwise, null.' })),
    extension_attributes: t.Optional(QuoteDataTotalsItemExtensionInterfaceSchema),
    item_id: t.Integer({ maximum: 9007199254740991, description: 'Item id' }),
    name: t.Optional(t.String({ description: 'Product name. Otherwise, null.' })),
    options: t.String({ description: 'Item price in quote currency.' }),
    price: t.Number({ description: 'Item price in quote currency.' }),
    price_incl_tax: t.Optional(
      t.Number({ description: 'Price including tax in quote currency. Otherwise, null.' }),
    ),
    qty: t.Number({ description: 'Item quantity.' }),
    row_total: t.Number({ description: 'Row total in quote currency.' }),
    row_total_incl_tax: t.Optional(
      t.Number({ description: 'Row total including tax in quote currency. Otherwise, null.' }),
    ),
    row_total_with_discount: t.Optional(
      t.Number({ description: 'Row total with discount in quote currency. Otherwise, null.' }),
    ),
    tax_amount: t.Optional(
      t.Number({ description: 'Tax amount in quote currency. Otherwise, null.' }),
    ),
    tax_percent: t.Optional(t.Number({ description: 'Tax percent. Otherwise, null.' })),
    weee_tax_applied: t.String({ description: 'Item weee tax applied in quote currency.' }),
    weee_tax_applied_amount: t.Number({
      description: 'Item weee tax applied amount in quote currency.',
    }),
  },
  { description: 'Interface TotalsItemInterface' },
)

export const TaxDataGrandTotalRatesInterfaceSchema = t.Object(
  {
    percent: t.String({ description: 'Tax percentage value' }),
    title: t.String({ description: 'Rate title' }),
  },
  { description: 'Interface GrandTotalRatesInterface' },
)

export const TaxDataGrandTotalDetailsInterfaceSchema = t.Object(
  {
    amount: t.Number({ description: 'Tax amount value' }),
    group_id: t.Integer({ maximum: 9007199254740991, description: 'Group identifier' }),
    rates: t.Array(TaxDataGrandTotalRatesInterfaceSchema, { description: 'Tax rates info' }),
  },
  { description: 'Interface GrandTotalDetailsInterface' },
)

export const QuoteDataTotalSegmentExtensionInterfaceSchema = t.Object(
  {
    gift_cards: t.Optional(t.String()),
    gw_add_card: t.Optional(t.String()),
    gw_allow_gift_receipt: t.Optional(t.String()),
    gw_base_price: t.Optional(t.String()),
    gw_base_price_incl_tax: t.Optional(t.String()),
    gw_base_tax_amount: t.Optional(t.String()),
    gw_card_base_price: t.Optional(t.String()),
    gw_card_base_price_incl_tax: t.Optional(t.String()),
    gw_card_base_tax_amount: t.Optional(t.String()),
    gw_card_price: t.Optional(t.String()),
    gw_card_price_incl_tax: t.Optional(t.String()),
    gw_card_tax_amount: t.Optional(t.String()),
    gw_item_ids: t.Optional(t.Array(t.String())),
    gw_items_base_price: t.Optional(t.String()),
    gw_items_base_price_incl_tax: t.Optional(t.String()),
    gw_items_base_tax_amount: t.Optional(t.String()),
    gw_items_price: t.Optional(t.String()),
    gw_items_price_incl_tax: t.Optional(t.String()),
    gw_items_tax_amount: t.Optional(t.String()),
    gw_order_id: t.Optional(t.String()),
    gw_price: t.Optional(t.String()),
    gw_price_incl_tax: t.Optional(t.String()),
    gw_tax_amount: t.Optional(t.String()),
    tax_grandtotal_details: t.Optional(t.Array(TaxDataGrandTotalDetailsInterfaceSchema)),
    vertex_tax_calculation_messages: t.Optional(t.Array(t.String())),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalSegmentInterface',
  },
)

export const QuoteDataTotalSegmentInterfaceSchema = t.Object(
  {
    area: t.Optional(t.String({ description: 'Display area code.' })),
    code: t.String({ description: 'Code' }),
    extension_attributes: t.Optional(QuoteDataTotalSegmentExtensionInterfaceSchema),
    title: t.Optional(t.String({ description: 'Total title' })),
    value: t.Number({ description: 'Total value' }),
  },
  { description: 'Interface TotalsInterface' },
)

export const QuoteDataTotalsInterfaceSchema = t.Object(
  {
    base_currency_code: t.Optional(t.String({ description: 'Base currency code' })),
    base_discount_amount: t.Optional(t.Number({ description: 'Discount amount in base currency' })),
    base_grand_total: t.Optional(t.Number({ description: 'Grand total in base currency' })),
    base_shipping_amount: t.Optional(t.Number({ description: 'Shipping amount in base currency' })),
    base_shipping_discount_amount: t.Optional(
      t.Number({ description: 'Shipping discount amount in base currency' }),
    ),
    base_shipping_incl_tax: t.Optional(
      t.Number({ description: 'Shipping including tax in base currency' }),
    ),
    base_shipping_tax_amount: t.Optional(
      t.Number({ description: 'Shipping tax amount in base currency' }),
    ),
    base_subtotal: t.Optional(t.Number({ description: 'Subtotal in base currency' })),
    base_subtotal_incl_tax: t.Optional(
      t.Number({ description: 'Subtotal including tax in base currency' }),
    ),
    base_subtotal_with_discount: t.Optional(
      t.Number({ description: 'Subtotal in base currency with applied discount' }),
    ),
    base_tax_amount: t.Optional(t.Number({ description: 'Tax amount in base currency' })),
    coupon_code: t.Optional(t.String({ description: 'Applied coupon code' })),
    discount_amount: t.Optional(t.Number({ description: 'Discount amount in quote currency' })),
    extension_attributes: t.Optional(QuoteDataTotalsExtensionInterfaceSchema),
    grand_total: t.Optional(t.Number({ description: 'Grand total in quote currency' })),
    items: t.Optional(
      t.Array(QuoteDataTotalsItemInterfaceSchema, { description: 'Totals by items' }),
    ),
    items_qty: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Items qty' })),
    quote_currency_code: t.Optional(t.String({ description: 'Quote currency code' })),
    shipping_amount: t.Optional(t.Number({ description: 'Shipping amount in quote currency' })),
    shipping_discount_amount: t.Optional(
      t.Number({ description: 'Shipping discount amount in quote currency' }),
    ),
    shipping_incl_tax: t.Optional(
      t.Number({ description: 'Shipping including tax in quote currency' }),
    ),
    shipping_tax_amount: t.Optional(
      t.Number({ description: 'Shipping tax amount in quote currency' }),
    ),
    subtotal: t.Optional(t.Number({ description: 'Subtotal in quote currency' })),
    subtotal_incl_tax: t.Optional(
      t.Number({ description: 'Subtotal including tax in quote currency' }),
    ),
    subtotal_with_discount: t.Optional(
      t.Number({ description: 'Subtotal in quote currency with applied discount' }),
    ),
    tax_amount: t.Optional(t.Number({ description: 'Tax amount in quote currency' })),
    total_segments: t.Array(QuoteDataTotalSegmentInterfaceSchema, {
      description: 'Dynamically calculated totals',
    }),
    weee_tax_applied_amount: t.Number({
      description: 'Item weee tax applied amount in quote currency.',
    }),
  },
  { description: 'Interface TotalsInterface' },
)

export const CheckoutDataPaymentDetailsInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CheckoutDataPaymentDetailsExtensionInterfaceSchema),
    payment_methods: t.Array(QuoteDataPaymentMethodInterfaceSchema),
    totals: QuoteDataTotalsInterfaceSchema,
  },
  { description: 'Interface PaymentDetailsInterface' },
)

export const CheckoutDataShippingInformationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\ShippingInformationInterface',
  },
)

export const QuoteDataAddressExtensionInterfaceSchema = t.Object(
  {
    checkout_fields: t.Optional(t.Array(FrameworkAttributeInterfaceSchema)),
    gift_registry_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\AddressInterface',
  },
)

export const QuoteDataAddressInterfaceSchema = t.Object(
  {
    city: t.String({ description: 'City name' }),
    company: t.Optional(t.String({ description: 'Company' })),
    country_id: t.String({ description: 'Country id' }),
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    customer_address_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Customer address id' }),
    ),
    customer_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Customer id' })),
    email: t.String({ description: 'Billing/shipping email' }),
    extension_attributes: t.Optional(QuoteDataAddressExtensionInterfaceSchema),
    fax: t.Optional(t.String({ description: 'Fax number' })),
    firstname: t.String({ description: 'First name' }),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id' })),
    lastname: t.String({ description: 'Last name' }),
    middlename: t.Optional(t.String({ description: 'Middle name' })),
    postcode: t.String({ description: 'Postcode' }),
    prefix: t.Optional(t.String({ description: 'Prefix' })),
    region: t.String({ description: 'Region name' }),
    region_code: t.String({ description: 'Region code' }),
    region_id: t.Integer({ maximum: 9007199254740991, description: 'Region id' }),
    same_as_billing: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Same as billing flag' }),
    ),
    save_in_address_book: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Save in address book flag' }),
    ),
    street: t.Array(t.String(), { description: 'Street' }),
    suffix: t.Optional(t.String({ description: 'Suffix' })),
    telephone: t.String({ description: 'Telephone number' }),
    vat_id: t.Optional(t.String({ description: 'Vat id' })),
  },
  { description: 'Interface AddressInterface' },
)

export const CheckoutDataShippingInformationInterfaceSchema = t.Object(
  {
    billing_address: t.Optional(QuoteDataAddressInterfaceSchema),
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    extension_attributes: t.Optional(CheckoutDataShippingInformationExtensionInterfaceSchema),
    shipping_address: QuoteDataAddressInterfaceSchema,
    shipping_carrier_code: t.String({ description: 'Carrier code' }),
    shipping_method_code: t.String({ description: 'Shipping method code' }),
  },
  { description: 'Interface ShippingInformationInterface' },
)

export const CheckoutDataTotalsInformationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\TotalsInformationInterface',
  },
)

export const CheckoutDataTotalsInformationInterfaceSchema = t.Object(
  {
    address: QuoteDataAddressInterfaceSchema,
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    extension_attributes: t.Optional(CheckoutDataTotalsInformationExtensionInterfaceSchema),
    shipping_carrier_code: t.Optional(t.String({ description: 'Carrier code' })),
    shipping_method_code: t.Optional(t.String({ description: 'Shipping method code' })),
  },
  { description: 'Interface TotalsInformationInterface' },
)

export const CmsDataBlockInterfaceSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Active' })),
    content: t.Optional(t.String({ description: 'Content' })),
    creation_time: t.Optional(t.String({ description: 'Creation time' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID' })),
    identifier: t.String({ description: 'Identifier' }),
    title: t.Optional(t.String({ description: 'Title' })),
    update_time: t.Optional(t.String({ description: 'Update time' })),
  },
  { description: 'CMS block interface.' },
)

export const CmsDataBlockSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CmsDataBlockInterfaceSchema, { description: 'Blocks list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for cms block search results.' },
)

export const CmsDataPageInterfaceSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Active' })),
    content: t.Optional(t.String({ description: 'Content' })),
    content_heading: t.Optional(t.String({ description: 'Content heading' })),
    creation_time: t.Optional(t.String({ description: 'Creation time' })),
    custom_layout_update_xml: t.Optional(t.String({ description: 'Custom layout update xml' })),
    custom_root_template: t.Optional(t.String({ description: 'Custom root template' })),
    custom_theme: t.Optional(t.String({ description: 'Custom theme' })),
    custom_theme_from: t.Optional(t.String({ description: 'Custom theme from' })),
    custom_theme_to: t.Optional(t.String({ description: 'Custom theme to' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID' })),
    identifier: t.String({ description: 'Identifier' }),
    layout_update_xml: t.Optional(t.String({ description: 'Layout update xml' })),
    meta_description: t.Optional(t.String({ description: 'Meta description' })),
    meta_keywords: t.Optional(t.String({ description: 'Meta keywords' })),
    meta_title: t.Optional(t.String({ description: 'Meta title' })),
    page_layout: t.Optional(t.String({ description: 'Page layout' })),
    sort_order: t.Optional(t.String({ description: 'Sort order' })),
    title: t.Optional(t.String({ description: 'Title' })),
    update_time: t.Optional(t.String({ description: 'Update time' })),
  },
  { description: 'CMS page interface.' },
)

export const CmsDataPageSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CmsDataPageInterfaceSchema, { description: 'Pages list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for cms page search results.' },
)

export const CompanyCreditDataCreditBalanceOptionsInterfaceSchema = t.Object(
  {
    currency_base: t.String({ description: 'Currency base.' }),
    currency_display: t.String({ description: 'Currency display.' }),
    order_increment: t.String({ description: 'Order increment.' }),
    purchase_order: t.String({ description: 'Purchase order number.' }),
  },
  { description: 'Credit balance data transfer object interface.' },
)

export const CompanyCreditDataCreditDataInterfaceSchema = t.Object(
  {
    available_limit: t.Optional(t.Number({ description: 'Available Limit.' })),
    balance: t.Optional(t.Number({ description: 'Balance.' })),
    company_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Company id.' })),
    credit_limit: t.Optional(t.Number({ description: 'Credit Limit.' })),
    currency_code: t.Optional(t.String({ description: 'Currency Code.' })),
    exceed_limit: t.Boolean({ description: 'Exceed Limit.' }),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID.' })),
  },
  { description: 'Credit Data interface.' },
)

export const CompanyCreditDataCreditLimitExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\CompanyCredit\\Api\\Data\\CreditLimitInterface',
  },
)

export const CompanyCreditDataCreditLimitInterfaceSchema = t.Object(
  {
    available_limit: t.Optional(t.Number({ description: 'Available Limit.' })),
    balance: t.Optional(t.Number({ description: 'Balance.' })),
    company_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Company id.' })),
    credit_comment: t.Optional(
      t.String({ description: 'Credit comment for company credit history.' }),
    ),
    credit_limit: t.Optional(t.Number({ description: 'Credit Limit.' })),
    currency_code: t.Optional(t.String({ description: 'Currency Code.' })),
    exceed_limit: t.Boolean({ description: 'Exceed Limit.' }),
    extension_attributes: t.Optional(CompanyCreditDataCreditLimitExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID.' })),
  },
  { description: 'Credit Limit data transfer object interface.' },
)

export const CompanyCreditDataCreditLimitSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CompanyCreditDataCreditDataInterfaceSchema, {
      description: 'Credit Limit list.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for Credit Limit search results.' },
)

export const CompanyCreditDataHistoryDataInterfaceSchema = t.Object(
  {
    amount: t.Number({ description: 'Amount.' }),
    available_limit: t.Optional(t.Number({ description: 'Available limit.' })),
    balance: t.Number({ description: 'Outstanding balance.' }),
    comment: t.Optional(t.String({ description: 'Comment.' })),
    company_credit_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Company credit id.' }),
    ),
    credit_limit: t.Number({ description: 'Credit limit.' }),
    currency_credit: t.Optional(t.String({ description: 'Currency code of credit.' })),
    currency_operation: t.Optional(t.String({ description: 'Currency code of operation.' })),
    datetime: t.Optional(t.String({ description: 'Operation datetime.' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID.' })),
    purchase_order: t.Optional(t.String({ description: 'Purchase Order number.' })),
    rate: t.Number({ description: 'Currency rate between credit and operation currencies.' }),
    rate_credit: t.Optional(t.Number({ description: 'Rate between credit and base currencies.' })),
    type: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Type of operation.' })),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'User Id.' })),
    user_type: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'User type: integration, admin, customer.',
      }),
    ),
  },
  { description: 'History data transfer object interface.' },
)

export const CompanyCreditDataHistorySearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CompanyCreditDataHistoryDataInterfaceSchema, { description: 'History list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for History search results.' },
)

export const CompanyDataCompanyCustomerExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyCustomerInterface',
  },
)

export const CompanyDataCompanyCustomerInterfaceSchema = t.Object(
  {
    company_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Company ID.' })),
    customer_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Customer ID.' })),
    extension_attributes: t.Optional(CompanyDataCompanyCustomerExtensionInterfaceSchema),
    job_title: t.Optional(t.String({ description: 'Get job title.' })),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Customer status.' })),
    telephone: t.Optional(t.String({ description: 'Get telephone.' })),
  },
  { description: 'Extended customer custom attributes interface.' },
)

export const NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CompanyQuoteConfigInterface',
  },
)

export const NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema = t.Object(
  {
    company_id: t.Optional(t.String({ description: 'Company id' })),
    extension_attributes: t.Optional(NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema),
    is_quote_enabled: t.Boolean({ description: 'Quote enabled for company' }),
  },
  { description: 'Interface CompanyQuoteConfigInterface' },
)

export const CompanyDataCompanyExtensionInterfaceSchema = t.Object(
  {
    applicable_payment_method: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    available_payment_methods: t.Optional(t.String()),
    quote_config: t.Optional(NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema),
    use_config_settings: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyInterface',
  },
)

export const CompanyDataCompanyInterfaceSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'City.' })),
    comment: t.Optional(t.String({ description: 'Comment.' })),
    company_email: t.Optional(t.String({ description: 'Company email.' })),
    company_name: t.Optional(t.String({ description: 'Company name.' })),
    country_id: t.Optional(t.String({ description: 'Country.' })),
    customer_group_id: t.Integer({ maximum: 9007199254740991, description: 'Customer Group Id.' }),
    extension_attributes: t.Optional(CompanyDataCompanyExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id.' })),
    legal_name: t.Optional(t.String({ description: 'Legal name.' })),
    postcode: t.Optional(t.String({ description: 'Postcode.' })),
    region: t.Optional(t.String({ description: 'Region.' })),
    region_id: t.Optional(t.String({ description: 'Region Id.' })),
    reject_reason: t.String({ description: 'Reject Reason.' }),
    rejected_at: t.String({ description: 'Rejected at time.' }),
    reseller_id: t.Optional(t.String({ description: 'Reseller Id.' })),
    sales_representative_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Sales Representative Id.',
    }),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Status.' })),
    street: t.Array(t.String(), { description: 'Street.' }),
    super_user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Company admin customer id.',
    }),
    telephone: t.Optional(t.String({ description: 'Telephone.' })),
    vat_tax_id: t.Optional(t.String({ description: 'Vat tax id.' })),
  },
  { description: 'Interface for Company entity.' },
)

export const CompanyDataCompanyOrderExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyOrderInterface',
  },
)

export const CompanyDataCompanyOrderInterfaceSchema = t.Object(
  {
    company_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Company ID.' })),
    company_name: t.Optional(t.String({ description: 'Company name.' })),
    extension_attributes: t.Optional(CompanyDataCompanyOrderExtensionInterfaceSchema),
    order_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Order ID.' })),
  },
  {
    description:
      'Order company extension attributes interface. Adds new company attributes to orders.',
  },
)

export const CompanyDataCompanySearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CompanyDataCompanyInterfaceSchema, { description: 'Companies list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for company search results' },
)

export const CompanyDataHierarchyExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\HierarchyInterface',
  },
)

export const CompanyDataHierarchyInterfaceSchema = t.Object(
  {
    entity_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Entity ID.' })),
    entity_type: t.Optional(t.String({ description: 'Entity type.' })),
    extension_attributes: t.Optional(CompanyDataHierarchyExtensionInterfaceSchema),
    structure_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Structure ID.' }),
    ),
    structure_parent_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Structure parent ID.' }),
    ),
  },
  { description: 'Company hierarchy DTO interface for WebAPI.' },
)

export const CompanyDataPermissionInterfaceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id.' })),
    permission: t.String({ description: 'Permission.' }),
    resource_id: t.String({ description: 'Resource id.' }),
    role_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Role id.' })),
  },
  { description: 'Permission interface.' },
)

export const CompanyDataRoleExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\RoleInterface' },
)

export const CompanyDataRoleInterfaceSchema = t.Object(
  {
    company_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Company id.' })),
    extension_attributes: t.Optional(CompanyDataRoleExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Role id.' })),
    permissions: t.Array(CompanyDataPermissionInterfaceSchema, { description: 'Permissions.' }),
    role_name: t.Optional(t.String({ description: 'Role name.' })),
  },
  { description: 'Role data transfer object interface.' },
)

export const CompanyDataRoleSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CompanyDataRoleInterfaceSchema, { description: 'Roles list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for role search results.' },
)

export const CompanyDataTeamExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\TeamInterface' },
)

export const CompanyDataTeamInterfaceSchema = t.Object(
  {
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    description: t.Optional(t.String({ description: 'Description' })),
    extension_attributes: t.Optional(CompanyDataTeamExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID' })),
    name: t.Optional(t.String({ description: 'Name' })),
  },
  { description: 'Team interface' },
)

export const CompanyDataTeamSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CompanyDataTeamInterfaceSchema, { description: 'Teams list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for company team search results' },
)

export const CustomerDataAddressExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\AddressInterface',
  },
)

export const CustomerDataRegionExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\RegionInterface',
  },
)

export const CustomerDataRegionInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(CustomerDataRegionExtensionInterfaceSchema),
    region: t.String({ description: 'Region' }),
    region_code: t.String({ description: 'Region code' }),
    region_id: t.Integer({ maximum: 9007199254740991, description: 'Region id' }),
  },
  { description: 'Customer address region interface.' },
)

export const CustomerDataAddressInterfaceSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'City name' })),
    company: t.Optional(t.String({ description: 'Company' })),
    country_id: t.Optional(t.String({ description: 'Country code in ISO_3166-2 format' })),
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    customer_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Customer ID' })),
    default_billing: t.Optional(
      t.Boolean({ description: 'If this address is default billing address' }),
    ),
    default_shipping: t.Optional(
      t.Boolean({ description: 'If this address is default shipping address.' }),
    ),
    extension_attributes: t.Optional(CustomerDataAddressExtensionInterfaceSchema),
    fax: t.Optional(t.String({ description: 'Fax number' })),
    firstname: t.Optional(t.String({ description: 'First name' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID' })),
    lastname: t.Optional(t.String({ description: 'Last name' })),
    middlename: t.Optional(t.String({ description: 'Middle name' })),
    postcode: t.Optional(t.String({ description: 'Postcode' })),
    prefix: t.Optional(t.String({ description: 'Prefix' })),
    region: t.Optional(CustomerDataRegionInterfaceSchema),
    region_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Region ID' })),
    street: t.Optional(t.Array(t.String(), { description: 'Street' })),
    suffix: t.Optional(t.String({ description: 'Suffix' })),
    telephone: t.Optional(t.String({ description: 'Telephone number' })),
    vat_id: t.Optional(t.String({ description: 'Vat id' })),
  },
  { description: 'Customer address interface.' },
)

export const CustomerDataOptionInterfaceSchema = t.Recursive((Self) =>
  t.Object(
    {
      label: t.String({ description: 'Option label' }),
      options: t.Optional(t.Array(Self, { description: 'Nested options' })),
      value: t.Optional(t.String({ description: 'Option value' })),
    },
    { description: 'Option interface.' },
  ),
)

export const CustomerDataValidationRuleInterfaceSchema = t.Object(
  {
    name: t.String({ description: 'Validation rule name' }),
    value: t.String({ description: 'Validation rule value' }),
  },
  { description: 'Validation rule interface.' },
)

export const CustomerDataAttributeMetadataInterfaceSchema = t.Object(
  {
    attribute_code: t.String({ description: 'Code of the attribute.' }),
    backend_type: t.String({ description: 'Backend type.' }),
    data_model: t.String({ description: 'Data model for attribute.' }),
    frontend_class: t.String({
      description: 'Class which is used to display the attribute on frontend.',
    }),
    frontend_input: t.String({ description: 'HTML for input element.' }),
    frontend_label: t.String({ description: 'Label which supposed to be displayed on frontend.' }),
    input_filter: t.String({ description: 'Template used for input (e.g. "date")' }),
    is_filterable_in_grid: t.Optional(
      t.Boolean({ description: 'It is filterable in customer grid' }),
    ),
    is_searchable_in_grid: t.Optional(
      t.Boolean({ description: 'It is searchable in customer grid' }),
    ),
    is_used_in_grid: t.Optional(t.Boolean({ description: 'It is used in customer grid' })),
    is_visible_in_grid: t.Optional(t.Boolean({ description: 'It is visible in customer grid' })),
    multiline_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Of lines of the attribute value.',
    }),
    note: t.String({ description: 'The note attribute for the element.' }),
    options: t.Array(CustomerDataOptionInterfaceSchema, {
      description: 'Options of the attribute (key => value pairs for select)',
    }),
    required: t.Boolean({ description: 'Attribute is required.' }),
    sort_order: t.Integer({ maximum: 9007199254740991, description: 'Attributes sort order.' }),
    store_label: t.String({ description: 'Label of the store.' }),
    system: t.Boolean({ description: 'This is a system attribute.' }),
    user_defined: t.Boolean({ description: 'Current attribute has been defined by a user.' }),
    validation_rules: t.Array(CustomerDataValidationRuleInterfaceSchema, {
      description: 'Validation rules.',
    }),
    visible: t.Boolean({ description: 'Attribute is visible on frontend.' }),
  },
  { description: 'Customer attribute metadata interface.' },
)

export const CustomerDataCustomerExtensionInterfaceSchema = t.Object(
  {
    amazon_id: t.Optional(t.String()),
    company_attributes: t.Optional(CompanyDataCompanyCustomerInterfaceSchema),
    is_subscribed: t.Optional(t.Boolean()),
    vertex_customer_code: t.Optional(t.String()),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\CustomerInterface',
  },
)

export const CustomerDataCustomerInterfaceSchema = t.Object(
  {
    addresses: t.Optional(
      t.Array(CustomerDataAddressInterfaceSchema, { description: 'Customer addresses.' }),
    ),
    confirmation: t.Optional(t.String({ description: 'Confirmation' })),
    created_at: t.Optional(t.String({ description: 'Created at time' })),
    created_in: t.Optional(t.String({ description: 'Created in area' })),
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    default_billing: t.Optional(t.String({ description: 'Default billing address id' })),
    default_shipping: t.Optional(t.String({ description: 'Default shipping address id' })),
    disable_auto_group_change: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Disable auto group change flag.' }),
    ),
    dob: t.Optional(t.String({ description: 'Date of birth' })),
    email: t.String({ description: 'Email address' }),
    extension_attributes: t.Optional(CustomerDataCustomerExtensionInterfaceSchema),
    firstname: t.String({ description: 'First name' }),
    gender: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Gender' })),
    group_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Group id' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Customer id' })),
    lastname: t.String({ description: 'Last name' }),
    middlename: t.Optional(t.String({ description: 'Middle name' })),
    prefix: t.Optional(t.String({ description: 'Prefix' })),
    store_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Store id' })),
    suffix: t.Optional(t.String({ description: 'Suffix' })),
    taxvat: t.Optional(t.String({ description: 'Tax Vat' })),
    updated_at: t.Optional(t.String({ description: 'Updated at time' })),
    website_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Website id' })),
  },
  { description: 'Customer interface.' },
)

export const CustomerDataCustomerSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CustomerDataCustomerInterfaceSchema, { description: 'Customers list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for customer search results.' },
)

export const CustomerDataGroupExtensionInterfaceSchema = t.Object(
  {},
  {
    description: 'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\GroupInterface',
  },
)

export const CustomerDataGroupInterfaceSchema = t.Object(
  {
    code: t.String({ description: 'Code' }),
    extension_attributes: t.Optional(CustomerDataGroupExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id' })),
    tax_class_id: t.Integer({ maximum: 9007199254740991, description: 'Tax class id' }),
    tax_class_name: t.Optional(t.String({ description: 'Tax class name' })),
  },
  { description: 'Customer group interface.' },
)

export const CustomerDataGroupSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(CustomerDataGroupInterfaceSchema, { description: 'Customer groups list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for customer groups search results.' },
)

export const CustomerDataValidationResultsInterfaceSchema = t.Object(
  {
    messages: t.Array(t.String(), {
      description:
        'Error messages as array in case of validation failure, else return empty array.',
    }),
    valid: t.Boolean({ description: 'If the provided data is valid.' }),
  },
  { description: 'Validation results interface.' },
)

export const DirectoryDataCountryInformationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CountryInformationInterface',
  },
)

export const DirectoryDataRegionInformationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\RegionInformationInterface',
  },
)

export const DirectoryDataRegionInformationInterfaceSchema = t.Object(
  {
    code: t.String({ description: 'Region code' }),
    extension_attributes: t.Optional(DirectoryDataRegionInformationExtensionInterfaceSchema),
    id: t.String({ description: 'Region id' }),
    name: t.String({ description: 'Region name' }),
  },
  { description: 'Region Information interface.' },
)

export const DirectoryDataCountryInformationInterfaceSchema = t.Object(
  {
    available_regions: t.Optional(
      t.Array(DirectoryDataRegionInformationInterfaceSchema, {
        description: 'The available regions for the store.',
      }),
    ),
    extension_attributes: t.Optional(DirectoryDataCountryInformationExtensionInterfaceSchema),
    full_name_english: t.String({
      description: 'The country full name (in English) for the store.',
    }),
    full_name_locale: t.String({
      description: 'The country full name (in store locale) for the store.',
    }),
    id: t.String({ description: 'The country id for the store.' }),
    three_letter_abbreviation: t.String({
      description: 'The country 3 letter abbreviation for the store.',
    }),
    two_letter_abbreviation: t.String({
      description: 'The country 2 letter abbreviation for the store.',
    }),
  },
  { description: 'Country Information interface.' },
)

export const DirectoryDataCurrencyInformationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CurrencyInformationInterface',
  },
)

export const DirectoryDataExchangeRateExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\ExchangeRateInterface',
  },
)

export const DirectoryDataExchangeRateInterfaceSchema = t.Object(
  {
    currency_to: t.String({ description: 'The currency code associated with the exchange rate.' }),
    extension_attributes: t.Optional(DirectoryDataExchangeRateExtensionInterfaceSchema),
    rate: t.Number({
      description: "The exchange rate for the associated currency and the store's base currency.",
    }),
  },
  { description: 'Exchange Rate interface.' },
)

export const DirectoryDataCurrencyInformationInterfaceSchema = t.Object(
  {
    available_currency_codes: t.Array(t.String(), {
      description: 'The list of allowed currency codes for the store.',
    }),
    base_currency_code: t.String({ description: 'The base currency code for the store.' }),
    base_currency_symbol: t.String({
      description: 'The currency symbol of the base currency for the store.',
    }),
    default_display_currency_code: t.String({
      description: 'The default display currency code for the store.',
    }),
    default_display_currency_symbol: t.String({
      description: 'The currency symbol of the default display currency for the store.',
    }),
    exchange_rates: t.Array(DirectoryDataExchangeRateInterfaceSchema, {
      description: 'The list of exchange rate information for the store.',
    }),
    extension_attributes: t.Optional(DirectoryDataCurrencyInformationExtensionInterfaceSchema),
  },
  { description: 'Currency Information interface.' },
)

export const EavDataAttributeGroupExtensionInterfaceSchema = t.Object(
  { attribute_group_code: t.Optional(t.String()), sort_order: t.Optional(t.String()) },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeGroupInterface',
  },
)

export const EavDataAttributeGroupInterfaceSchema = t.Object(
  {
    attribute_group_id: t.Optional(t.String({ description: 'Id' })),
    attribute_group_name: t.Optional(t.String({ description: 'Name' })),
    attribute_set_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Attribute set id' }),
    ),
    extension_attributes: t.Optional(EavDataAttributeGroupExtensionInterfaceSchema),
  },
  { description: 'Interface AttributeGroupInterface' },
)

export const EavDataAttributeGroupSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(EavDataAttributeGroupInterfaceSchema, { description: 'Attribute sets list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface AttributeGroupSearchResultsInterface' },
)

export const EavDataAttributeSetExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeSetInterface',
  },
)

export const EavDataAttributeSetInterfaceSchema = t.Object(
  {
    attribute_set_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Attribute set ID' }),
    ),
    attribute_set_name: t.String({ description: 'Attribute set name' }),
    entity_type_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Attribute set entity type id' }),
    ),
    extension_attributes: t.Optional(EavDataAttributeSetExtensionInterfaceSchema),
    sort_order: t.Integer({
      maximum: 9007199254740991,
      description: 'Attribute set sort order index',
    }),
  },
  { description: 'Interface AttributeSetInterface' },
)

export const EavDataAttributeSetSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(EavDataAttributeSetInterfaceSchema, { description: 'Attribute sets list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface AttributeSetSearchResultsInterface' },
)

export const ErrorParametersItemSchema = t.Object(
  {
    fieldName: t.Optional(t.String({ description: 'Missing or invalid field name' })),
    fieldValue: t.Optional(t.String({ description: 'Incorrect field value' })),
    resources: t.Optional(t.String({ description: 'ACL resource' })),
  },
  { description: 'Error parameters item' },
)

export const ErrorParametersSchema = t.Array(ErrorParametersItemSchema, {
  description: 'Error parameters list',
})

export const ErrorErrorsItemSchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'Error message' })),
    parameters: t.Optional(ErrorParametersSchema),
  },
  { description: 'Error details' },
)

export const ErrorErrorsSchema = t.Array(ErrorErrorsItemSchema, { description: 'Errors list' })

export const ErrorResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Error code' })),
  errors: t.Optional(ErrorErrorsSchema),
  message: t.String({ description: 'Error message' }),
  parameters: t.Optional(ErrorParametersSchema),
  trace: t.Optional(t.String({ description: 'Stack trace' })),
})

export const FrameworkMetadataObjectInterfaceSchema = t.Object(
  { attribute_code: t.String({ description: 'Code of the attribute.' }) },
  { description: 'Provides metadata about an attribute.' },
)

export const FrameworkSearchAggregationValueInterfaceSchema = t.Object(
  {
    metrics: t.Array(t.String(), { description: 'Metrics' }),
    value: t.String({ description: 'Aggregation' }),
  },
  { description: 'Interface \\Magento\\Framework\\Api\\Search\\AggregationValueInterface' },
)

export const FrameworkSearchBucketInterfaceSchema = t.Object(
  {
    name: t.String({ description: 'Field name' }),
    values: t.Array(FrameworkSearchAggregationValueInterfaceSchema, {
      description: 'Field values',
    }),
  },
  { description: 'Facet Bucket' },
)

export const FrameworkSearchAggregationInterfaceSchema = t.Object(
  {
    bucket_names: t.Array(t.String(), { description: 'Document field names' }),
    buckets: t.Array(FrameworkSearchBucketInterfaceSchema, { description: 'All Document fields' }),
  },
  { description: 'Faceted data' },
)

export const FrameworkSearchDocumentInterfaceSchema = t.Object(
  {
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    id: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Interface \\Magento\\Framework\\Api\\Search\\DocumentInterface' },
)

export const FrameworkSearchSearchCriteriaInterfaceSchema = t.Object(
  {
    current_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page.' }),
    ),
    filter_groups: t.Array(FrameworkSearchFilterGroupSchema, {
      description: 'A list of filter groups.',
    }),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Page size.' })),
    request_name: t.String(),
    sort_orders: t.Optional(t.Array(FrameworkSortOrderSchema, { description: 'Sort order.' })),
  },
  { description: 'Interface SearchCriteriaInterface' },
)

export const FrameworkSearchSearchResultInterfaceSchema = t.Object(
  {
    aggregations: FrameworkSearchAggregationInterfaceSchema,
    items: t.Array(FrameworkSearchDocumentInterfaceSchema),
    search_criteria: FrameworkSearchSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface SearchResultInterface' },
)

export const GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCardAccount\\Api\\Data\\GiftCardAccountInterface',
  },
)

export const GiftCardAccountDataGiftCardAccountInterfaceSchema = t.Object(
  {
    base_gift_cards_amount: t.Number({ description: 'Cards amount in base currency' }),
    base_gift_cards_amount_used: t.Number({ description: 'Cards amount used in base currency' }),
    extension_attributes: t.Optional(GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema),
    gift_cards: t.Array(t.String(), { description: 'Cards codes' }),
    gift_cards_amount: t.Number({ description: 'Cards amount in quote currency' }),
    gift_cards_amount_used: t.Number({ description: 'Cards amount used in quote currency' }),
  },
  { description: 'Gift Card Account data' },
)

export const GiftCardAccountDataGiftCardInterfaceSchema = t.Object(
  {
    amount: t.Number({ description: 'Amount' }),
    base_amount: t.Number({ description: 'Base Amount' }),
    code: t.String({ description: 'Code' }),
    id: t.Integer({ maximum: 9007199254740991, description: 'Id' }),
  },
  { description: 'Gift Card data' },
)

export const GiftMessageDataMessageExtensionInterfaceSchema = t.Object(
  {
    entity_id: t.Optional(t.String()),
    entity_type: t.Optional(t.String()),
    wrapping_add_printed_card: t.Optional(t.Boolean()),
    wrapping_allow_gift_receipt: t.Optional(t.Boolean()),
    wrapping_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\GiftMessage\\Api\\Data\\MessageInterface',
  },
)

export const GiftMessageDataMessageInterfaceSchema = t.Object(
  {
    customer_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Customer ID. Otherwise, null.' }),
    ),
    extension_attributes: t.Optional(GiftMessageDataMessageExtensionInterfaceSchema),
    gift_message_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Gift message ID. Otherwise, null.' }),
    ),
    message: t.String({ description: 'Message text.' }),
    recipient: t.String({ description: 'Recipient name.' }),
    sender: t.String({ description: 'Sender name.' }),
  },
  { description: 'Interface MessageInterface' },
)

export const GiftWrappingDataWrappingExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\GiftWrapping\\Api\\Data\\WrappingInterface',
  },
)

export const GiftWrappingDataWrappingInterfaceSchema = t.Object(
  {
    base_currency_code: t.Optional(t.String()),
    base_price: t.Number(),
    design: t.String(),
    extension_attributes: t.Optional(GiftWrappingDataWrappingExtensionInterfaceSchema),
    image_base64_content: t.Optional(t.String()),
    image_name: t.Optional(t.String()),
    image_url: t.Optional(t.String({ description: 'Wrapping image URL.' })),
    status: t.Integer({ maximum: 9007199254740991 }),
    website_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    wrapping_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Interface WrappingInterface' },
)

export const GiftWrappingDataWrappingSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(GiftWrappingDataWrappingInterfaceSchema, { description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface WrappingSearchResultsInterface' },
)

export const NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\AttachmentContentInterface',
  },
)

export const NegotiableQuoteDataAttachmentContentInterfaceSchema = t.Object(
  {
    base64_encoded_data: t.String({ description: 'Media data (base64 encoded content).' }),
    extension_attributes: t.Optional(NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema),
    name: t.String({ description: 'File name.' }),
    type: t.String({ description: 'MIME type.' }),
  },
  { description: 'Attachment files content interface.' },
)

export const NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentAttachmentInterface',
  },
)

export const NegotiableQuoteDataCommentAttachmentInterfaceSchema = t.Object(
  {
    attachment_id: t.Integer({ maximum: 9007199254740991, description: 'Attachment ID.' }),
    comment_id: t.Integer({ maximum: 9007199254740991, description: 'Comment ID.' }),
    extension_attributes: t.Optional(NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema),
    file_name: t.String({ description: 'File name.' }),
    file_path: t.String({ description: 'File path.' }),
    file_type: t.String({ description: 'File type.' }),
  },
  { description: 'Interface for quote comment attachment.' },
)

export const NegotiableQuoteDataCommentExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentInterface',
  },
)

export const NegotiableQuoteDataCommentInterfaceSchema = t.Object(
  {
    attachments: t.Array(NegotiableQuoteDataCommentAttachmentInterfaceSchema, {
      description: 'Existing attachments.',
    }),
    comment: t.String({ description: 'Comment.' }),
    created_at: t.String({ description: 'Comment created at.' }),
    creator_id: t.Integer({ maximum: 9007199254740991, description: 'Comment creator ID.' }),
    creator_type: t.Integer({
      maximum: 9007199254740991,
      description: 'The comment creator type.',
    }),
    entity_id: t.Integer({ maximum: 9007199254740991, description: 'Comment ID.' }),
    extension_attributes: t.Optional(NegotiableQuoteDataCommentExtensionInterfaceSchema),
    is_decline: t.Integer({
      maximum: 9007199254740991,
      description: 'Is quote was declined by seller.',
    }),
    is_draft: t.Integer({ maximum: 9007199254740991, description: 'Is quote draft flag.' }),
    parent_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Negotiable quote ID, that this comment belongs to.',
    }),
  },
  { description: 'Interface CommentInterface' },
)

export const NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteInterface',
  },
)

export const NegotiableQuoteDataNegotiableQuoteInterfaceSchema = t.Object(
  {
    applied_rule_ids: t.String({ description: 'Quote rules.' }),
    base_negotiated_total_price: t.Optional(
      t.Number({ description: 'Quote negotiated total price in base currency.' }),
    ),
    base_original_total_price: t.Optional(
      t.Number({ description: 'Quote original total price in base currency.' }),
    ),
    creator_id: t.Integer({ maximum: 9007199254740991, description: 'Quote creator id.' }),
    creator_type: t.Integer({ maximum: 9007199254740991, description: 'Quote creator type.' }),
    deleted_sku: t.String({ description: 'Deleted products sku.' }),
    email_notification_status: t.Integer({
      maximum: 9007199254740991,
      description: 'Email notification status.',
    }),
    expiration_period: t.String({ description: 'Expiration period.' }),
    extension_attributes: t.Optional(NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema),
    has_unconfirmed_changes: t.Boolean({ description: 'Has unconfirmed changes.' }),
    is_address_draft: t.Boolean({ description: 'Is address draft.' }),
    is_customer_price_changed: t.Boolean({ description: 'Customer price changes.' }),
    is_regular_quote: t.Boolean({ description: 'Is regular quote.' }),
    is_shipping_tax_changed: t.Boolean({ description: 'Shipping tax changes.' }),
    negotiated_price_type: t.Integer({
      maximum: 9007199254740991,
      description: 'Negotiated price type.',
    }),
    negotiated_price_value: t.Number({ description: 'Negotiated price value.' }),
    negotiated_total_price: t.Optional(t.Number({ description: 'Quote negotiated total price.' })),
    notifications: t.Integer({ maximum: 9007199254740991, description: 'Quote notifications.' }),
    original_total_price: t.Optional(t.Number({ description: 'Quote original total price.' })),
    quote_id: t.Integer({ maximum: 9007199254740991, description: 'Negotiable quote ID.' }),
    quote_name: t.String({ description: 'Negotiable quote name.' }),
    shipping_price: t.Number({ description: 'Proposed shipping price.' }),
    status: t.String({ description: 'Negotiable quote status.' }),
  },
  { description: 'Interface NegotiableQuoteInterface' },
)

export const NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemInterface',
  },
)

export const NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(
      NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema,
    ),
    item_id: t.Integer({ maximum: 9007199254740991, description: 'Quote item id' }),
    original_discount_amount: t.Number({ description: 'Quote item original discount amount' }),
    original_price: t.Number({ description: 'Quote item original price' }),
    original_tax_amount: t.Number({ description: 'Quote item original tax amount' }),
  },
  { description: 'Interface CompanyQuoteConfigInterface' },
)

export const PaymentDataPaymentAdditionalInfoInterfaceSchema = t.Object(
  {
    key: t.String({ description: 'Object key' }),
    value: t.String({ description: 'Object value' }),
  },
  { description: 'Payment additional info interface.' },
)

export const QuoteDataShippingAssignmentExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingAssignmentInterface',
  },
)

export const QuoteDataCartItemExtensionInterfaceSchema = t.Object(
  { negotiable_quote_item: t.Optional(NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema) },
  {
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartItemInterface',
  },
)

export const QuoteDataProductOptionExtensionInterfaceSchema = t.Object(
  {
    bundle_options: t.Optional(t.Array(BundleDataBundleOptionInterfaceSchema)),
    configurable_item_options: t.Optional(
      t.Array(ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema),
    ),
    custom_options: t.Optional(t.Array(CatalogDataCustomOptionInterfaceSchema)),
    downloadable_option: t.Optional(DownloadableDataDownloadableOptionInterfaceSchema),
    giftcard_item_option: t.Optional(GiftCardDataGiftCardOptionInterfaceSchema),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ProductOptionInterface',
  },
)

export const QuoteDataProductOptionInterfaceSchema = t.Object(
  { extension_attributes: t.Optional(QuoteDataProductOptionExtensionInterfaceSchema) },
  { description: 'Product option interface' },
)

export const QuoteDataCartItemInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(QuoteDataCartItemExtensionInterfaceSchema),
    item_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Item ID. Otherwise, null.' }),
    ),
    name: t.Optional(t.String({ description: 'Product name. Otherwise, null.' })),
    price: t.Optional(t.Number({ description: 'Product price. Otherwise, null.' })),
    product_option: t.Optional(QuoteDataProductOptionInterfaceSchema),
    product_type: t.Optional(t.String({ description: 'Product type. Otherwise, null.' })),
    qty: t.Number({ description: 'Product quantity.' }),
    quote_id: t.String({ description: 'Quote id.' }),
    sku: t.Optional(t.String({ description: 'Product SKU. Otherwise, null.' })),
  },
  { description: 'Interface CartItemInterface' },
)

export const QuoteDataShippingExtensionInterfaceSchema = t.Object(
  {},
  {
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingInterface',
  },
)

export const QuoteDataShippingInterfaceSchema = t.Object(
  {
    address: QuoteDataAddressInterfaceSchema,
    extension_attributes: t.Optional(QuoteDataShippingExtensionInterfaceSchema),
    method: t.String({ description: 'Shipping method' }),
  },
  { description: 'Interface ShippingInterface' },
)

export const QuoteDataShippingAssignmentInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(QuoteDataShippingAssignmentExtensionInterfaceSchema),
    items: t.Array(QuoteDataCartItemInterfaceSchema),
    shipping: QuoteDataShippingInterfaceSchema,
  },
  { description: 'Interface ShippingAssignmentInterface' },
)

export const QuoteDataCartExtensionInterfaceSchema = t.Object(
  {
    amazon_order_reference_id: t.Optional(t.String()),
    negotiable_quote: t.Optional(NegotiableQuoteDataNegotiableQuoteInterfaceSchema),
    shipping_assignments: t.Optional(t.Array(QuoteDataShippingAssignmentInterfaceSchema)),
  },
  { description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartInterface' },
)

export const QuoteDataCurrencyExtensionInterfaceSchema = t.Object(
  {},
  {
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CurrencyInterface',
  },
)

export const QuoteDataCurrencyInterfaceSchema = t.Object(
  {
    base_currency_code: t.Optional(t.String({ description: 'Base currency code' })),
    base_to_global_rate: t.Optional(
      t.Number({ description: 'Base currency to global currency rate' }),
    ),
    base_to_quote_rate: t.Optional(
      t.Number({ description: 'Base currency to quote currency rate' }),
    ),
    extension_attributes: t.Optional(QuoteDataCurrencyExtensionInterfaceSchema),
    global_currency_code: t.Optional(t.String({ description: 'Global currency code' })),
    quote_currency_code: t.Optional(t.String({ description: 'Quote currency code' })),
    store_currency_code: t.Optional(t.String({ description: 'Store currency code' })),
    store_to_base_rate: t.Optional(
      t.Number({ description: 'Store currency to base currency rate' }),
    ),
    store_to_quote_rate: t.Optional(
      t.Number({ description: 'Store currency to quote currency rate' }),
    ),
  },
  { description: 'Interface CurrencyInterface' },
)

export const QuoteDataCartInterfaceSchema = t.Object(
  {
    billing_address: t.Optional(QuoteDataAddressInterfaceSchema),
    converted_at: t.Optional(
      t.String({ description: 'Cart conversion date and time. Otherwise, null.' }),
    ),
    created_at: t.Optional(
      t.String({ description: 'Cart creation date and time. Otherwise, null.' }),
    ),
    currency: t.Optional(QuoteDataCurrencyInterfaceSchema),
    customer: CustomerDataCustomerInterfaceSchema,
    customer_is_guest: t.Optional(
      t.Boolean({ description: 'For guest customers, false for logged in customers' }),
    ),
    customer_note: t.Optional(t.String({ description: 'Notice text' })),
    customer_note_notify: t.Optional(t.Boolean({ description: 'Customer notification flag' })),
    customer_tax_class_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Customer tax class ID.' }),
    ),
    extension_attributes: t.Optional(QuoteDataCartExtensionInterfaceSchema),
    id: t.Integer({ maximum: 9007199254740991, description: 'Cart/quote ID.' }),
    is_active: t.Optional(t.Boolean({ description: 'Active status flag value. Otherwise, null.' })),
    is_virtual: t.Optional(t.Boolean({ description: 'Virtual flag value. Otherwise, null.' })),
    items: t.Optional(
      t.Array(QuoteDataCartItemInterfaceSchema, {
        description: 'Array of items. Otherwise, null.',
      }),
    ),
    items_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of different items or products in the cart. Otherwise, null.',
      }),
    ),
    items_qty: t.Optional(
      t.Number({ description: 'Total quantity of all cart items. Otherwise, null.' }),
    ),
    orig_order_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Original order ID. Otherwise, null.' }),
    ),
    reserved_order_id: t.Optional(t.String({ description: 'Reserved order ID. Otherwise, null.' })),
    store_id: t.Integer({ maximum: 9007199254740991, description: 'Store identifier' }),
    updated_at: t.Optional(
      t.String({ description: 'Cart last update date and time. Otherwise, null.' }),
    ),
  },
  { description: 'Interface CartInterface' },
)

export const QuoteDataCartSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(QuoteDataCartInterfaceSchema, { description: 'Carts list.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface CartSearchResultsInterface' },
)

export const QuoteDataPaymentExtensionInterfaceSchema = t.Object(
  { agreement_ids: t.Optional(t.Array(t.String())) },
  {
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\PaymentInterface',
  },
)

export const QuoteDataPaymentInterfaceSchema = t.Object(
  {
    additional_data: t.Optional(t.Array(t.String(), { description: 'Payment additional details' })),
    extension_attributes: t.Optional(QuoteDataPaymentExtensionInterfaceSchema),
    method: t.String({ description: 'Payment method code' }),
    po_number: t.Optional(t.String({ description: 'Purchase order number' })),
  },
  { description: 'Interface PaymentInterface' },
)

export const QuoteDataShippingMethodExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingMethodInterface',
  },
)

export const QuoteDataShippingMethodInterfaceSchema = t.Object(
  {
    amount: t.Number({ description: 'Shipping amount in store currency.' }),
    available: t.Boolean({
      description: 'The value of the availability flag for the current shipping method.',
    }),
    base_amount: t.Number({ description: 'Shipping amount in base currency.' }),
    carrier_code: t.String({ description: 'Shipping carrier code.' }),
    carrier_title: t.Optional(
      t.String({ description: 'Shipping carrier title. Otherwise, null.' }),
    ),
    error_message: t.String({ description: 'Shipping Error message.' }),
    extension_attributes: t.Optional(QuoteDataShippingMethodExtensionInterfaceSchema),
    method_code: t.String({ description: 'Shipping method code.' }),
    method_title: t.Optional(t.String({ description: 'Shipping method title. Otherwise, null.' })),
    price_excl_tax: t.Number({ description: 'Shipping price excl tax.' }),
    price_incl_tax: t.Number({ description: 'Shipping price incl tax.' }),
  },
  { description: 'Interface ShippingMethodInterface' },
)

export const QuoteDataTotalsAdditionalDataExtensionInterfaceSchema = t.Object(
  { gift_messages: t.Optional(t.Array(GiftMessageDataMessageInterfaceSchema)) },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsAdditionalDataInterface',
  },
)

export const QuoteDataTotalsAdditionalDataInterfaceSchema = t.Object(
  {
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    extension_attributes: t.Optional(QuoteDataTotalsAdditionalDataExtensionInterfaceSchema),
  },
  { description: 'Additional data for totals collection.' },
)

export const RequisitionListDataRequisitionListExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListInterface',
  },
)

export const RequisitionListDataRequisitionListItemExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListItemInterface',
  },
)

export const RequisitionListDataRequisitionListItemInterfaceSchema = t.Object(
  {
    added_at: t.String({ description: 'Added_at value.' }),
    extension_attributes: t.Optional(
      RequisitionListDataRequisitionListItemExtensionInterfaceSchema,
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'Requisition List ID.' }),
    options: t.Array(t.String(), { description: 'Requisition list item options.' }),
    qty: t.Number({ description: 'Product Qty.' }),
    requisition_list_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Requisition List ID.',
    }),
    sku: t.String({ description: 'Product SKU.' }),
    store_id: t.Integer({ maximum: 9007199254740991, description: 'Store ID.' }),
  },
  { description: 'Interface RequisitionListItemInterface' },
)

export const RequisitionListDataRequisitionListInterfaceSchema = t.Object(
  {
    customer_id: t.Integer({ maximum: 9007199254740991, description: 'Customer ID' }),
    description: t.String({ description: 'Requisition List Description' }),
    extension_attributes: t.Optional(RequisitionListDataRequisitionListExtensionInterfaceSchema),
    id: t.Integer({ maximum: 9007199254740991, description: 'Requisition List ID' }),
    items: t.Array(RequisitionListDataRequisitionListItemInterfaceSchema, {
      description: 'Requisition List Items',
    }),
    name: t.String({ description: 'Requisition List Name' }),
    updated_at: t.String({ description: 'Requisition List Update Time' }),
  },
  { description: 'Interface RequisitionListInterface' },
)

export const RmaDataCommentExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\CommentInterface' },
)

export const RmaDataCommentInterfaceSchema = t.Object(
  {
    admin: t.Boolean({ description: 'Is_admin' }),
    comment: t.String({ description: 'Comment' }),
    created_at: t.String({ description: 'Created_at' }),
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    customer_notified: t.Boolean({ description: 'Is_customer_notified' }),
    entity_id: t.Integer({ maximum: 9007199254740991, description: 'Entity_id' }),
    extension_attributes: t.Optional(RmaDataCommentExtensionInterfaceSchema),
    rma_entity_id: t.Integer({ maximum: 9007199254740991, description: 'Rma Id' }),
    status: t.String({ description: 'Status' }),
    visible_on_front: t.Boolean({ description: 'Is_visible_on_front' }),
  },
  { description: 'Interface CommentInterface' },
)

export const RmaDataCommentSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(RmaDataCommentInterfaceSchema, { description: 'Rma Status History list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface CommentSearchResultInterface' },
)

export const RmaDataItemExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\ItemInterface' },
)

export const RmaDataItemInterfaceSchema = t.Object(
  {
    condition: t.String({ description: 'Condition' }),
    entity_id: t.Integer({ maximum: 9007199254740991, description: 'Id' }),
    extension_attributes: t.Optional(RmaDataItemExtensionInterfaceSchema),
    order_item_id: t.Integer({ maximum: 9007199254740991, description: 'Order_item_id' }),
    qty_approved: t.Integer({ maximum: 9007199254740991, description: 'Qty_approved' }),
    qty_authorized: t.Integer({ maximum: 9007199254740991, description: 'Qty_authorized' }),
    qty_requested: t.Integer({ maximum: 9007199254740991, description: 'Qty_requested' }),
    qty_returned: t.Integer({ maximum: 9007199254740991, description: 'Qty_returned' }),
    reason: t.String({ description: 'Reason' }),
    resolution: t.String({ description: 'Resolution' }),
    rma_entity_id: t.Integer({ maximum: 9007199254740991, description: 'RMA id' }),
    status: t.String({ description: 'Status' }),
  },
  { description: 'Interface CategoryInterface' },
)

export const RmaDataRmaExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\RmaInterface' },
)

export const RmaDataTrackExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\TrackInterface' },
)

export const RmaDataTrackInterfaceSchema = t.Object(
  {
    carrier_code: t.String({ description: 'Carrier code' }),
    carrier_title: t.String({ description: 'Carrier title' }),
    entity_id: t.Integer({ maximum: 9007199254740991, description: 'Entity id' }),
    extension_attributes: t.Optional(RmaDataTrackExtensionInterfaceSchema),
    rma_entity_id: t.Integer({ maximum: 9007199254740991, description: 'Rma entity id' }),
    track_number: t.String({ description: 'Track number' }),
  },
  { description: 'Interface TrackInterface' },
)

export const RmaDataRmaInterfaceSchema = t.Object(
  {
    comments: t.Array(RmaDataCommentInterfaceSchema, { description: 'Comments list' }),
    custom_attributes: t.Optional(
      t.Array(FrameworkAttributeInterfaceSchema, { description: 'Custom attributes values.' }),
    ),
    customer_custom_email: t.String({ description: 'Customer_custom_email' }),
    customer_id: t.Integer({ maximum: 9007199254740991, description: 'Customer_id' }),
    date_requested: t.String({ description: 'Date_requested' }),
    entity_id: t.Integer({ maximum: 9007199254740991, description: 'Entity_id' }),
    extension_attributes: t.Optional(RmaDataRmaExtensionInterfaceSchema),
    increment_id: t.String({ description: 'Entity_id' }),
    items: t.Array(RmaDataItemInterfaceSchema, { description: 'Items' }),
    order_id: t.Integer({ maximum: 9007199254740991, description: 'Order_id' }),
    order_increment_id: t.String({ description: 'Order_increment_id' }),
    status: t.String({ description: 'Status' }),
    store_id: t.Integer({ maximum: 9007199254740991, description: 'Store_id' }),
    tracks: t.Array(RmaDataTrackInterfaceSchema, { description: 'Tracks list' }),
  },
  { description: 'Interface RmaInterface' },
)

export const RmaDataRmaSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(RmaDataRmaInterfaceSchema, { description: 'Rma list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface RmaSearchResultInterface' },
)

export const RmaDataTrackSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(RmaDataTrackInterfaceSchema, { description: 'Rma list' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface TrackSearchResultInterface' },
)

export const SalesDataCreditmemoCommentCreationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentCreationInterface',
  },
)

export const SalesDataCreditmemoCommentCreationInterfaceSchema = t.Object(
  {
    comment: t.String({ description: 'Comment.' }),
    extension_attributes: t.Optional(SalesDataCreditmemoCommentCreationExtensionInterfaceSchema),
    is_visible_on_front: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-visible-on-storefront flag value.',
    }),
  },
  { description: 'Interface CreditmemoCommentCreationInterface' },
)

export const SalesDataCreditmemoCommentExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentInterface',
  },
)

export const SalesDataCreditmemoCommentInterfaceSchema = t.Object(
  {
    comment: t.String({ description: 'Comment.' }),
    created_at: t.Optional(t.String({ description: 'Created-at timestamp.' })),
    entity_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Credit memo ID.' })),
    extension_attributes: t.Optional(SalesDataCreditmemoCommentExtensionInterfaceSchema),
    is_customer_notified: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-customer-notified flag value.',
    }),
    is_visible_on_front: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-visible-on-storefront flag value.',
    }),
    parent_id: t.Integer({ maximum: 9007199254740991, description: 'Parent ID.' }),
  },
  {
    description:
      'Credit memo comment interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  },
)

export const SalesDataCreditmemoCommentSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesDataCreditmemoCommentInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  {
    description:
      'Credit memo comment search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  },
)

export const SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema = t.Object(
  { return_to_stock_items: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))) },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCreationArgumentsInterface',
  },
)

export const SalesDataCreditmemoCreationArgumentsInterfaceSchema = t.Object(
  {
    adjustment_negative: t.Optional(t.Number({ description: 'Credit memo negative adjustment.' })),
    adjustment_positive: t.Optional(t.Number({ description: 'Credit memo positive adjustment.' })),
    extension_attributes: t.Optional(SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema),
    shipping_amount: t.Optional(t.Number({ description: 'Credit memo shipping amount.' })),
  },
  { description: 'Interface CreditmemoCreationArgumentsInterface' },
)

export const SalesDataCreditmemoExtensionInterfaceSchema = t.Object(
  {
    base_customer_balance_amount: t.Optional(t.Number()),
    base_gift_cards_amount: t.Optional(t.Number()),
    customer_balance_amount: t.Optional(t.Number()),
    gift_cards_amount: t.Optional(t.Number()),
    gw_base_price: t.Optional(t.String()),
    gw_base_tax_amount: t.Optional(t.String()),
    gw_card_base_price: t.Optional(t.String()),
    gw_card_base_tax_amount: t.Optional(t.String()),
    gw_card_price: t.Optional(t.String()),
    gw_card_tax_amount: t.Optional(t.String()),
    gw_items_base_price: t.Optional(t.String()),
    gw_items_base_tax_amount: t.Optional(t.String()),
    gw_items_price: t.Optional(t.String()),
    gw_items_tax_amount: t.Optional(t.String()),
    gw_price: t.Optional(t.String()),
    gw_tax_amount: t.Optional(t.String()),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoInterface',
  },
)

export const SalesDataCreditmemoItemExtensionInterfaceSchema = t.Object(
  {
    invoice_text_codes: t.Optional(t.Array(t.String())),
    tax_codes: t.Optional(t.Array(t.String())),
    vertex_tax_codes: t.Optional(t.Array(t.String())),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemInterface',
  },
)

export const SalesDataCreditmemoItemInterfaceSchema = t.Object(
  {
    additional_data: t.Optional(t.String({ description: 'Additional data.' })),
    base_cost: t.Number({ description: 'The base cost for a credit memo item.' }),
    base_discount_amount: t.Optional(
      t.Number({ description: 'The base discount amount for a credit memo item.' }),
    ),
    base_discount_tax_compensation_amount: t.Optional(
      t.Number({
        description: 'The base discount tax compensation amount for a credit memo item.',
      }),
    ),
    base_price: t.Number({ description: 'The base price for a credit memo item.' }),
    base_price_incl_tax: t.Optional(t.Number({ description: 'Base price including tax.' })),
    base_row_total: t.Optional(t.Number({ description: 'Base row total.' })),
    base_row_total_incl_tax: t.Optional(t.Number({ description: 'Base row total including tax.' })),
    base_tax_amount: t.Optional(t.Number({ description: 'Base tax amount.' })),
    base_weee_tax_applied_amount: t.Optional(
      t.Number({ description: 'Base WEEE tax applied amount.' }),
    ),
    base_weee_tax_applied_row_amnt: t.Optional(
      t.Number({ description: 'Base WEEE tax applied row amount.' }),
    ),
    base_weee_tax_disposition: t.Optional(t.Number({ description: 'Base WEEE tax disposition.' })),
    base_weee_tax_row_disposition: t.Optional(
      t.Number({ description: 'Base WEEE tax row disposition.' }),
    ),
    description: t.Optional(t.String({ description: 'Description.' })),
    discount_amount: t.Optional(t.Number({ description: 'Discount amount.' })),
    discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Discount tax compensation amount.' }),
    ),
    entity_id: t.Integer({ maximum: 9007199254740991, description: 'Credit memo item ID.' }),
    extension_attributes: t.Optional(SalesDataCreditmemoItemExtensionInterfaceSchema),
    name: t.Optional(t.String({ description: 'Name.' })),
    order_item_id: t.Integer({ maximum: 9007199254740991, description: 'Order item ID.' }),
    parent_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Parent ID.' })),
    price: t.Optional(t.Number({ description: 'Price.' })),
    price_incl_tax: t.Optional(t.Number({ description: 'Price including tax.' })),
    product_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Product ID.' })),
    qty: t.Number({ description: 'Quantity.' }),
    row_total: t.Optional(t.Number({ description: 'Row total.' })),
    row_total_incl_tax: t.Optional(t.Number({ description: 'Row total including tax.' })),
    sku: t.Optional(t.String({ description: 'SKU.' })),
    tax_amount: t.Optional(t.Number({ description: 'Tax amount.' })),
    weee_tax_applied: t.Optional(t.String({ description: 'WEEE tax applied.' })),
    weee_tax_applied_amount: t.Optional(t.Number({ description: 'WEEE tax applied amount.' })),
    weee_tax_applied_row_amount: t.Optional(
      t.Number({ description: 'WEEE tax applied row amount.' }),
    ),
    weee_tax_disposition: t.Optional(t.Number({ description: 'WEEE tax disposition.' })),
    weee_tax_row_disposition: t.Optional(t.Number({ description: 'WEEE tax row disposition.' })),
  },
  {
    description:
      'Credit memo item interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo item is an invoiced item for which a merchant creates a credit memo.',
  },
)

export const SalesDataCreditmemoInterfaceSchema = t.Object(
  {
    adjustment: t.Optional(t.Number({ description: 'Credit memo adjustment.' })),
    adjustment_negative: t.Optional(t.Number({ description: 'Credit memo negative adjustment.' })),
    adjustment_positive: t.Optional(t.Number({ description: 'Credit memo positive adjustment.' })),
    base_adjustment: t.Optional(t.Number({ description: 'Credit memo base adjustment.' })),
    base_adjustment_negative: t.Optional(
      t.Number({ description: 'Credit memo negative base adjustment.' }),
    ),
    base_adjustment_positive: t.Optional(
      t.Number({ description: 'Credit memo positive base adjustment.' }),
    ),
    base_currency_code: t.Optional(t.String({ description: 'Credit memo base currency code.' })),
    base_discount_amount: t.Optional(
      t.Number({ description: 'Credit memo base discount amount.' }),
    ),
    base_discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Credit memo base discount tax compensation amount.' }),
    ),
    base_grand_total: t.Optional(t.Number({ description: 'Credit memo base grand total.' })),
    base_shipping_amount: t.Optional(
      t.Number({ description: 'Credit memo base shipping amount.' }),
    ),
    base_shipping_discount_tax_compensation_amnt: t.Optional(
      t.Number({ description: 'Credit memo base shipping discount tax compensation amount.' }),
    ),
    base_shipping_incl_tax: t.Optional(
      t.Number({ description: 'Credit memo base shipping including tax.' }),
    ),
    base_shipping_tax_amount: t.Optional(
      t.Number({ description: 'Credit memo base shipping tax amount.' }),
    ),
    base_subtotal: t.Optional(t.Number({ description: 'Credit memo base subtotal.' })),
    base_subtotal_incl_tax: t.Optional(
      t.Number({ description: 'Credit memo base subtotal including tax.' }),
    ),
    base_tax_amount: t.Optional(t.Number({ description: 'Credit memo base tax amount.' })),
    base_to_global_rate: t.Optional(t.Number({ description: 'Credit memo base-to-global rate.' })),
    base_to_order_rate: t.Optional(t.Number({ description: 'Credit memo base-to-order rate.' })),
    billing_address_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Credit memo billing address ID.' }),
    ),
    comments: t.Optional(
      t.Array(SalesDataCreditmemoCommentInterfaceSchema, {
        description: 'Array of any credit memo comments. Otherwise, null.',
      }),
    ),
    created_at: t.Optional(t.String({ description: 'Credit memo created-at timestamp.' })),
    creditmemo_status: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Credit memo status.' }),
    ),
    discount_amount: t.Optional(t.Number({ description: 'Credit memo discount amount.' })),
    discount_description: t.Optional(
      t.String({ description: 'Credit memo discount description.' }),
    ),
    discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Credit memo discount tax compensation amount.' }),
    ),
    email_sent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Credit memo email sent flag value.' }),
    ),
    entity_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Credit memo ID.' })),
    extension_attributes: t.Optional(SalesDataCreditmemoExtensionInterfaceSchema),
    global_currency_code: t.Optional(
      t.String({ description: 'Credit memo global currency code.' }),
    ),
    grand_total: t.Optional(t.Number({ description: 'Credit memo grand total.' })),
    increment_id: t.Optional(t.String({ description: 'Credit memo increment ID.' })),
    invoice_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Credit memo invoice ID.' }),
    ),
    items: t.Array(SalesDataCreditmemoItemInterfaceSchema, {
      description: 'Array of credit memo items.',
    }),
    order_currency_code: t.Optional(t.String({ description: 'Credit memo order currency code.' })),
    order_id: t.Integer({ maximum: 9007199254740991, description: 'Credit memo order ID.' }),
    shipping_address_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Credit memo shipping address ID.' }),
    ),
    shipping_amount: t.Optional(t.Number({ description: 'Credit memo shipping amount.' })),
    shipping_discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Credit memo shipping discount tax compensation amount.' }),
    ),
    shipping_incl_tax: t.Optional(t.Number({ description: 'Credit memo shipping including tax.' })),
    shipping_tax_amount: t.Optional(t.Number({ description: 'Credit memo shipping tax amount.' })),
    state: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Credit memo state.' })),
    store_currency_code: t.Optional(t.String({ description: 'Credit memo store currency code.' })),
    store_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Credit memo store ID.' }),
    ),
    store_to_base_rate: t.Optional(t.Number({ description: 'Credit memo store-to-base rate.' })),
    store_to_order_rate: t.Optional(t.Number({ description: 'Credit memo store-to-order rate.' })),
    subtotal: t.Optional(t.Number({ description: 'Credit memo subtotal.' })),
    subtotal_incl_tax: t.Optional(t.Number({ description: 'Credit memo subtotal including tax.' })),
    tax_amount: t.Optional(t.Number({ description: 'Credit memo tax amount.' })),
    transaction_id: t.Optional(t.String({ description: 'Credit memo transaction ID.' })),
    updated_at: t.Optional(t.String({ description: 'Credit memo updated-at timestamp.' })),
  },
  {
    description:
      'Credit memo interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  },
)

export const SalesDataCreditmemoItemCreationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemCreationInterface',
  },
)

export const SalesDataCreditmemoItemCreationInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(SalesDataCreditmemoItemCreationExtensionInterfaceSchema),
    order_item_id: t.Integer({ maximum: 9007199254740991, description: 'Order item ID.' }),
    qty: t.Number({ description: 'Quantity.' }),
  },
  { description: 'Interface CreditmemoItemCreationInterface' },
)

export const SalesDataCreditmemoSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesDataCreditmemoInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  {
    description:
      'Credit memo search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  },
)

export const SalesDataInvoiceCommentCreationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentCreationInterface',
  },
)

export const SalesDataInvoiceCommentCreationInterfaceSchema = t.Object(
  {
    comment: t.String({ description: 'Comment.' }),
    extension_attributes: t.Optional(SalesDataInvoiceCommentCreationExtensionInterfaceSchema),
    is_visible_on_front: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-visible-on-storefront flag value.',
    }),
  },
  { description: 'Interface InvoiceCommentCreationInterface' },
)

export const SalesDataInvoiceCommentExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentInterface',
  },
)

export const SalesDataInvoiceCommentInterfaceSchema = t.Object(
  {
    comment: t.String({ description: 'Comment.' }),
    created_at: t.Optional(t.String({ description: 'Created-at timestamp.' })),
    entity_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Invoice ID.' })),
    extension_attributes: t.Optional(SalesDataInvoiceCommentExtensionInterfaceSchema),
    is_customer_notified: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-customer-notified flag value.',
    }),
    is_visible_on_front: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-visible-on-storefront flag value.',
    }),
    parent_id: t.Integer({ maximum: 9007199254740991, description: 'Parent ID.' }),
  },
  {
    description:
      'Invoice comment interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  },
)

export const SalesDataInvoiceCommentSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesDataInvoiceCommentInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  {
    description:
      'Invoice comment search result interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  },
)

export const SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCreationArgumentsInterface',
  },
)

export const SalesDataInvoiceCreationArgumentsInterfaceSchema = t.Object(
  { extension_attributes: t.Optional(SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema) },
  { description: 'Interface for creation arguments for Invoice.' },
)

export const SalesDataOrderAddressExtensionInterfaceSchema = t.Object(
  { checkout_fields: t.Optional(t.Array(FrameworkAttributeInterfaceSchema)) },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderAddressInterface',
  },
)

export const SalesDataOrderAddressInterfaceSchema = t.Object(
  {
    address_type: t.String({ description: 'Address type.' }),
    city: t.String({ description: 'City.' }),
    company: t.Optional(t.String({ description: 'Company.' })),
    country_id: t.String({ description: 'Country ID.' }),
    customer_address_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Country address ID.' }),
    ),
    customer_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Customer ID.' })),
    email: t.Optional(t.String({ description: 'Email address.' })),
    entity_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Order address ID.' }),
    ),
    extension_attributes: t.Optional(SalesDataOrderAddressExtensionInterfaceSchema),
    fax: t.Optional(t.String({ description: 'Fax number.' })),
    firstname: t.String({ description: 'First name.' }),
    lastname: t.String({ description: 'Last name.' }),
    middlename: t.Optional(t.String({ description: 'Middle name.' })),
    parent_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Parent ID.' })),
    postcode: t.String({ description: 'Postal code.' }),
    prefix: t.Optional(t.String({ description: 'Prefix.' })),
    region: t.Optional(t.String({ description: 'Region.' })),
    region_code: t.Optional(t.String({ description: 'Region code.' })),
    region_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Region ID.' })),
    street: t.Optional(
      t.Array(t.String(), { description: 'Array of any street values. Otherwise, null.' }),
    ),
    suffix: t.Optional(t.String({ description: 'Suffix.' })),
    telephone: t.String({ description: 'Telephone number.' }),
    vat_id: t.Optional(t.String({ description: 'VAT ID.' })),
    vat_is_valid: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'VAT-is-valid flag value.' }),
    ),
    vat_request_date: t.Optional(t.String({ description: 'VAT request date.' })),
    vat_request_id: t.Optional(t.String({ description: 'VAT request ID.' })),
    vat_request_success: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'VAT-request-success flag value.' }),
    ),
  },
  {
    description:
      'Order address interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export const TaxDataAppliedTaxRateExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\AppliedTaxRateInterface',
  },
)

export const TaxDataAppliedTaxRateInterfaceSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'Code' })),
    extension_attributes: t.Optional(TaxDataAppliedTaxRateExtensionInterfaceSchema),
    percent: t.Optional(t.Number({ description: 'Tax Percent' })),
    title: t.Optional(t.String({ description: 'Title' })),
  },
  { description: 'Applied tax rate interface.' },
)

export const TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema = t.Object(
  { rates: t.Optional(t.Array(TaxDataAppliedTaxRateInterfaceSchema)) },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsAppliedTaxInterface',
  },
)

export const TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema = t.Object(
  {
    amount: t.Number({ description: 'Tax amount' }),
    base_amount: t.Number({ description: 'Tax amount in base currency' }),
    code: t.Optional(t.String({ description: 'Code' })),
    extension_attributes: t.Optional(TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema),
    percent: t.Optional(t.Number({ description: 'Tax Percent' })),
    title: t.Optional(t.String({ description: 'Title' })),
  },
  { description: 'Interface OrderTaxDetailsAppliedTaxInterface' },
)

export const TaxDataOrderTaxDetailsItemExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsItemInterface',
  },
)

export const TaxDataOrderTaxDetailsItemInterfaceSchema = t.Object(
  {
    applied_taxes: t.Optional(
      t.Array(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema, { description: 'Applied taxes' }),
    ),
    associated_item_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Associated item id if this item is associated with another item, null otherwise',
      }),
    ),
    extension_attributes: t.Optional(TaxDataOrderTaxDetailsItemExtensionInterfaceSchema),
    item_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Item id if this item is a product' }),
    ),
    type: t.Optional(
      t.String({ description: 'Type (shipping, product, weee, gift wrapping, etc)' }),
    ),
  },
  { description: 'Interface OrderTaxDetailsItemInterface' },
)

export const SalesDataShippingAssignmentExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingAssignmentInterface',
  },
)

export const SalesDataOrderItemExtensionInterfaceSchema = t.Object(
  {
    gift_message: t.Optional(GiftMessageDataMessageInterfaceSchema),
    gw_base_price: t.Optional(t.String()),
    gw_base_price_invoiced: t.Optional(t.String()),
    gw_base_price_refunded: t.Optional(t.String()),
    gw_base_tax_amount: t.Optional(t.String()),
    gw_base_tax_amount_invoiced: t.Optional(t.String()),
    gw_base_tax_amount_refunded: t.Optional(t.String()),
    gw_id: t.Optional(t.String()),
    gw_price: t.Optional(t.String()),
    gw_price_invoiced: t.Optional(t.String()),
    gw_price_refunded: t.Optional(t.String()),
    gw_tax_amount: t.Optional(t.String()),
    gw_tax_amount_invoiced: t.Optional(t.String()),
    gw_tax_amount_refunded: t.Optional(t.String()),
    invoice_text_codes: t.Optional(t.Array(t.String())),
    tax_codes: t.Optional(t.Array(t.String())),
    vertex_tax_codes: t.Optional(t.Array(t.String())),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderItemInterface',
  },
)

export const SalesDataOrderItemInterfaceSchema = t.Recursive((Self) =>
  t.Object(
    {
      additional_data: t.Optional(t.String({ description: 'Additional data.' })),
      amount_refunded: t.Optional(t.Number({ description: 'Amount refunded.' })),
      applied_rule_ids: t.Optional(t.String({ description: 'Applied rule IDs.' })),
      base_amount_refunded: t.Optional(t.Number({ description: 'Base amount refunded.' })),
      base_cost: t.Optional(t.Number({ description: 'Base cost.' })),
      base_discount_amount: t.Optional(t.Number({ description: 'Base discount amount.' })),
      base_discount_invoiced: t.Optional(t.Number({ description: 'Base discount invoiced.' })),
      base_discount_refunded: t.Optional(t.Number({ description: 'Base discount refunded.' })),
      base_discount_tax_compensation_amount: t.Optional(
        t.Number({ description: 'Base discount tax compensation amount.' }),
      ),
      base_discount_tax_compensation_invoiced: t.Optional(
        t.Number({ description: 'Base discount tax compensation invoiced.' }),
      ),
      base_discount_tax_compensation_refunded: t.Optional(
        t.Number({ description: 'Base discount tax compensation refunded.' }),
      ),
      base_original_price: t.Optional(t.Number({ description: 'Base original price.' })),
      base_price: t.Optional(t.Number({ description: 'Base price.' })),
      base_price_incl_tax: t.Optional(t.Number({ description: 'Base price including tax.' })),
      base_row_invoiced: t.Optional(t.Number({ description: 'Base row invoiced.' })),
      base_row_total: t.Optional(t.Number({ description: 'Base row total.' })),
      base_row_total_incl_tax: t.Optional(
        t.Number({ description: 'Base row total including tax.' }),
      ),
      base_tax_amount: t.Optional(t.Number({ description: 'Base tax amount.' })),
      base_tax_before_discount: t.Optional(t.Number({ description: 'Base tax before discount.' })),
      base_tax_invoiced: t.Optional(t.Number({ description: 'Base tax invoiced.' })),
      base_tax_refunded: t.Optional(t.Number({ description: 'Base tax refunded.' })),
      base_weee_tax_applied_amount: t.Optional(
        t.Number({ description: 'Base WEEE tax applied amount.' }),
      ),
      base_weee_tax_applied_row_amnt: t.Optional(
        t.Number({ description: 'Base WEEE tax applied row amount.' }),
      ),
      base_weee_tax_disposition: t.Optional(
        t.Number({ description: 'Base WEEE tax disposition.' }),
      ),
      base_weee_tax_row_disposition: t.Optional(
        t.Number({ description: 'Base WEEE tax row disposition.' }),
      ),
      created_at: t.Optional(t.String({ description: 'Created-at timestamp.' })),
      description: t.Optional(t.String({ description: 'Description.' })),
      discount_amount: t.Optional(t.Number({ description: 'Discount amount.' })),
      discount_invoiced: t.Optional(t.Number({ description: 'Discount invoiced.' })),
      discount_percent: t.Optional(t.Number({ description: 'Discount percent.' })),
      discount_refunded: t.Optional(t.Number({ description: 'Discount refunded.' })),
      discount_tax_compensation_amount: t.Optional(
        t.Number({ description: 'Discount tax compensation amount.' }),
      ),
      discount_tax_compensation_canceled: t.Optional(
        t.Number({ description: 'Discount tax compensation canceled.' }),
      ),
      discount_tax_compensation_invoiced: t.Optional(
        t.Number({ description: 'Discount tax compensation invoiced.' }),
      ),
      discount_tax_compensation_refunded: t.Optional(
        t.Number({ description: 'Discount tax compensation refunded.' }),
      ),
      event_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Event ID.' })),
      ext_order_item_id: t.Optional(t.String({ description: 'External order item ID.' })),
      extension_attributes: t.Optional(SalesDataOrderItemExtensionInterfaceSchema),
      free_shipping: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Free-shipping flag value.' }),
      ),
      gw_base_price: t.Optional(t.Number({ description: 'GW base price.' })),
      gw_base_price_invoiced: t.Optional(t.Number({ description: 'GW base price invoiced.' })),
      gw_base_price_refunded: t.Optional(t.Number({ description: 'GW base price refunded.' })),
      gw_base_tax_amount: t.Optional(t.Number({ description: 'GW base tax amount.' })),
      gw_base_tax_amount_invoiced: t.Optional(
        t.Number({ description: 'GW base tax amount invoiced.' }),
      ),
      gw_base_tax_amount_refunded: t.Optional(
        t.Number({ description: 'GW base tax amount refunded.' }),
      ),
      gw_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'GW ID.' })),
      gw_price: t.Optional(t.Number({ description: 'GW price.' })),
      gw_price_invoiced: t.Optional(t.Number({ description: 'GW price invoiced.' })),
      gw_price_refunded: t.Optional(t.Number({ description: 'GW price refunded.' })),
      gw_tax_amount: t.Optional(t.Number({ description: 'GW tax amount.' })),
      gw_tax_amount_invoiced: t.Optional(t.Number({ description: 'GW tax amount invoiced.' })),
      gw_tax_amount_refunded: t.Optional(t.Number({ description: 'GW tax amount refunded.' })),
      is_qty_decimal: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Is-quantity-decimal flag value.' }),
      ),
      is_virtual: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Is-virtual flag value.' }),
      ),
      item_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Item ID.' })),
      locked_do_invoice: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Locked DO invoice flag value.' }),
      ),
      locked_do_ship: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Locked DO ship flag value.' }),
      ),
      name: t.Optional(t.String({ description: 'Name.' })),
      no_discount: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'No-discount flag value.' }),
      ),
      order_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Order ID.' })),
      original_price: t.Optional(t.Number({ description: 'Original price.' })),
      parent_item: t.Optional(Self),
      parent_item_id: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Parent item ID.' }),
      ),
      price: t.Optional(t.Number({ description: 'Price.' })),
      price_incl_tax: t.Optional(t.Number({ description: 'Price including tax.' })),
      product_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Product ID.' })),
      product_option: t.Optional(CatalogDataProductOptionInterfaceSchema),
      product_type: t.Optional(t.String({ description: 'Product type.' })),
      qty_backordered: t.Optional(t.Number({ description: 'Quantity backordered.' })),
      qty_canceled: t.Optional(t.Number({ description: 'Quantity canceled.' })),
      qty_invoiced: t.Optional(t.Number({ description: 'Quantity invoiced.' })),
      qty_ordered: t.Optional(t.Number({ description: 'Quantity ordered.' })),
      qty_refunded: t.Optional(t.Number({ description: 'Quantity refunded.' })),
      qty_returned: t.Optional(t.Number({ description: 'Quantity returned.' })),
      qty_shipped: t.Optional(t.Number({ description: 'Quantity shipped.' })),
      quote_item_id: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Quote item ID.' }),
      ),
      row_invoiced: t.Optional(t.Number({ description: 'Row invoiced.' })),
      row_total: t.Optional(t.Number({ description: 'Row total.' })),
      row_total_incl_tax: t.Optional(t.Number({ description: 'Row total including tax.' })),
      row_weight: t.Optional(t.Number({ description: 'Row weight.' })),
      sku: t.String({ description: 'SKU.' }),
      store_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Store ID.' })),
      tax_amount: t.Optional(t.Number({ description: 'Tax amount.' })),
      tax_before_discount: t.Optional(t.Number({ description: 'Tax before discount.' })),
      tax_canceled: t.Optional(t.Number({ description: 'Tax canceled.' })),
      tax_invoiced: t.Optional(t.Number({ description: 'Tax invoiced.' })),
      tax_percent: t.Optional(t.Number({ description: 'Tax percent.' })),
      tax_refunded: t.Optional(t.Number({ description: 'Tax refunded.' })),
      updated_at: t.Optional(t.String({ description: 'Updated-at timestamp.' })),
      weee_tax_applied: t.Optional(t.String({ description: 'WEEE tax applied.' })),
      weee_tax_applied_amount: t.Optional(t.Number({ description: 'WEEE tax applied amount.' })),
      weee_tax_applied_row_amount: t.Optional(
        t.Number({ description: 'WEEE tax applied row amount.' }),
      ),
      weee_tax_disposition: t.Optional(t.Number({ description: 'WEEE tax disposition.' })),
      weee_tax_row_disposition: t.Optional(t.Number({ description: 'WEEE tax row disposition.' })),
      weight: t.Optional(t.Number({ description: 'Weight.' })),
    },
    {
      description:
        'Order item interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
    },
  ),
)

export const TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema = t.Object(
  {
    city: t.String(),
    collection_point_id: t.String(),
    country: t.String(),
    name: t.String(),
    postcode: t.String(),
    recipient_address_id: t.Integer({ maximum: 9007199254740991 }),
    region: t.String(),
    street: t.Array(t.String()),
  },
  { description: 'Temando Order Collection Point Interface – Order Details/Fulfillment' },
)

export const TemandoShippingDataOrderShippingExperienceInterfaceSchema = t.Object(
  { code: t.String(), cost: t.Number(), label: t.String() },
  {
    description:
      'Temando Shipping Experience Interface Local representation of a shipping rate in checkout. A set of shipping experiences is the result of creating an order at the Temando platform. (!) Needs to reside in Api namespace because selected shipping experience is exposed to public as a ShippingInterface extension attribute.',
  },
)

export const SalesDataShippingExtensionInterfaceSchema = t.Object(
  {
    collection_point: t.Optional(
      TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema,
    ),
    ext_order_id: t.Optional(t.String()),
    shipping_experience: t.Optional(TemandoShippingDataOrderShippingExperienceInterfaceSchema),
  },
  {
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingInterface',
  },
)

export const SalesDataTotalExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TotalInterface' },
)

export const SalesDataTotalInterfaceSchema = t.Object(
  {
    base_shipping_amount: t.Optional(t.Number({ description: 'Base shipping amount.' })),
    base_shipping_canceled: t.Optional(t.Number({ description: 'Base shipping canceled.' })),
    base_shipping_discount_amount: t.Optional(
      t.Number({ description: 'Base shipping discount amount.' }),
    ),
    base_shipping_discount_tax_compensation_amnt: t.Optional(
      t.Number({ description: 'Base shipping discount tax compensation amount.' }),
    ),
    base_shipping_incl_tax: t.Optional(t.Number({ description: 'Base shipping including tax.' })),
    base_shipping_invoiced: t.Optional(t.Number({ description: 'Base shipping invoiced.' })),
    base_shipping_refunded: t.Optional(t.Number({ description: 'Base shipping refunded.' })),
    base_shipping_tax_amount: t.Optional(t.Number({ description: 'Base shipping tax amount.' })),
    base_shipping_tax_refunded: t.Optional(
      t.Number({ description: 'Base shipping tax refunded.' }),
    ),
    extension_attributes: t.Optional(SalesDataTotalExtensionInterfaceSchema),
    shipping_amount: t.Optional(t.Number({ description: 'Shipping amount.' })),
    shipping_canceled: t.Optional(t.Number({ description: 'Shipping canceled amount.' })),
    shipping_discount_amount: t.Optional(t.Number({ description: 'Shipping discount amount.' })),
    shipping_discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Shipping discount tax compensation amount.' }),
    ),
    shipping_incl_tax: t.Optional(t.Number({ description: 'Shipping including tax amount.' })),
    shipping_invoiced: t.Optional(t.Number({ description: 'Shipping invoiced amount.' })),
    shipping_refunded: t.Optional(t.Number({ description: 'Shipping refunded amount.' })),
    shipping_tax_amount: t.Optional(t.Number({ description: 'Shipping tax amount.' })),
    shipping_tax_refunded: t.Optional(t.Number({ description: 'Shipping tax refunded amount.' })),
  },
  { description: 'Interface TotalInterface' },
)

export const SalesDataShippingInterfaceSchema = t.Object(
  {
    address: t.Optional(SalesDataOrderAddressInterfaceSchema),
    extension_attributes: t.Optional(SalesDataShippingExtensionInterfaceSchema),
    method: t.Optional(t.String({ description: 'Shipping method' })),
    total: t.Optional(SalesDataTotalInterfaceSchema),
  },
  { description: 'Interface ShippingInterface' },
)

export const SalesDataShippingAssignmentInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(SalesDataShippingAssignmentExtensionInterfaceSchema),
    items: t.Array(SalesDataOrderItemInterfaceSchema, {
      description: 'Order items of shipping assignment',
    }),
    shipping: SalesDataShippingInterfaceSchema,
    stock_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Stock id' })),
  },
  { description: 'Interface ShippingAssignmentInterface' },
)

export const SalesDataOrderExtensionInterfaceSchema = t.Object(
  {
    amazon_order_reference_id: t.Optional(t.String()),
    applied_taxes: t.Optional(t.Array(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema)),
    base_customer_balance_amount: t.Optional(t.Number()),
    base_customer_balance_invoiced: t.Optional(t.Number()),
    base_customer_balance_refunded: t.Optional(t.Number()),
    base_customer_balance_total_refunded: t.Optional(t.Number()),
    base_gift_cards_amount: t.Optional(t.Number()),
    base_gift_cards_invoiced: t.Optional(t.Number()),
    base_gift_cards_refunded: t.Optional(t.Number()),
    base_reward_currency_amount: t.Optional(t.Number()),
    company_order_attributes: t.Optional(CompanyDataCompanyOrderInterfaceSchema),
    converting_from_quote: t.Optional(t.Boolean()),
    customer_balance_amount: t.Optional(t.Number()),
    customer_balance_invoiced: t.Optional(t.Number()),
    customer_balance_refunded: t.Optional(t.Number()),
    customer_balance_total_refunded: t.Optional(t.Number()),
    gift_cards: t.Optional(t.Array(GiftCardAccountDataGiftCardInterfaceSchema)),
    gift_cards_amount: t.Optional(t.Number()),
    gift_cards_invoiced: t.Optional(t.Number()),
    gift_cards_refunded: t.Optional(t.Number()),
    gift_message: t.Optional(GiftMessageDataMessageInterfaceSchema),
    gw_add_card: t.Optional(t.String()),
    gw_allow_gift_receipt: t.Optional(t.String()),
    gw_base_price: t.Optional(t.String()),
    gw_base_price_incl_tax: t.Optional(t.String()),
    gw_base_price_invoiced: t.Optional(t.String()),
    gw_base_price_refunded: t.Optional(t.String()),
    gw_base_tax_amount: t.Optional(t.String()),
    gw_base_tax_amount_invoiced: t.Optional(t.String()),
    gw_base_tax_amount_refunded: t.Optional(t.String()),
    gw_card_base_price: t.Optional(t.String()),
    gw_card_base_price_incl_tax: t.Optional(t.String()),
    gw_card_base_price_invoiced: t.Optional(t.String()),
    gw_card_base_price_refunded: t.Optional(t.String()),
    gw_card_base_tax_amount: t.Optional(t.String()),
    gw_card_base_tax_invoiced: t.Optional(t.String()),
    gw_card_base_tax_refunded: t.Optional(t.String()),
    gw_card_price: t.Optional(t.String()),
    gw_card_price_incl_tax: t.Optional(t.String()),
    gw_card_price_invoiced: t.Optional(t.String()),
    gw_card_price_refunded: t.Optional(t.String()),
    gw_card_tax_amount: t.Optional(t.String()),
    gw_card_tax_invoiced: t.Optional(t.String()),
    gw_card_tax_refunded: t.Optional(t.String()),
    gw_id: t.Optional(t.String()),
    gw_items_base_price: t.Optional(t.String()),
    gw_items_base_price_incl_tax: t.Optional(t.String()),
    gw_items_base_price_invoiced: t.Optional(t.String()),
    gw_items_base_price_refunded: t.Optional(t.String()),
    gw_items_base_tax_amount: t.Optional(t.String()),
    gw_items_base_tax_invoiced: t.Optional(t.String()),
    gw_items_base_tax_refunded: t.Optional(t.String()),
    gw_items_price: t.Optional(t.String()),
    gw_items_price_incl_tax: t.Optional(t.String()),
    gw_items_price_invoiced: t.Optional(t.String()),
    gw_items_price_refunded: t.Optional(t.String()),
    gw_items_tax_amount: t.Optional(t.String()),
    gw_items_tax_invoiced: t.Optional(t.String()),
    gw_items_tax_refunded: t.Optional(t.String()),
    gw_price: t.Optional(t.String()),
    gw_price_incl_tax: t.Optional(t.String()),
    gw_price_invoiced: t.Optional(t.String()),
    gw_price_refunded: t.Optional(t.String()),
    gw_tax_amount: t.Optional(t.String()),
    gw_tax_amount_invoiced: t.Optional(t.String()),
    gw_tax_amount_refunded: t.Optional(t.String()),
    item_applied_taxes: t.Optional(t.Array(TaxDataOrderTaxDetailsItemInterfaceSchema)),
    payment_additional_info: t.Optional(t.Array(PaymentDataPaymentAdditionalInfoInterfaceSchema)),
    reward_currency_amount: t.Optional(t.Number()),
    reward_points_balance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    shipping_assignments: t.Optional(t.Array(SalesDataShippingAssignmentInterfaceSchema)),
  },
  { description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderInterface' },
)

export const VaultDataPaymentTokenInterfaceSchema = t.Object(
  {
    created_at: t.Optional(t.String({ description: 'Token creation timestamp' })),
    customer_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Customer ID.' })),
    entity_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Entity ID.' })),
    expires_at: t.Optional(t.String({ description: 'Token expiration timestamp' })),
    gateway_token: t.String({ description: 'Gateway token ID' }),
    is_active: t.Boolean({ description: 'Is active.' }),
    is_visible: t.Boolean({ description: 'Is visible.' }),
    payment_method_code: t.String({ description: 'Payment method code' }),
    public_hash: t.String({ description: 'Public hash' }),
    token_details: t.String({ description: 'Token details' }),
    type: t.String({ description: 'Type' }),
  },
  { description: 'Gateway vault payment token interface.' },
)

export const SalesDataOrderPaymentExtensionInterfaceSchema = t.Object(
  { vault_payment_token: t.Optional(VaultDataPaymentTokenInterfaceSchema) },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderPaymentInterface',
  },
)

export const SalesDataOrderPaymentInterfaceSchema = t.Object(
  {
    account_status: t.String({ description: 'Account status.' }),
    additional_data: t.Optional(t.String({ description: 'Additional data.' })),
    additional_information: t.Array(t.String(), {
      description: 'Array of additional information.',
    }),
    address_status: t.Optional(t.String({ description: 'Address status.' })),
    amount_authorized: t.Optional(t.Number({ description: 'Amount authorized.' })),
    amount_canceled: t.Optional(t.Number({ description: 'Amount canceled.' })),
    amount_ordered: t.Optional(t.Number({ description: 'Amount ordered.' })),
    amount_paid: t.Optional(t.Number({ description: 'Amount paid.' })),
    amount_refunded: t.Optional(t.Number({ description: 'Amount refunded.' })),
    anet_trans_method: t.Optional(t.String({ description: 'Anet transaction method.' })),
    base_amount_authorized: t.Optional(t.Number({ description: 'Base amount authorized.' })),
    base_amount_canceled: t.Optional(t.Number({ description: 'Base amount canceled.' })),
    base_amount_ordered: t.Optional(t.Number({ description: 'Base amount ordered.' })),
    base_amount_paid: t.Optional(t.Number({ description: 'Base amount paid.' })),
    base_amount_paid_online: t.Optional(t.Number({ description: 'Base amount paid online.' })),
    base_amount_refunded: t.Optional(t.Number({ description: 'Base amount refunded.' })),
    base_amount_refunded_online: t.Optional(
      t.Number({ description: 'Base amount refunded online.' }),
    ),
    base_shipping_amount: t.Optional(t.Number({ description: 'Base shipping amount.' })),
    base_shipping_captured: t.Optional(t.Number({ description: 'Base shipping captured amount.' })),
    base_shipping_refunded: t.Optional(t.Number({ description: 'Base shipping refunded amount.' })),
    cc_approval: t.Optional(t.String({ description: 'Credit card approval.' })),
    cc_avs_status: t.Optional(t.String({ description: 'Credit card avs status.' })),
    cc_cid_status: t.Optional(t.String({ description: 'Credit card CID status.' })),
    cc_debug_request_body: t.Optional(t.String({ description: 'Credit card debug request body.' })),
    cc_debug_response_body: t.Optional(
      t.String({ description: 'Credit card debug response body.' }),
    ),
    cc_debug_response_serialized: t.Optional(
      t.String({ description: 'Credit card debug response serialized.' }),
    ),
    cc_exp_month: t.Optional(t.String({ description: 'Credit card expiration month.' })),
    cc_exp_year: t.Optional(t.String({ description: 'Credit card expiration year.' })),
    cc_last4: t.String({ description: 'Last four digits of the credit card.' }),
    cc_number_enc: t.Optional(t.String({ description: 'Encrypted credit card number.' })),
    cc_owner: t.Optional(t.String({ description: 'Credit card number.' })),
    cc_secure_verify: t.Optional(t.String({ description: 'Credit card secure verify.' })),
    cc_ss_issue: t.Optional(t.String({ description: 'Credit card SS issue.' })),
    cc_ss_start_month: t.Optional(t.String({ description: 'Credit card SS start month.' })),
    cc_ss_start_year: t.Optional(t.String({ description: 'Credit card SS start year.' })),
    cc_status: t.Optional(t.String({ description: 'Credit card status.' })),
    cc_status_description: t.Optional(t.String({ description: 'Credit card status description.' })),
    cc_trans_id: t.Optional(t.String({ description: 'Credit card transaction ID.' })),
    cc_type: t.Optional(t.String({ description: 'Credit card type.' })),
    echeck_account_name: t.Optional(t.String({ description: 'eCheck account name.' })),
    echeck_account_type: t.Optional(t.String({ description: 'eCheck account type.' })),
    echeck_bank_name: t.Optional(t.String({ description: 'eCheck bank name.' })),
    echeck_routing_number: t.Optional(t.String({ description: 'eCheck routing number.' })),
    echeck_type: t.Optional(t.String({ description: 'eCheck type.' })),
    entity_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Entity ID.' })),
    extension_attributes: t.Optional(SalesDataOrderPaymentExtensionInterfaceSchema),
    last_trans_id: t.Optional(t.String({ description: 'Last transaction ID.' })),
    method: t.String({ description: 'Method.' }),
    parent_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Parent ID.' })),
    po_number: t.Optional(t.String({ description: 'PO number.' })),
    protection_eligibility: t.Optional(t.String({ description: 'Protection eligibility.' })),
    quote_payment_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Quote payment ID.' }),
    ),
    shipping_amount: t.Optional(t.Number({ description: 'Shipping amount.' })),
    shipping_captured: t.Optional(t.Number({ description: 'Shipping captured.' })),
    shipping_refunded: t.Optional(t.Number({ description: 'Shipping refunded.' })),
  },
  {
    description:
      'Order payment interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export const SalesDataOrderStatusHistoryExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderStatusHistoryInterface',
  },
)

export const SalesDataOrderStatusHistoryInterfaceSchema = t.Object(
  {
    comment: t.String({ description: 'Comment.' }),
    created_at: t.Optional(t.String({ description: 'Created-at timestamp.' })),
    entity_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Order status history ID.' }),
    ),
    entity_name: t.Optional(t.String({ description: 'Entity name.' })),
    extension_attributes: t.Optional(SalesDataOrderStatusHistoryExtensionInterfaceSchema),
    is_customer_notified: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-customer-notified flag value.',
    }),
    is_visible_on_front: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-visible-on-storefront flag value.',
    }),
    parent_id: t.Integer({ maximum: 9007199254740991, description: 'Parent ID.' }),
    status: t.Optional(t.String({ description: 'Status.' })),
  },
  {
    description:
      'Order status history interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export const SalesDataOrderInterfaceSchema = t.Object(
  {
    adjustment_negative: t.Optional(t.Number({ description: 'Negative adjustment value.' })),
    adjustment_positive: t.Optional(t.Number({ description: 'Positive adjustment value.' })),
    applied_rule_ids: t.Optional(t.String({ description: 'Applied rule IDs.' })),
    base_adjustment_negative: t.Optional(
      t.Number({ description: 'Base negative adjustment value.' }),
    ),
    base_adjustment_positive: t.Optional(
      t.Number({ description: 'Base positive adjustment value.' }),
    ),
    base_currency_code: t.Optional(t.String({ description: 'Base currency code.' })),
    base_discount_amount: t.Optional(t.Number({ description: 'Base discount amount.' })),
    base_discount_canceled: t.Optional(t.Number({ description: 'Base discount canceled.' })),
    base_discount_invoiced: t.Optional(t.Number({ description: 'Base discount invoiced.' })),
    base_discount_refunded: t.Optional(t.Number({ description: 'Base discount refunded.' })),
    base_discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Base discount tax compensation amount.' }),
    ),
    base_discount_tax_compensation_invoiced: t.Optional(
      t.Number({ description: 'Base discount tax compensation invoiced.' }),
    ),
    base_discount_tax_compensation_refunded: t.Optional(
      t.Number({ description: 'Base discount tax compensation refunded.' }),
    ),
    base_grand_total: t.Number({ description: 'Base grand total.' }),
    base_shipping_amount: t.Optional(t.Number({ description: 'Base shipping amount.' })),
    base_shipping_canceled: t.Optional(t.Number({ description: 'Base shipping canceled.' })),
    base_shipping_discount_amount: t.Optional(
      t.Number({ description: 'Base shipping discount amount.' }),
    ),
    base_shipping_discount_tax_compensation_amnt: t.Optional(
      t.Number({ description: 'Base shipping discount tax compensation amount.' }),
    ),
    base_shipping_incl_tax: t.Optional(t.Number({ description: 'Base shipping including tax.' })),
    base_shipping_invoiced: t.Optional(t.Number({ description: 'Base shipping invoiced.' })),
    base_shipping_refunded: t.Optional(t.Number({ description: 'Base shipping refunded.' })),
    base_shipping_tax_amount: t.Optional(t.Number({ description: 'Base shipping tax amount.' })),
    base_shipping_tax_refunded: t.Optional(
      t.Number({ description: 'Base shipping tax refunded.' }),
    ),
    base_subtotal: t.Optional(t.Number({ description: 'Base subtotal.' })),
    base_subtotal_canceled: t.Optional(t.Number({ description: 'Base subtotal canceled.' })),
    base_subtotal_incl_tax: t.Optional(t.Number({ description: 'Base subtotal including tax.' })),
    base_subtotal_invoiced: t.Optional(t.Number({ description: 'Base subtotal invoiced.' })),
    base_subtotal_refunded: t.Optional(t.Number({ description: 'Base subtotal refunded.' })),
    base_tax_amount: t.Optional(t.Number({ description: 'Base tax amount.' })),
    base_tax_canceled: t.Optional(t.Number({ description: 'Base tax canceled.' })),
    base_tax_invoiced: t.Optional(t.Number({ description: 'Base tax invoiced.' })),
    base_tax_refunded: t.Optional(t.Number({ description: 'Base tax refunded.' })),
    base_to_global_rate: t.Optional(t.Number({ description: 'Base-to-global rate.' })),
    base_to_order_rate: t.Optional(t.Number({ description: 'Base-to-order rate.' })),
    base_total_canceled: t.Optional(t.Number({ description: 'Base total canceled.' })),
    base_total_due: t.Optional(t.Number({ description: 'Base total due.' })),
    base_total_invoiced: t.Optional(t.Number({ description: 'Base total invoiced.' })),
    base_total_invoiced_cost: t.Optional(t.Number({ description: 'Base total invoiced cost.' })),
    base_total_offline_refunded: t.Optional(
      t.Number({ description: 'Base total offline refunded.' }),
    ),
    base_total_online_refunded: t.Optional(
      t.Number({ description: 'Base total online refunded.' }),
    ),
    base_total_paid: t.Optional(t.Number({ description: 'Base total paid.' })),
    base_total_qty_ordered: t.Optional(t.Number({ description: 'Base total quantity ordered.' })),
    base_total_refunded: t.Optional(t.Number({ description: 'Base total refunded.' })),
    billing_address: t.Optional(SalesDataOrderAddressInterfaceSchema),
    billing_address_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Billing address ID.' }),
    ),
    can_ship_partially: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Can-ship-partially flag value.' }),
    ),
    can_ship_partially_item: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Can-ship-partially-item flag value.' }),
    ),
    coupon_code: t.Optional(t.String({ description: 'Coupon code.' })),
    created_at: t.Optional(t.String({ description: 'Created-at timestamp.' })),
    customer_dob: t.Optional(t.String({ description: 'Customer date-of-birth (DOB).' })),
    customer_email: t.String({ description: 'Customer email address.' }),
    customer_firstname: t.Optional(t.String({ description: 'Customer first name.' })),
    customer_gender: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Customer gender.' }),
    ),
    customer_group_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Customer group ID.' }),
    ),
    customer_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Customer ID.' })),
    customer_is_guest: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Customer-is-guest flag value.' }),
    ),
    customer_lastname: t.Optional(t.String({ description: 'Customer last name.' })),
    customer_middlename: t.Optional(t.String({ description: 'Customer middle name.' })),
    customer_note: t.Optional(t.String({ description: 'Customer note.' })),
    customer_note_notify: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Customer-note-notify flag value.' }),
    ),
    customer_prefix: t.Optional(t.String({ description: 'Customer prefix.' })),
    customer_suffix: t.Optional(t.String({ description: 'Customer suffix.' })),
    customer_taxvat: t.Optional(t.String({ description: 'Customer value-added tax (VAT).' })),
    discount_amount: t.Optional(t.Number({ description: 'Discount amount.' })),
    discount_canceled: t.Optional(t.Number({ description: 'Discount canceled.' })),
    discount_description: t.Optional(t.String({ description: 'Discount description.' })),
    discount_invoiced: t.Optional(t.Number({ description: 'Discount invoiced.' })),
    discount_refunded: t.Optional(t.Number({ description: 'Discount refunded amount.' })),
    discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Discount tax compensation amount.' }),
    ),
    discount_tax_compensation_invoiced: t.Optional(
      t.Number({ description: 'Discount tax compensation invoiced amount.' }),
    ),
    discount_tax_compensation_refunded: t.Optional(
      t.Number({ description: 'Discount tax compensation refunded amount.' }),
    ),
    edit_increment: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Edit increment value.' }),
    ),
    email_sent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Email-sent flag value.' }),
    ),
    entity_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Order ID.' })),
    ext_customer_id: t.Optional(t.String({ description: 'External customer ID.' })),
    ext_order_id: t.Optional(t.String({ description: 'External order ID.' })),
    extension_attributes: t.Optional(SalesDataOrderExtensionInterfaceSchema),
    forced_shipment_with_invoice: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Forced-shipment-with-invoice flag value.',
      }),
    ),
    global_currency_code: t.Optional(t.String({ description: 'Global currency code.' })),
    grand_total: t.Number({ description: 'Grand total.' }),
    hold_before_state: t.Optional(t.String({ description: 'Hold before state.' })),
    hold_before_status: t.Optional(t.String({ description: 'Hold before status.' })),
    increment_id: t.Optional(t.String({ description: 'Increment ID.' })),
    is_virtual: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Is-virtual flag value.' }),
    ),
    items: t.Array(SalesDataOrderItemInterfaceSchema, { description: 'Array of items.' }),
    order_currency_code: t.Optional(t.String({ description: 'Order currency code.' })),
    original_increment_id: t.Optional(t.String({ description: 'Original increment ID.' })),
    payment: t.Optional(SalesDataOrderPaymentInterfaceSchema),
    payment_auth_expiration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Payment authorization expiration date.',
      }),
    ),
    payment_authorization_amount: t.Optional(
      t.Number({ description: 'Payment authorization amount.' }),
    ),
    protect_code: t.Optional(t.String({ description: 'Protect code.' })),
    quote_address_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Quote address ID.' }),
    ),
    quote_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Quote ID.' })),
    relation_child_id: t.Optional(t.String({ description: 'Relation child ID.' })),
    relation_child_real_id: t.Optional(t.String({ description: 'Relation child real ID.' })),
    relation_parent_id: t.Optional(t.String({ description: 'Relation parent ID.' })),
    relation_parent_real_id: t.Optional(t.String({ description: 'Relation parent real ID.' })),
    remote_ip: t.Optional(t.String({ description: 'Remote IP address.' })),
    shipping_amount: t.Optional(t.Number({ description: 'Shipping amount.' })),
    shipping_canceled: t.Optional(t.Number({ description: 'Shipping canceled amount.' })),
    shipping_description: t.Optional(t.String({ description: 'Shipping description.' })),
    shipping_discount_amount: t.Optional(t.Number({ description: 'Shipping discount amount.' })),
    shipping_discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Shipping discount tax compensation amount.' }),
    ),
    shipping_incl_tax: t.Optional(t.Number({ description: 'Shipping including tax amount.' })),
    shipping_invoiced: t.Optional(t.Number({ description: 'Shipping invoiced amount.' })),
    shipping_refunded: t.Optional(t.Number({ description: 'Shipping refunded amount.' })),
    shipping_tax_amount: t.Optional(t.Number({ description: 'Shipping tax amount.' })),
    shipping_tax_refunded: t.Optional(t.Number({ description: 'Shipping tax refunded amount.' })),
    state: t.Optional(t.String({ description: 'State.' })),
    status: t.Optional(t.String({ description: 'Status.' })),
    status_histories: t.Optional(
      t.Array(SalesDataOrderStatusHistoryInterfaceSchema, {
        description: 'Array of status histories.',
      }),
    ),
    store_currency_code: t.Optional(t.String({ description: 'Store currency code.' })),
    store_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Store ID.' })),
    store_name: t.Optional(t.String({ description: 'Store name.' })),
    store_to_base_rate: t.Optional(t.Number({ description: 'Store-to-base rate.' })),
    store_to_order_rate: t.Optional(t.Number({ description: 'Store-to-order rate.' })),
    subtotal: t.Optional(t.Number({ description: 'Subtotal.' })),
    subtotal_canceled: t.Optional(t.Number({ description: 'Subtotal canceled amount.' })),
    subtotal_incl_tax: t.Optional(t.Number({ description: 'Subtotal including tax amount.' })),
    subtotal_invoiced: t.Optional(t.Number({ description: 'Subtotal invoiced amount.' })),
    subtotal_refunded: t.Optional(t.Number({ description: 'Subtotal refunded amount.' })),
    tax_amount: t.Optional(t.Number({ description: 'Tax amount.' })),
    tax_canceled: t.Optional(t.Number({ description: 'Tax canceled amount.' })),
    tax_invoiced: t.Optional(t.Number({ description: 'Tax invoiced amount.' })),
    tax_refunded: t.Optional(t.Number({ description: 'Tax refunded amount.' })),
    total_canceled: t.Optional(t.Number({ description: 'Total canceled.' })),
    total_due: t.Optional(t.Number({ description: 'Total due.' })),
    total_invoiced: t.Optional(t.Number({ description: 'Total invoiced amount.' })),
    total_item_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total item count.' }),
    ),
    total_offline_refunded: t.Optional(t.Number({ description: 'Total offline refunded amount.' })),
    total_online_refunded: t.Optional(t.Number({ description: 'Total online refunded amount.' })),
    total_paid: t.Optional(t.Number({ description: 'Total paid.' })),
    total_qty_ordered: t.Optional(t.Number({ description: 'Total quantity ordered.' })),
    total_refunded: t.Optional(t.Number({ description: 'Total amount refunded.' })),
    updated_at: t.Optional(t.String({ description: 'Updated-at timestamp.' })),
    weight: t.Optional(t.Number({ description: 'Weight.' })),
    x_forwarded_for: t.Optional(t.String({ description: 'X-Forwarded-For field value.' })),
  },
  {
    description:
      'Order interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export const SalesDataInvoiceExtensionInterfaceSchema = t.Object(
  {
    base_customer_balance_amount: t.Optional(t.Number()),
    base_gift_cards_amount: t.Optional(t.Number()),
    customer_balance_amount: t.Optional(t.Number()),
    gift_cards_amount: t.Optional(t.Number()),
    gw_base_price: t.Optional(t.String()),
    gw_base_tax_amount: t.Optional(t.String()),
    gw_card_base_price: t.Optional(t.String()),
    gw_card_base_tax_amount: t.Optional(t.String()),
    gw_card_price: t.Optional(t.String()),
    gw_card_tax_amount: t.Optional(t.String()),
    gw_items_base_price: t.Optional(t.String()),
    gw_items_base_tax_amount: t.Optional(t.String()),
    gw_items_price: t.Optional(t.String()),
    gw_items_tax_amount: t.Optional(t.String()),
    gw_price: t.Optional(t.String()),
    gw_tax_amount: t.Optional(t.String()),
    vertex_tax_calculation_billing_address: t.Optional(SalesDataOrderAddressInterfaceSchema),
    vertex_tax_calculation_order: t.Optional(SalesDataOrderInterfaceSchema),
    vertex_tax_calculation_shipping_address: t.Optional(SalesDataOrderAddressInterfaceSchema),
  },
  {
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceInterface',
  },
)

export const SalesDataInvoiceItemExtensionInterfaceSchema = t.Object(
  {
    invoice_text_codes: t.Optional(t.Array(t.String())),
    tax_codes: t.Optional(t.Array(t.String())),
    vertex_tax_codes: t.Optional(t.Array(t.String())),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemInterface',
  },
)

export const SalesDataInvoiceItemInterfaceSchema = t.Object(
  {
    additional_data: t.Optional(t.String({ description: 'Additional data.' })),
    base_cost: t.Optional(t.Number({ description: 'Base cost.' })),
    base_discount_amount: t.Optional(t.Number({ description: 'Base discount amount.' })),
    base_discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Base discount tax compensation amount.' }),
    ),
    base_price: t.Optional(t.Number({ description: 'Base price.' })),
    base_price_incl_tax: t.Optional(t.Number({ description: 'Base price including tax.' })),
    base_row_total: t.Optional(t.Number({ description: 'Base row total.' })),
    base_row_total_incl_tax: t.Optional(t.Number({ description: 'Base row total including tax.' })),
    base_tax_amount: t.Optional(t.Number({ description: 'Base tax amount.' })),
    description: t.Optional(t.String({ description: 'Description.' })),
    discount_amount: t.Optional(t.Number({ description: 'Discount amount.' })),
    discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Discount tax compensation amount.' }),
    ),
    entity_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Invoice item ID.' }),
    ),
    extension_attributes: t.Optional(SalesDataInvoiceItemExtensionInterfaceSchema),
    name: t.Optional(t.String({ description: 'Name.' })),
    order_item_id: t.Integer({ maximum: 9007199254740991, description: 'Order item ID.' }),
    parent_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Parent ID.' })),
    price: t.Optional(t.Number({ description: 'Price.' })),
    price_incl_tax: t.Optional(t.Number({ description: 'Price including tax.' })),
    product_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Product ID.' })),
    qty: t.Number({ description: 'Quantity.' }),
    row_total: t.Optional(t.Number({ description: 'Row total.' })),
    row_total_incl_tax: t.Optional(t.Number({ description: 'Row total including tax.' })),
    sku: t.String({ description: 'SKU.' }),
    tax_amount: t.Optional(t.Number({ description: 'Tax amount.' })),
  },
  {
    description:
      'Invoice item interface. An invoice is a record of the receipt of payment for an order. An invoice item is a purchased item in an invoice.',
  },
)

export const SalesDataInvoiceInterfaceSchema = t.Object(
  {
    base_currency_code: t.Optional(t.String({ description: 'Base currency code.' })),
    base_discount_amount: t.Optional(t.Number({ description: 'Base discount amount.' })),
    base_discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Base discount tax compensation amount.' }),
    ),
    base_grand_total: t.Optional(t.Number({ description: 'Base grand total.' })),
    base_shipping_amount: t.Optional(t.Number({ description: 'Base shipping amount.' })),
    base_shipping_discount_tax_compensation_amnt: t.Optional(
      t.Number({ description: 'Base shipping discount tax compensation amount.' }),
    ),
    base_shipping_incl_tax: t.Optional(t.Number({ description: 'Base shipping including tax.' })),
    base_shipping_tax_amount: t.Optional(t.Number({ description: 'Base shipping tax amount.' })),
    base_subtotal: t.Optional(t.Number({ description: 'Base subtotal.' })),
    base_subtotal_incl_tax: t.Optional(t.Number({ description: 'Base subtotal including tax.' })),
    base_tax_amount: t.Optional(t.Number({ description: 'Base tax amount.' })),
    base_to_global_rate: t.Optional(t.Number({ description: 'Base-to-global rate.' })),
    base_to_order_rate: t.Optional(t.Number({ description: 'Base-to-order rate.' })),
    base_total_refunded: t.Optional(t.Number({ description: 'Base total refunded.' })),
    billing_address_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Billing address ID.' }),
    ),
    can_void_flag: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Can void flag value.' }),
    ),
    comments: t.Optional(
      t.Array(SalesDataInvoiceCommentInterfaceSchema, {
        description: 'Array of any invoice comments. Otherwise, null.',
      }),
    ),
    created_at: t.Optional(t.String({ description: 'Created-at timestamp.' })),
    discount_amount: t.Optional(t.Number({ description: 'Discount amount.' })),
    discount_description: t.Optional(t.String({ description: 'Discount description.' })),
    discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Discount tax compensation amount.' }),
    ),
    email_sent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Email-sent flag value.' }),
    ),
    entity_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Invoice ID.' })),
    extension_attributes: t.Optional(SalesDataInvoiceExtensionInterfaceSchema),
    global_currency_code: t.Optional(t.String({ description: 'Global currency code.' })),
    grand_total: t.Optional(t.Number({ description: 'Grand total.' })),
    increment_id: t.Optional(t.String({ description: 'Increment ID.' })),
    is_used_for_refund: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Is-used-for-refund flag value.' }),
    ),
    items: t.Array(SalesDataInvoiceItemInterfaceSchema, { description: 'Array of invoice items.' }),
    order_currency_code: t.Optional(t.String({ description: 'Order currency code.' })),
    order_id: t.Integer({ maximum: 9007199254740991, description: 'Order ID.' }),
    shipping_address_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Shipping address ID.' }),
    ),
    shipping_amount: t.Optional(t.Number({ description: 'Shipping amount.' })),
    shipping_discount_tax_compensation_amount: t.Optional(
      t.Number({ description: 'Shipping discount tax compensation amount.' }),
    ),
    shipping_incl_tax: t.Optional(t.Number({ description: 'Shipping including tax.' })),
    shipping_tax_amount: t.Optional(t.Number({ description: 'Shipping tax amount.' })),
    state: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'State.' })),
    store_currency_code: t.Optional(t.String({ description: 'Store currency code.' })),
    store_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Store ID.' })),
    store_to_base_rate: t.Optional(t.Number({ description: 'Store-to-base rate.' })),
    store_to_order_rate: t.Optional(t.Number({ description: 'Store-to-order rate.' })),
    subtotal: t.Optional(t.Number({ description: 'Subtotal.' })),
    subtotal_incl_tax: t.Optional(t.Number({ description: 'Subtotal including tax.' })),
    tax_amount: t.Optional(t.Number({ description: 'Tax amount.' })),
    total_qty: t.Number({ description: 'Total quantity.' }),
    transaction_id: t.Optional(t.String({ description: 'Transaction ID.' })),
    updated_at: t.Optional(t.String({ description: 'Updated-at timestamp.' })),
  },
  {
    description:
      'Invoice interface. An invoice is a record of the receipt of payment for an order.',
  },
)

export const SalesDataInvoiceItemCreationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemCreationInterface',
  },
)

export const SalesDataInvoiceItemCreationInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(SalesDataInvoiceItemCreationExtensionInterfaceSchema),
    order_item_id: t.Integer({ maximum: 9007199254740991, description: 'Order item ID.' }),
    qty: t.Number({ description: 'Quantity.' }),
  },
  { description: 'Input argument for invoice creation Interface InvoiceItemCreationInterface' },
)

export const SalesDataInvoiceSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesDataInvoiceInterfaceSchema, { description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  {
    description:
      'Invoice search result interface. An invoice is a record of the receipt of payment for an order.',
  },
)

export const SalesDataOrderItemSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesDataOrderItemInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  {
    description:
      'Order item search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export const SalesDataOrderSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesDataOrderInterfaceSchema, { description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  {
    description:
      'Order search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export const SalesDataOrderStatusHistorySearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesDataOrderStatusHistoryInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  {
    description:
      'Order status history search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  },
)

export const SalesDataShipmentCommentCreationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentCreationInterface',
  },
)

export const SalesDataShipmentCommentCreationInterfaceSchema = t.Object(
  {
    comment: t.String({ description: 'Comment.' }),
    extension_attributes: t.Optional(SalesDataShipmentCommentCreationExtensionInterfaceSchema),
    is_visible_on_front: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-visible-on-storefront flag value.',
    }),
  },
  { description: 'Interface ShipmentCommentCreationInterface' },
)

export const SalesDataShipmentCommentExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentInterface',
  },
)

export const SalesDataShipmentCommentInterfaceSchema = t.Object(
  {
    comment: t.String({ description: 'Comment.' }),
    created_at: t.Optional(t.String({ description: 'Created-at timestamp.' })),
    entity_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Invoice ID.' })),
    extension_attributes: t.Optional(SalesDataShipmentCommentExtensionInterfaceSchema),
    is_customer_notified: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-customer-notified flag value.',
    }),
    is_visible_on_front: t.Integer({
      maximum: 9007199254740991,
      description: 'Is-visible-on-storefront flag value.',
    }),
    parent_id: t.Integer({ maximum: 9007199254740991, description: 'Parent ID.' }),
  },
  {
    description:
      'Shipment comment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  },
)

export const SalesDataShipmentCommentSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesDataShipmentCommentInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  {
    description:
      'Shipment comment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  },
)

export const SalesDataShipmentCreationArgumentsExtensionInterfaceSchema = t.Object(
  {
    ext_location_id: t.Optional(t.String()),
    ext_return_shipment_id: t.Optional(t.String()),
    ext_shipment_id: t.Optional(t.String()),
    ext_tracking_reference: t.Optional(t.String()),
    ext_tracking_url: t.Optional(t.String()),
    shipping_label: t.Optional(t.String()),
  },
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCreationArgumentsInterface',
  },
)

export const SalesDataShipmentCreationArgumentsInterfaceSchema = t.Object(
  { extension_attributes: t.Optional(SalesDataShipmentCreationArgumentsExtensionInterfaceSchema) },
  { description: 'Interface for creation arguments for Shipment.' },
)

export const SalesDataShipmentExtensionInterfaceSchema = t.Object(
  {
    ext_location_id: t.Optional(t.String()),
    ext_return_shipment_id: t.Optional(t.String()),
    ext_shipment_id: t.Optional(t.String()),
    ext_tracking_reference: t.Optional(t.String()),
    ext_tracking_url: t.Optional(t.String()),
  },
  {
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentInterface',
  },
)

export const SalesDataShipmentItemExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemInterface',
  },
)

export const SalesDataShipmentItemInterfaceSchema = t.Object(
  {
    additional_data: t.Optional(t.String({ description: 'Additional data.' })),
    description: t.Optional(t.String({ description: 'Description.' })),
    entity_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Shipment item ID.' }),
    ),
    extension_attributes: t.Optional(SalesDataShipmentItemExtensionInterfaceSchema),
    name: t.Optional(t.String({ description: 'Name.' })),
    order_item_id: t.Integer({ maximum: 9007199254740991, description: 'Order item ID.' }),
    parent_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Parent ID.' })),
    price: t.Optional(t.Number({ description: 'Price.' })),
    product_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Product ID.' })),
    qty: t.Number({ description: 'Quantity.' }),
    row_total: t.Optional(t.Number({ description: 'Row total.' })),
    sku: t.Optional(t.String({ description: 'SKU.' })),
    weight: t.Optional(t.Number({ description: 'Weight.' })),
  },
  {
    description:
      'Shipment item interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A product is an item in a shipment.',
  },
)

export const SalesDataShipmentPackageExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageInterface',
  },
)

export const SalesDataShipmentPackageInterfaceSchema = t.Object(
  { extension_attributes: t.Optional(SalesDataShipmentPackageExtensionInterfaceSchema) },
  {
    description:
      'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  },
)

export const SalesDataShipmentTrackExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackInterface',
  },
)

export const SalesDataShipmentTrackInterfaceSchema = t.Object(
  {
    carrier_code: t.String({ description: 'Carrier code.' }),
    created_at: t.Optional(t.String({ description: 'Created-at timestamp.' })),
    description: t.String({ description: 'Description.' }),
    entity_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Shipment package ID.' }),
    ),
    extension_attributes: t.Optional(SalesDataShipmentTrackExtensionInterfaceSchema),
    order_id: t.Integer({
      maximum: 9007199254740991,
      description: 'The order_id for the shipment package.',
    }),
    parent_id: t.Integer({ maximum: 9007199254740991, description: 'Parent ID.' }),
    qty: t.Number({ description: 'Quantity.' }),
    title: t.String({ description: 'Title.' }),
    track_number: t.String({ description: 'Track number.' }),
    updated_at: t.Optional(t.String({ description: 'Updated-at timestamp.' })),
    weight: t.Number({ description: 'Weight.' }),
  },
  {
    description:
      'Shipment track interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. Merchants and customers can track shipments.',
  },
)

export const SalesDataShipmentInterfaceSchema = t.Object(
  {
    billing_address_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Billing address ID.' }),
    ),
    comments: t.Array(SalesDataShipmentCommentInterfaceSchema, {
      description: 'Array of comments.',
    }),
    created_at: t.Optional(t.String({ description: 'Created-at timestamp.' })),
    customer_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Customer ID.' })),
    email_sent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Email-sent flag value.' }),
    ),
    entity_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Shipment ID.' })),
    extension_attributes: t.Optional(SalesDataShipmentExtensionInterfaceSchema),
    increment_id: t.Optional(t.String({ description: 'Increment ID.' })),
    items: t.Array(SalesDataShipmentItemInterfaceSchema, { description: 'Array of items.' }),
    order_id: t.Integer({ maximum: 9007199254740991, description: 'Order ID.' }),
    packages: t.Optional(
      t.Array(SalesDataShipmentPackageInterfaceSchema, {
        description: 'Array of packages, if any. Otherwise, null.',
      }),
    ),
    shipment_status: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Shipment status.' }),
    ),
    shipping_address_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Shipping address ID.' }),
    ),
    shipping_label: t.Optional(t.String({ description: 'Shipping label.' })),
    store_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Store ID.' })),
    total_qty: t.Optional(t.Number({ description: 'Total quantity.' })),
    total_weight: t.Optional(t.Number({ description: 'Total weight.' })),
    tracks: t.Array(SalesDataShipmentTrackInterfaceSchema, { description: 'Array of tracks.' }),
    updated_at: t.Optional(t.String({ description: 'Updated-at timestamp.' })),
  },
  {
    description:
      'Shipment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  },
)

export const SalesDataShipmentItemCreationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemCreationInterface',
  },
)

export const SalesDataShipmentItemCreationInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(SalesDataShipmentItemCreationExtensionInterfaceSchema),
    order_item_id: t.Integer({ maximum: 9007199254740991, description: 'Order item ID.' }),
    qty: t.Number({ description: 'Quantity.' }),
  },
  {
    description:
      'Input argument for shipment item creation Interface ShipmentItemCreationInterface',
  },
)

export const SalesDataShipmentPackageCreationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageCreationInterface',
  },
)

export const SalesDataShipmentPackageCreationInterfaceSchema = t.Object(
  { extension_attributes: t.Optional(SalesDataShipmentPackageCreationExtensionInterfaceSchema) },
  {
    description:
      'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  },
)

export const SalesDataShipmentSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesDataShipmentInterfaceSchema, { description: 'Array of collection items.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  {
    description:
      'Shipment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  },
)

export const SalesDataShipmentTrackCreationExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackCreationInterface',
  },
)

export const SalesDataShipmentTrackCreationInterfaceSchema = t.Object(
  {
    carrier_code: t.String({ description: 'Carrier code.' }),
    extension_attributes: t.Optional(SalesDataShipmentTrackCreationExtensionInterfaceSchema),
    title: t.String({ description: 'Title.' }),
    track_number: t.String({ description: 'Track number.' }),
  },
  { description: 'Shipment Track Creation interface.' },
)

export const SalesDataTransactionExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TransactionInterface',
  },
)

export const SalesDataTransactionInterfaceSchema = t.Recursive((Self) =>
  t.Object(
    {
      additional_information: t.Optional(
        t.Array(t.String(), { description: 'Array of additional information. Otherwise, null.' }),
      ),
      child_transactions: t.Array(Self, { description: 'Array of child transactions.' }),
      created_at: t.String({ description: 'Created-at timestamp.' }),
      extension_attributes: t.Optional(SalesDataTransactionExtensionInterfaceSchema),
      is_closed: t.Integer({ maximum: 9007199254740991, description: 'Is-closed flag value.' }),
      order_id: t.Integer({ maximum: 9007199254740991, description: 'Order ID.' }),
      parent_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The parent ID for the transaction. Otherwise, null.',
        }),
      ),
      parent_txn_id: t.String({ description: 'Parent transaction business ID.' }),
      payment_id: t.Integer({ maximum: 9007199254740991, description: 'Payment ID.' }),
      transaction_id: t.Integer({ maximum: 9007199254740991, description: 'Transaction ID.' }),
      txn_id: t.String({ description: 'Transaction business ID.' }),
      txn_type: t.String({ description: 'Transaction type.' }),
    },
    {
      description:
        'Transaction interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
    },
  ),
)

export const SalesDataTransactionSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesDataTransactionInterfaceSchema, {
      description: 'Array of collection items.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  {
    description:
      'Transaction search result interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
  },
)

export const SalesRuleDataConditionExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\ConditionInterface',
  },
)

export const SalesRuleDataConditionInterfaceSchema = t.Recursive((Self) =>
  t.Object(
    {
      aggregator_type: t.Optional(t.String({ description: 'The aggregator type' })),
      attribute_name: t.Optional(t.String({ description: 'The attribute name of the condition' })),
      condition_type: t.String({ description: 'Condition type' }),
      conditions: t.Optional(t.Array(Self, { description: 'List of conditions' })),
      extension_attributes: t.Optional(SalesRuleDataConditionExtensionInterfaceSchema),
      operator: t.String({ description: 'The operator of the condition' }),
      value: t.String({ description: 'The value of the condition' }),
    },
    { description: 'Interface ConditionInterface' },
  ),
)

export const SalesRuleDataCouponExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponInterface',
  },
)

export const SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponGenerationSpecInterface',
  },
)

export const SalesRuleDataCouponGenerationSpecInterfaceSchema = t.Object(
  {
    delimiter: t.Optional(t.String({ description: 'The delimiter' })),
    delimiter_at_every: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The spacing where the delimiter should exist',
      }),
    ),
    extension_attributes: t.Optional(SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema),
    format: t.String({ description: 'Format of generated coupon code' }),
    length: t.Integer({ maximum: 9007199254740991, description: 'Length of coupon code' }),
    prefix: t.Optional(t.String({ description: 'The prefix' })),
    quantity: t.Integer({ maximum: 9007199254740991, description: 'Of coupons to generate' }),
    rule_id: t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the rule associated with the coupon',
    }),
    suffix: t.Optional(t.String({ description: 'The suffix' })),
  },
  { description: 'CouponGenerationSpecInterface' },
)

export const SalesRuleDataCouponInterfaceSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'Coupon code' })),
    coupon_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Coupon id' })),
    created_at: t.Optional(t.String({ description: 'When the coupon is created' })),
    expiration_date: t.Optional(t.String({ description: 'Expiration date' })),
    extension_attributes: t.Optional(SalesRuleDataCouponExtensionInterfaceSchema),
    is_primary: t.Boolean({
      description: "The coupon is primary coupon for the rule that it's associated with",
    }),
    rule_id: t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the rule associated with the coupon',
    }),
    times_used: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of times the coupon has been used',
    }),
    type: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Of coupon' })),
    usage_limit: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Usage limit' })),
    usage_per_customer: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Usage limit per customer' }),
    ),
  },
  { description: 'Interface CouponInterface' },
)

export const SalesRuleDataCouponMassDeleteResultInterfaceSchema = t.Object(
  {
    failed_items: t.Array(t.String(), { description: 'List of failed items.' }),
    missing_items: t.Array(t.String(), { description: 'List of missing items.' }),
  },
  { description: 'Coupon mass delete results interface.' },
)

export const SalesRuleDataCouponSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesRuleDataCouponInterfaceSchema, { description: 'Rules.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: '' },
)

export const SalesRuleDataRuleExtensionInterfaceSchema = t.Object(
  { reward_points_delta: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  {
    description: 'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleInterface',
  },
)

export const SalesRuleDataRuleLabelExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleLabelInterface',
  },
)

export const SalesRuleDataRuleLabelInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(SalesRuleDataRuleLabelExtensionInterfaceSchema),
    store_id: t.Integer({ maximum: 9007199254740991, description: 'StoreId' }),
    store_label: t.String({ description: 'The label for the store' }),
  },
  { description: 'Interface RuleLabelInterface' },
)

export const SalesRuleDataRuleInterfaceSchema = t.Object(
  {
    action_condition: t.Optional(SalesRuleDataConditionInterfaceSchema),
    apply_to_shipping: t.Boolean({ description: 'The rule applies to shipping' }),
    condition: t.Optional(SalesRuleDataConditionInterfaceSchema),
    coupon_type: t.String({ description: 'Coupon type' }),
    customer_group_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Ids of customer groups that the rule applies to',
    }),
    description: t.Optional(t.String({ description: 'Description' })),
    discount_amount: t.Number({ description: 'Discount amount' }),
    discount_qty: t.Optional(t.Number({ description: 'Maximum qty discount is applied' })),
    discount_step: t.Integer({ maximum: 9007199254740991, description: 'Discount step' }),
    extension_attributes: t.Optional(SalesRuleDataRuleExtensionInterfaceSchema),
    from_date: t.Optional(t.String({ description: 'The start date when the coupon is active' })),
    is_active: t.Boolean({ description: 'The coupon is active' }),
    is_advanced: t.Boolean({ description: 'Is this field needed' }),
    is_rss: t.Boolean({ description: 'Whether the rule is in RSS' }),
    name: t.Optional(t.String({ description: 'Rule name' })),
    product_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'Product ids' }),
    ),
    rule_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Rule id' })),
    simple_action: t.Optional(t.String({ description: 'Simple action of the rule' })),
    simple_free_shipping: t.Optional(t.String({ description: 'To grant free shipping' })),
    sort_order: t.Integer({ maximum: 9007199254740991, description: 'Sort order' }),
    stop_rules_processing: t.Boolean({ description: 'To stop rule processing' }),
    store_labels: t.Optional(
      t.Array(SalesRuleDataRuleLabelInterfaceSchema, { description: 'Display label' }),
    ),
    times_used: t.Integer({
      maximum: 9007199254740991,
      description: 'How many times the rule has been used',
    }),
    to_date: t.Optional(t.String({ description: 'The end date when the coupon is active' })),
    use_auto_generation: t.Boolean({ description: 'To auto generate coupon' }),
    uses_per_coupon: t.Integer({
      maximum: 9007199254740991,
      description: 'Limit of uses per coupon',
    }),
    uses_per_customer: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of uses per customer',
    }),
    website_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'A list of websites the rule applies to',
    }),
  },
  { description: 'Interface RuleInterface' },
)

export const SalesRuleDataRuleSearchResultInterfaceSchema = t.Object(
  {
    items: t.Array(SalesRuleDataRuleInterfaceSchema, { description: 'Rules.' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: '' },
)

export const SharedCatalogDataSharedCatalogInterfaceSchema = t.Object(
  {
    created_at: t.String({ description: 'Created time for Shared Catalog.' }),
    created_by: t.Integer({
      maximum: 9007199254740991,
      description: 'Admin id for Shared Catalog.',
    }),
    customer_group_id: t.Integer({ maximum: 9007199254740991, description: 'Customer Group Id.' }),
    description: t.String({ description: 'Shared Catalog description.' }),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID.' })),
    name: t.String({ description: 'Shared Catalog name.' }),
    store_id: t.Integer({ maximum: 9007199254740991, description: 'Store id for Shared Catalog.' }),
    tax_class_id: t.Integer({ maximum: 9007199254740991, description: 'Tax class id.' }),
    type: t.Integer({ maximum: 9007199254740991, description: 'Shared Catalog type.' }),
  },
  { description: 'SharedCatalogInterface interface.' },
)

export const SharedCatalogDataSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(SharedCatalogDataSharedCatalogInterfaceSchema, {
      description: 'Shared Catalog list.',
    }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for Shared Catalog search results.' },
)

export const StoreDataGroupExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\GroupInterface' },
)

export const StoreDataGroupInterfaceSchema = t.Object(
  {
    code: t.String({ description: 'Group code.' }),
    default_store_id: t.Integer({ maximum: 9007199254740991 }),
    extension_attributes: t.Optional(StoreDataGroupExtensionInterfaceSchema),
    id: t.Integer({ maximum: 9007199254740991 }),
    name: t.String(),
    root_category_id: t.Integer({ maximum: 9007199254740991 }),
    website_id: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Group interface' },
)

export const StoreDataStoreConfigExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreConfigInterface',
  },
)

export const StoreDataStoreConfigInterfaceSchema = t.Object(
  {
    base_currency_code: t.String({ description: 'Base currency code' }),
    base_link_url: t.String({ description: 'Base link URL for the store' }),
    base_media_url: t.String({ description: 'Base media URL for the store' }),
    base_static_url: t.String({ description: 'Base static URL for the store' }),
    base_url: t.String({ description: 'Base URL for the store' }),
    code: t.String({ description: 'Store code' }),
    default_display_currency_code: t.String({ description: 'Default display currency code' }),
    extension_attributes: t.Optional(StoreDataStoreConfigExtensionInterfaceSchema),
    id: t.Integer({ maximum: 9007199254740991, description: 'Store id' }),
    locale: t.String({ description: 'Store locale' }),
    secure_base_link_url: t.String({ description: 'Secure base link URL for the store' }),
    secure_base_media_url: t.String({ description: 'Secure base media URL for the store' }),
    secure_base_static_url: t.String({ description: 'Secure base static URL for the store' }),
    secure_base_url: t.String({ description: 'Secure base URL for the store' }),
    timezone: t.String({ description: 'Timezone of the store' }),
    website_id: t.Integer({ maximum: 9007199254740991, description: 'Website id of the store' }),
    weight_unit: t.String({ description: 'The unit of weight' }),
  },
  { description: 'StoreConfig interface' },
)

export const StoreDataStoreExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreInterface' },
)

export const StoreDataStoreInterfaceSchema = t.Object(
  {
    code: t.String(),
    extension_attributes: t.Optional(StoreDataStoreExtensionInterfaceSchema),
    id: t.Integer({ maximum: 9007199254740991 }),
    name: t.String({ description: 'Store name' }),
    store_group_id: t.Integer({ maximum: 9007199254740991 }),
    website_id: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Store interface' },
)

export const StoreDataWebsiteExtensionInterfaceSchema = t.Object(
  {},
  {
    description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\WebsiteInterface',
  },
)

export const StoreDataWebsiteInterfaceSchema = t.Object(
  {
    code: t.String(),
    default_group_id: t.Integer({ maximum: 9007199254740991 }),
    extension_attributes: t.Optional(StoreDataWebsiteExtensionInterfaceSchema),
    id: t.Integer({ maximum: 9007199254740991 }),
    name: t.String({ description: 'Website name' }),
  },
  { description: 'Website interface' },
)

export const TaxDataTaxClassExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxClassInterface' },
)

export const TaxDataTaxClassInterfaceSchema = t.Object(
  {
    class_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Tax class ID.' })),
    class_name: t.String({ description: 'Tax class name.' }),
    class_type: t.String({ description: 'Tax class type.' }),
    extension_attributes: t.Optional(TaxDataTaxClassExtensionInterfaceSchema),
  },
  { description: 'Tax class interface.' },
)

export const TaxDataTaxClassSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(TaxDataTaxClassInterfaceSchema, { description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for tax class search results.' },
)

export const TaxDataTaxRateExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateInterface' },
)

export const TaxDataTaxRateTitleExtensionInterfaceSchema = t.Object(
  {},
  {
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateTitleInterface',
  },
)

export const TaxDataTaxRateTitleInterfaceSchema = t.Object(
  {
    extension_attributes: t.Optional(TaxDataTaxRateTitleExtensionInterfaceSchema),
    store_id: t.String({ description: 'Store id' }),
    value: t.String({ description: 'Title value' }),
  },
  { description: 'Tax rate title interface.' },
)

export const TaxDataTaxRateInterfaceSchema = t.Object(
  {
    code: t.String({ description: 'Tax rate code' }),
    extension_attributes: t.Optional(TaxDataTaxRateExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id' })),
    rate: t.Number({ description: 'Tax rate in percentage' }),
    region_name: t.Optional(t.String({ description: 'Region name' })),
    tax_country_id: t.String({ description: 'Country id' }),
    tax_postcode: t.Optional(t.String({ description: 'Postcode' })),
    tax_region_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Region id' })),
    titles: t.Optional(
      t.Array(TaxDataTaxRateTitleInterfaceSchema, { description: 'Tax rate titles' }),
    ),
    zip_from: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Zip range from' })),
    zip_is_range: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Zip is range' })),
    zip_to: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Zip range to' })),
  },
  { description: 'Tax rate interface.' },
)

export const TaxDataTaxRateSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(TaxDataTaxRateInterfaceSchema, { description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for tax rate search results.' },
)

export const TaxDataTaxRuleExtensionInterfaceSchema = t.Object(
  {},
  { description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRuleInterface' },
)

export const TaxDataTaxRuleInterfaceSchema = t.Object(
  {
    calculate_subtotal: t.Optional(t.Boolean({ description: 'Calculate subtotal.' })),
    code: t.String({ description: 'Tax rule code' }),
    customer_tax_class_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Customer tax class id',
    }),
    extension_attributes: t.Optional(TaxDataTaxRuleExtensionInterfaceSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id' })),
    position: t.Integer({ maximum: 9007199254740991, description: 'Sort order.' }),
    priority: t.Integer({ maximum: 9007199254740991, description: 'Priority' }),
    product_tax_class_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Product tax class id',
    }),
    tax_rate_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Tax rate ids',
    }),
  },
  { description: 'Tax rule interface.' },
)

export const TaxDataTaxRuleSearchResultsInterfaceSchema = t.Object(
  {
    items: t.Array(TaxDataTaxRuleInterfaceSchema, { description: 'Items' }),
    search_criteria: FrameworkSearchCriteriaInterfaceSchema,
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total count.' }),
  },
  { description: 'Interface for tax rule search results.' },
)

export const TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema = t.Object(
  {
    city: t.String(),
    collection_point_id: t.String(),
    country: t.String(),
    entity_id: t.Integer({ maximum: 9007199254740991 }),
    name: t.String(),
    opening_hours: t.Array(t.String()),
    postcode: t.String(),
    recipient_address_id: t.Integer({ maximum: 9007199254740991 }),
    region: t.String(),
    selected: t.Boolean(),
    shipping_experiences: t.Array(t.String()),
    street: t.Array(t.String()),
  },
  { description: 'Temando Quote Collection Point Interface – Checkout/Quoting' },
)

export const TemandoShippingDataCollectionPointSearchRequestInterfaceSchema = t.Object(
  {
    country_id: t.String(),
    pending: t.Boolean(),
    postcode: t.String(),
    shipping_address_id: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Temando Collection Point Search Request Interface' },
)
