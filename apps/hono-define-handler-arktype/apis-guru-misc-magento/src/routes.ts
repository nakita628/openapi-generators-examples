import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AnalyticsDataLinkInterfaceSchema = type({
  initialization_vector: 'string',
  url: 'string',
}).describe(
  'Interface LinkInterface Represents link with collected data and initialized vector for decryption.',
)

export type AnalyticsDataLinkInterface = typeof AnalyticsDataLinkInterfaceSchema.infer

export const AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\BulkSummaryInterface',
)

export type AsynchronousOperationsDataBulkSummaryExtensionInterface =
  typeof AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema.infer

export const AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema = type({
  error_code: type('number.integer').describe('Error code'),
  id: type('number.integer').describe('Id'),
  result_message: type('string').describe('Result message'),
  status: type('number.integer').describe('Operation status'),
}).describe(
  "Getter Class OperationsStatusInterface Instead of OperationInterface this class don't provide all operation data and not responsive to set any data, just to get operation data without serialized_data and result_serialized_data",
)

export type AsynchronousOperationsDataSummaryOperationStatusInterface =
  typeof AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema.infer

export const AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema = type({
  bulk_id: type('string').describe('Bulk uuid'),
  description: type('string').describe('Bulk description'),
  'extension_attributes?': AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema,
  operation_count: type('number.integer').describe(
    'Total number of operations scheduled in scope of this bulk',
  ),
  operations_list: type(AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema)
    .array()
    .describe('List of operation with statuses (short data).'),
  start_time: type('string').describe('Bulk scheduled time'),
  user_id: type('number.integer').describe('User id'),
}).describe(
  'Interface BulkStatusInterface Bulk summary data with list of operations items summary data.',
)

export type AsynchronousOperationsDataBulkOperationsStatusInterface =
  typeof AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema.infer

export const AsynchronousOperationsDataOperationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\OperationInterface',
)

export type AsynchronousOperationsDataOperationExtensionInterface =
  typeof AsynchronousOperationsDataOperationExtensionInterfaceSchema.infer

export const AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema = type({
  bulk_uuid: type('string').describe('Bulk uuid'),
  error_code: type('number.integer').describe('Error code'),
  'extension_attributes?': AsynchronousOperationsDataOperationExtensionInterfaceSchema,
  id: type('number.integer').describe('Id'),
  result_message: type('string').describe('Result message'),
  result_serialized_data: type('string').describe('Serialized Data'),
  serialized_data: type('string').describe('Data'),
  status: type('number.integer').describe('Operation status'),
  topic_name: type('string').describe('Queue Topic'),
}).describe('')

export type AsynchronousOperationsDataDetailedOperationStatusInterface =
  typeof AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema.infer

export const AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema = type({
  bulk_id: type('string').describe('Bulk uuid'),
  description: type('string').describe('Bulk description'),
  'extension_attributes?': AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema,
  operation_count: type('number.integer').describe(
    'Total number of operations scheduled in scope of this bulk',
  ),
  operations_list: type(AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema)
    .array()
    .describe('Operations list.'),
  start_time: type('string').describe('Bulk scheduled time'),
  user_id: type('number.integer').describe('User id'),
}).describe(
  'Interface BulkStatusInterface Bulk summary data with list of operations items full data.',
)

export type AsynchronousOperationsDataDetailedBulkOperationsStatusInterface =
  typeof AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema.infer

export const BundleDataBundleOptionExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\BundleOptionInterface',
)

export type BundleDataBundleOptionExtensionInterface =
  typeof BundleDataBundleOptionExtensionInterfaceSchema.infer

export const BundleDataBundleOptionInterfaceSchema = type({
  'extension_attributes?': BundleDataBundleOptionExtensionInterfaceSchema,
  option_id: type('number.integer').describe('Bundle option id.'),
  option_qty: type('number.integer').describe('Bundle option quantity.'),
  option_selections: type('number.integer[]').describe('Bundle option selection ids.'),
}).describe('Interface BundleOptionInterface')

export type BundleDataBundleOptionInterface = typeof BundleDataBundleOptionInterfaceSchema.infer

export const BundleDataLinkExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\LinkInterface',
)

export type BundleDataLinkExtensionInterface = typeof BundleDataLinkExtensionInterfaceSchema.infer

export const BundleDataLinkInterfaceSchema = type({
  'can_change_quantity?': type('number.integer').describe('Whether quantity could be changed'),
  'extension_attributes?': BundleDataLinkExtensionInterfaceSchema,
  'id?': type('string').describe('The identifier'),
  is_default: type('boolean').describe('Is default'),
  'option_id?': type('number.integer').describe('Option id'),
  'position?': type('number.integer').describe('Position'),
  price: type('number').describe('Price'),
  price_type: type('number.integer').describe('Price type'),
  'qty?': type('number').describe('Qty'),
  'sku?': type('string').describe('Linked product sku'),
}).describe('Interface LinkInterface')

export type BundleDataLinkInterface = typeof BundleDataLinkInterfaceSchema.infer

export const BundleDataOptionExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionInterface',
)

export type BundleDataOptionExtensionInterface =
  typeof BundleDataOptionExtensionInterfaceSchema.infer

export const BundleDataOptionInterfaceSchema = type({
  'extension_attributes?': BundleDataOptionExtensionInterfaceSchema,
  'option_id?': type('number.integer').describe('Option id'),
  'position?': type('number.integer').describe('Option position'),
  'product_links?': type(BundleDataLinkInterfaceSchema).array().describe('Product links'),
  'required?': type('boolean').describe('Is required option'),
  'sku?': type('string').describe('Product sku'),
  'title?': type('string').describe('Option title'),
  'type?': type('string').describe('Input type'),
}).describe('Interface OptionInterface')

export type BundleDataOptionInterface = typeof BundleDataOptionInterfaceSchema.infer

export const BundleDataOptionTypeExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionTypeInterface',
)

export type BundleDataOptionTypeExtensionInterface =
  typeof BundleDataOptionTypeExtensionInterfaceSchema.infer

export const BundleDataOptionTypeInterfaceSchema = type({
  code: type('string').describe('Type code'),
  'extension_attributes?': BundleDataOptionTypeExtensionInterfaceSchema,
  label: type('string').describe('Type label'),
}).describe('Interface OptionTypeInterface')

export type BundleDataOptionTypeInterface = typeof BundleDataOptionTypeInterfaceSchema.infer

export const CatalogDataBasePriceExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\BasePriceInterface',
)

export type CatalogDataBasePriceExtensionInterface =
  typeof CatalogDataBasePriceExtensionInterfaceSchema.infer

export const CatalogDataBasePriceInterfaceSchema = type({
  'extension_attributes?': CatalogDataBasePriceExtensionInterfaceSchema,
  price: type('number').describe('Price.'),
  sku: type('string').describe('SKU.'),
  store_id: type('number.integer').describe('Store id.'),
}).describe('Price interface.')

export type CatalogDataBasePriceInterface = typeof CatalogDataBasePriceInterfaceSchema.infer

export const FrameworkAttributeInterfaceSchema = type({
  attribute_code: type('string').describe('Attribute code'),
  value: type('string').describe('Attribute value'),
}).describe('Interface for custom attribute value.')

export type FrameworkAttributeInterface = typeof FrameworkAttributeInterfaceSchema.infer

export const CatalogDataEavAttributeExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\EavAttributeInterface',
)

export type CatalogDataEavAttributeExtensionInterface =
  typeof CatalogDataEavAttributeExtensionInterfaceSchema.infer

export const EavDataAttributeFrontendLabelInterfaceSchema = type({
  'label?': type('string').describe('Option label'),
  'store_id?': type('number.integer').describe('Store id'),
}).describe('Interface AttributeFrontendLabelInterface')

export type EavDataAttributeFrontendLabelInterface =
  typeof EavDataAttributeFrontendLabelInterfaceSchema.infer

export const EavDataAttributeOptionLabelInterfaceSchema = type({
  'label?': type('string').describe('Option label'),
  'store_id?': type('number.integer').describe('Store id'),
}).describe('Interface AttributeOptionLabelInterface')

export type EavDataAttributeOptionLabelInterface =
  typeof EavDataAttributeOptionLabelInterfaceSchema.infer

export const EavDataAttributeOptionInterfaceSchema = type({
  'is_default?': type('boolean').describe('Default'),
  label: type('string').describe('Option label'),
  'sort_order?': type('number.integer').describe('Option order'),
  'store_labels?': type(EavDataAttributeOptionLabelInterfaceSchema)
    .array()
    .describe('Option label for store scopes'),
  value: type('string').describe('Option value'),
}).describe('Created from:')

export type EavDataAttributeOptionInterface = typeof EavDataAttributeOptionInterfaceSchema.infer

export const EavDataAttributeValidationRuleInterfaceSchema = type({
  key: type('string').describe('Object key'),
  value: type('string').describe('Object value'),
}).describe('Interface AttributeValidationRuleInterface')

export type EavDataAttributeValidationRuleInterface =
  typeof EavDataAttributeValidationRuleInterfaceSchema.infer

export const CatalogDataCategoryAttributeInterfaceSchema = type({
  'apply_to?': type('string[]').describe('Apply to value for the element'),
  attribute_code: type('string').describe('Code of the attribute.'),
  'attribute_id?': type('number.integer').describe('Id of the attribute.'),
  'backend_model?': type('string').describe('Backend model'),
  'backend_type?': type('string').describe('Backend type.'),
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'default_frontend_label?': type('string').describe('Frontend label for default store'),
  'default_value?': type('string').describe('Default value for the element.'),
  entity_type_id: type('string').describe('Entity type id'),
  'extension_attributes?': CatalogDataEavAttributeExtensionInterfaceSchema,
  'frontend_class?': type('string').describe('Frontend class of attribute'),
  frontend_input: type('string').describe('HTML for input element.'),
  frontend_labels: type(EavDataAttributeFrontendLabelInterfaceSchema)
    .array()
    .describe('Frontend label for each store'),
  'is_comparable?': type('string').describe('The attribute can be compared on the frontend'),
  'is_filterable?': type('boolean').describe('It used in layered navigation'),
  'is_filterable_in_grid?': type('boolean').describe('It is filterable in catalog product grid'),
  'is_filterable_in_search?': type('boolean').describe(
    'It is used in search results layered navigation',
  ),
  'is_html_allowed_on_front?': type('boolean').describe(
    'The HTML tags are allowed on the frontend',
  ),
  is_required: type('boolean').describe('Attribute is required.'),
  'is_searchable?': type('string').describe('The attribute can be used in Quick Search'),
  'is_unique?': type('string').describe('This is a unique attribute'),
  'is_used_for_promo_rules?': type('string').describe('The attribute can be used for promo rules'),
  'is_used_in_grid?': type('boolean').describe('It is used in catalog product grid'),
  'is_user_defined?': type('boolean').describe('Current attribute has been defined by a user.'),
  'is_visible?': type('boolean').describe('Attribute is visible on frontend.'),
  'is_visible_in_advanced_search?': type('string').describe(
    'The attribute can be used in Advanced Search',
  ),
  'is_visible_in_grid?': type('boolean').describe('It is visible in catalog product grid'),
  'is_visible_on_front?': type('string').describe('The attribute is visible on the frontend'),
  'is_wysiwyg_enabled?': type('boolean').describe('WYSIWYG flag'),
  'note?': type('string').describe('The note attribute for the element.'),
  'options?': type(EavDataAttributeOptionInterfaceSchema)
    .array()
    .describe('Options of the attribute (key => value pairs for select)'),
  'position?': type('number.integer').describe('Position'),
  'scope?': type('string').describe('Attribute scope'),
  'source_model?': type('string').describe('Source model'),
  'used_for_sort_by?': type('boolean').describe('It is used for sorting in product listing'),
  'used_in_product_listing?': type('string').describe(
    'The attribute can be used in product listing',
  ),
  'validation_rules?': type(EavDataAttributeValidationRuleInterfaceSchema)
    .array()
    .describe('Validation rules.'),
}).describe('')

export type CatalogDataCategoryAttributeInterface =
  typeof CatalogDataCategoryAttributeInterfaceSchema.infer

export const FrameworkFilterSchema = type({
  'condition_type?': type('string').describe('Condition type'),
  field: type('string').describe('Field'),
  value: type('string').describe('Value'),
}).describe('Filter which can be used by any methods from service layer.')

export type FrameworkFilter = typeof FrameworkFilterSchema.infer

export const FrameworkSearchFilterGroupSchema = type({
  'filters?': type(FrameworkFilterSchema).array().describe('A list of filters in this group'),
}).describe('Groups two or more filters together using a logical OR')

export type FrameworkSearchFilterGroup = typeof FrameworkSearchFilterGroupSchema.infer

export const FrameworkSortOrderSchema = type({
  direction: type('string').describe('Sorting direction.'),
  field: type('string').describe('Sorting field.'),
}).describe('Data object for sort order.')

export type FrameworkSortOrder = typeof FrameworkSortOrderSchema.infer

export const FrameworkSearchCriteriaInterfaceSchema = type({
  'current_page?': type('number.integer').describe('Current page.'),
  filter_groups: type(FrameworkSearchFilterGroupSchema)
    .array()
    .describe('A list of filter groups.'),
  'page_size?': type('number.integer').describe('Page size.'),
  'sort_orders?': type(FrameworkSortOrderSchema).array().describe('Sort order.'),
}).describe('Search criteria interface.')

export type FrameworkSearchCriteriaInterface = typeof FrameworkSearchCriteriaInterfaceSchema.infer

export const CatalogDataCategoryAttributeSearchResultsInterfaceSchema = type({
  items: type(CatalogDataCategoryAttributeInterfaceSchema).array().describe('Attributes list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('')

export type CatalogDataCategoryAttributeSearchResultsInterface =
  typeof CatalogDataCategoryAttributeSearchResultsInterfaceSchema.infer

export const CatalogDataCategoryExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryInterface',
)

export type CatalogDataCategoryExtensionInterface =
  typeof CatalogDataCategoryExtensionInterfaceSchema.infer

export const CatalogDataCategoryInterfaceSchema = type({
  'available_sort_by?': 'string[]',
  'children?': 'string',
  'created_at?': 'string',
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'extension_attributes?': CatalogDataCategoryExtensionInterfaceSchema,
  'id?': 'number.integer',
  'include_in_menu?': 'boolean',
  'is_active?': type('boolean').describe('Whether category is active'),
  'level?': type('number.integer').describe('Category level'),
  'name?': type('string').describe('Category name'),
  'parent_id?': type('number.integer').describe('Parent category ID'),
  'path?': 'string',
  'position?': type('number.integer').describe('Category position'),
  'updated_at?': 'string',
}).describe('')

export type CatalogDataCategoryInterface = typeof CatalogDataCategoryInterfaceSchema.infer

export const CatalogDataCategoryLinkExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryLinkInterface',
)

export type CatalogDataCategoryLinkExtensionInterface =
  typeof CatalogDataCategoryLinkExtensionInterfaceSchema.infer

export const CatalogDataCategoryLinkInterfaceSchema = type({
  category_id: type('string').describe('Category id'),
  'extension_attributes?': CatalogDataCategoryLinkExtensionInterfaceSchema,
  'position?': 'number.integer',
}).describe('')

export type CatalogDataCategoryLinkInterface = typeof CatalogDataCategoryLinkInterfaceSchema.infer

export const CatalogDataCategoryProductLinkExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryProductLinkInterface',
)

export type CatalogDataCategoryProductLinkExtensionInterface =
  typeof CatalogDataCategoryProductLinkExtensionInterfaceSchema.infer

export const CatalogDataCategoryProductLinkInterfaceSchema = type({
  category_id: type('string').describe('Category id'),
  'extension_attributes?': CatalogDataCategoryProductLinkExtensionInterfaceSchema,
  'position?': 'number.integer',
  'sku?': 'string',
}).describe('')

export type CatalogDataCategoryProductLinkInterface =
  typeof CatalogDataCategoryProductLinkInterfaceSchema.infer

export const CatalogDataCategorySearchResultsInterfaceSchema = type({
  items: type(CatalogDataCategoryInterfaceSchema).array().describe('Categories'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('')

export type CatalogDataCategorySearchResultsInterface =
  typeof CatalogDataCategorySearchResultsInterfaceSchema.infer

export const CatalogDataCategoryTreeInterfaceSchema = scope({
  CatalogDataCategoryTreeInterfaceSchema: [
    {
      children_data: 'CatalogDataCategoryTreeInterfaceSchema[]',
      'id?': 'number.integer',
      is_active: ['boolean', '@', 'Whether category is active'],
      level: ['number.integer', '@', 'Category level'],
      name: ['string', '@', 'Category name'],
      parent_id: ['number.integer', '@', 'Parent category ID'],
      position: ['number.integer', '@', 'Category position'],
      product_count: ['number.integer', '@', 'Product count'],
    },
    '@',
    '',
  ],
}).export().CatalogDataCategoryTreeInterfaceSchema

export type CatalogDataCategoryTreeInterface = typeof CatalogDataCategoryTreeInterfaceSchema.infer

export const CatalogDataCostExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CostInterface',
)

export type CatalogDataCostExtensionInterface = typeof CatalogDataCostExtensionInterfaceSchema.infer

export const CatalogDataCostInterfaceSchema = type({
  cost: type('number').describe('Cost value.'),
  'extension_attributes?': CatalogDataCostExtensionInterfaceSchema,
  sku: type('string').describe('SKU.'),
  store_id: type('number.integer').describe('Store id.'),
}).describe('Cost interface.')

export type CatalogDataCostInterface = typeof CatalogDataCostInterfaceSchema.infer

export const FrameworkDataImageContentInterfaceSchema = type({
  base64_encoded_data: type('string').describe('Media data (base64 encoded content)'),
  name: type('string').describe('Image name'),
  type: type('string').describe('MIME type'),
}).describe('Image Content data interface')

export type FrameworkDataImageContentInterface =
  typeof FrameworkDataImageContentInterfaceSchema.infer

export const CatalogDataCustomOptionExtensionInterfaceSchema = type({
  'file_info?': FrameworkDataImageContentInterfaceSchema,
}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CustomOptionInterface',
)

export type CatalogDataCustomOptionExtensionInterface =
  typeof CatalogDataCustomOptionExtensionInterfaceSchema.infer

export const CatalogDataCustomOptionInterfaceSchema = type({
  'extension_attributes?': CatalogDataCustomOptionExtensionInterfaceSchema,
  option_id: type('string').describe('Option id'),
  option_value: type('string').describe('Option value'),
}).describe('Interface CustomOptionInterface')

export type CatalogDataCustomOptionInterface = typeof CatalogDataCustomOptionInterfaceSchema.infer

export const CatalogDataPriceUpdateResultExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface',
)

export type CatalogDataPriceUpdateResultExtensionInterface =
  typeof CatalogDataPriceUpdateResultExtensionInterfaceSchema.infer

export const CatalogDataPriceUpdateResultInterfaceSchema = type({
  'extension_attributes?': CatalogDataPriceUpdateResultExtensionInterfaceSchema,
  message: type('string').describe(
    'Error message, that contains description of error occurred during price update.',
  ),
  parameters: type('string[]').describe(
    'Parameters, that could be displayed in error message placeholders.',
  ),
}).describe('Interface returned in case of incorrect price passed to efficient price API.')

export type CatalogDataPriceUpdateResultInterface =
  typeof CatalogDataPriceUpdateResultInterfaceSchema.infer

export const CatalogDataProductAttributeInterfaceSchema = type({
  'apply_to?': type('string[]').describe('Apply to value for the element'),
  attribute_code: type('string').describe('Code of the attribute.'),
  'attribute_id?': type('number.integer').describe('Id of the attribute.'),
  'backend_model?': type('string').describe('Backend model'),
  'backend_type?': type('string').describe('Backend type.'),
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'default_frontend_label?': type('string').describe('Frontend label for default store'),
  'default_value?': type('string').describe('Default value for the element.'),
  entity_type_id: type('string').describe('Entity type id'),
  'extension_attributes?': CatalogDataEavAttributeExtensionInterfaceSchema,
  'frontend_class?': type('string').describe('Frontend class of attribute'),
  frontend_input: type('string').describe('HTML for input element.'),
  frontend_labels: type(EavDataAttributeFrontendLabelInterfaceSchema)
    .array()
    .describe('Frontend label for each store'),
  'is_comparable?': type('string').describe('The attribute can be compared on the frontend'),
  'is_filterable?': type('boolean').describe('It used in layered navigation'),
  'is_filterable_in_grid?': type('boolean').describe('It is filterable in catalog product grid'),
  'is_filterable_in_search?': type('boolean').describe(
    'It is used in search results layered navigation',
  ),
  'is_html_allowed_on_front?': type('boolean').describe(
    'The HTML tags are allowed on the frontend',
  ),
  is_required: type('boolean').describe('Attribute is required.'),
  'is_searchable?': type('string').describe('The attribute can be used in Quick Search'),
  'is_unique?': type('string').describe('This is a unique attribute'),
  'is_used_for_promo_rules?': type('string').describe('The attribute can be used for promo rules'),
  'is_used_in_grid?': type('boolean').describe('It is used in catalog product grid'),
  'is_user_defined?': type('boolean').describe('Current attribute has been defined by a user.'),
  'is_visible?': type('boolean').describe('Attribute is visible on frontend.'),
  'is_visible_in_advanced_search?': type('string').describe(
    'The attribute can be used in Advanced Search',
  ),
  'is_visible_in_grid?': type('boolean').describe('It is visible in catalog product grid'),
  'is_visible_on_front?': type('string').describe('The attribute is visible on the frontend'),
  'is_wysiwyg_enabled?': type('boolean').describe('WYSIWYG flag'),
  'note?': type('string').describe('The note attribute for the element.'),
  'options?': type(EavDataAttributeOptionInterfaceSchema)
    .array()
    .describe('Options of the attribute (key => value pairs for select)'),
  'position?': type('number.integer').describe('Position'),
  'scope?': type('string').describe('Attribute scope'),
  'source_model?': type('string').describe('Source model'),
  'used_for_sort_by?': type('boolean').describe('It is used for sorting in product listing'),
  'used_in_product_listing?': type('string').describe(
    'The attribute can be used in product listing',
  ),
  'validation_rules?': type(EavDataAttributeValidationRuleInterfaceSchema)
    .array()
    .describe('Validation rules.'),
}).describe('')

export type CatalogDataProductAttributeInterface =
  typeof CatalogDataProductAttributeInterfaceSchema.infer

export const FrameworkDataVideoContentInterfaceSchema = type({
  media_type: type('string').describe('MIME type'),
  video_description: type('string').describe('Video Description'),
  video_metadata: type('string').describe('Metadata'),
  video_provider: type('string').describe('Provider'),
  video_title: type('string').describe('Title'),
  video_url: type('string').describe('Video URL'),
}).describe('Video Content data interface')

export type FrameworkDataVideoContentInterface =
  typeof FrameworkDataVideoContentInterfaceSchema.infer

export const CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema = type({
  'video_content?': FrameworkDataVideoContentInterfaceSchema,
}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeMediaGalleryEntryInterface',
)

export type CatalogDataProductAttributeMediaGalleryEntryExtensionInterface =
  typeof CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema.infer

export const CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema = type({
  'content?': FrameworkDataImageContentInterfaceSchema,
  disabled: type('boolean').describe('If gallery entry is hidden from product page'),
  'extension_attributes?': CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema,
  'file?': type('string').describe('File path'),
  'id?': type('number.integer').describe('Gallery entry ID'),
  label: type('string').describe('Gallery entry alternative text'),
  media_type: type('string').describe('Media type'),
  position: type('number.integer').describe('Gallery entry position (sort order)'),
  types: type('string[]').describe('Gallery entry image types (thumbnail, image, small_image etc)'),
}).describe('')

export type CatalogDataProductAttributeMediaGalleryEntryInterface =
  typeof CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema.infer

export const CatalogDataProductAttributeSearchResultsInterfaceSchema = type({
  items: type(CatalogDataProductAttributeInterfaceSchema).array().describe('Attributes list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('')

export type CatalogDataProductAttributeSearchResultsInterface =
  typeof CatalogDataProductAttributeSearchResultsInterfaceSchema.infer

export const CatalogDataProductAttributeTypeExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeTypeInterface',
)

export type CatalogDataProductAttributeTypeExtensionInterface =
  typeof CatalogDataProductAttributeTypeExtensionInterfaceSchema.infer

export const CatalogDataProductAttributeTypeInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductAttributeTypeExtensionInterfaceSchema,
  label: type('string').describe('Type label'),
  value: type('string').describe('Value'),
}).describe('')

export type CatalogDataProductAttributeTypeInterface =
  typeof CatalogDataProductAttributeTypeInterfaceSchema.infer

export const CatalogDataProductCustomOptionExtensionInterfaceSchema = type({
  'vertex_flex_field?': 'string',
}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionInterface',
)

export type CatalogDataProductCustomOptionExtensionInterface =
  typeof CatalogDataProductCustomOptionExtensionInterfaceSchema.infer

export const CatalogDataProductCustomOptionValuesInterfaceSchema = type({
  'option_type_id?': type('number.integer').describe('Option type id'),
  price: type('number').describe('Price'),
  price_type: type('string').describe('Price type'),
  'sku?': type('string').describe('Sku'),
  sort_order: type('number.integer').describe('Sort order'),
  title: type('string').describe('Option title'),
}).describe('')

export type CatalogDataProductCustomOptionValuesInterface =
  typeof CatalogDataProductCustomOptionValuesInterfaceSchema.infer

export const CatalogDataProductCustomOptionInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductCustomOptionExtensionInterfaceSchema,
  'file_extension?': 'string',
  'image_size_x?': 'number.integer',
  'image_size_y?': 'number.integer',
  is_require: type('boolean').describe('Is require'),
  'max_characters?': 'number.integer',
  'option_id?': type('number.integer').describe('Option id'),
  'price?': type('number').describe('Price'),
  'price_type?': type('string').describe('Price type'),
  product_sku: type('string').describe('Product SKU'),
  'sku?': type('string').describe('Sku'),
  sort_order: type('number.integer').describe('Sort order'),
  title: type('string').describe('Option title'),
  type: type('string').describe('Option type'),
  'values?': type(CatalogDataProductCustomOptionValuesInterfaceSchema).array(),
}).describe('')

export type CatalogDataProductCustomOptionInterface =
  typeof CatalogDataProductCustomOptionInterfaceSchema.infer

export const CatalogDataProductCustomOptionTypeExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionTypeInterface',
)

export type CatalogDataProductCustomOptionTypeExtensionInterface =
  typeof CatalogDataProductCustomOptionTypeExtensionInterfaceSchema.infer

export const CatalogDataProductCustomOptionTypeInterfaceSchema = type({
  code: type('string').describe('Option type code'),
  'extension_attributes?': CatalogDataProductCustomOptionTypeExtensionInterfaceSchema,
  group: type('string').describe('Option type group'),
  label: type('string').describe('Option type label'),
}).describe('')

export type CatalogDataProductCustomOptionTypeInterface =
  typeof CatalogDataProductCustomOptionTypeInterfaceSchema.infer

export const ConfigurableProductDataOptionExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionInterface',
)

export type ConfigurableProductDataOptionExtensionInterface =
  typeof ConfigurableProductDataOptionExtensionInterfaceSchema.infer

export const ConfigurableProductDataOptionValueExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionValueInterface',
)

export type ConfigurableProductDataOptionValueExtensionInterface =
  typeof ConfigurableProductDataOptionValueExtensionInterfaceSchema.infer

export const ConfigurableProductDataOptionValueInterfaceSchema = type({
  'extension_attributes?': ConfigurableProductDataOptionValueExtensionInterfaceSchema,
  value_index: 'number.integer',
}).describe('Interface OptionValueInterface')

export type ConfigurableProductDataOptionValueInterface =
  typeof ConfigurableProductDataOptionValueInterfaceSchema.infer

export const ConfigurableProductDataOptionInterfaceSchema = type({
  'attribute_id?': 'string',
  'extension_attributes?': ConfigurableProductDataOptionExtensionInterfaceSchema,
  'id?': 'number.integer',
  'is_use_default?': 'boolean',
  'label?': 'string',
  'position?': 'number.integer',
  'product_id?': 'number.integer',
  'values?': type(ConfigurableProductDataOptionValueInterfaceSchema).array(),
}).describe('Interface OptionInterface')

export type ConfigurableProductDataOptionInterface =
  typeof ConfigurableProductDataOptionInterfaceSchema.infer

export const DownloadableDataLinkExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\LinkInterface',
)

export type DownloadableDataLinkExtensionInterface =
  typeof DownloadableDataLinkExtensionInterfaceSchema.infer

export const DownloadableDataFileContentExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\File\\ContentInterface',
)

export type DownloadableDataFileContentExtensionInterface =
  typeof DownloadableDataFileContentExtensionInterfaceSchema.infer

export const DownloadableDataFileContentInterfaceSchema = type({
  'extension_attributes?': DownloadableDataFileContentExtensionInterfaceSchema,
  file_data: type('string').describe('Data (base64 encoded content)'),
  name: type('string').describe('File name'),
}).describe('')

export type DownloadableDataFileContentInterface =
  typeof DownloadableDataFileContentInterfaceSchema.infer

export const DownloadableDataLinkInterfaceSchema = type({
  'extension_attributes?': DownloadableDataLinkExtensionInterfaceSchema,
  'id?': type('number.integer').describe('Sample(or link) id'),
  is_shareable: type('number.integer').describe('Shareable status'),
  'link_file?': type('string').describe('relative file path'),
  'link_file_content?': DownloadableDataFileContentInterfaceSchema,
  link_type: 'string',
  'link_url?': type('string').describe("Link url or null when type is 'file'"),
  'number_of_downloads?': type('number.integer').describe('Of downloads per user'),
  price: type('number').describe('Price'),
  'sample_file?': type('string').describe('relative file path'),
  'sample_file_content?': DownloadableDataFileContentInterfaceSchema,
  sample_type: 'string',
  'sample_url?': type('string').describe('file URL'),
  sort_order: 'number.integer',
  'title?': 'string',
}).describe('')

export type DownloadableDataLinkInterface = typeof DownloadableDataLinkInterfaceSchema.infer

export const DownloadableDataSampleExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\SampleInterface',
)

export type DownloadableDataSampleExtensionInterface =
  typeof DownloadableDataSampleExtensionInterfaceSchema.infer

export const DownloadableDataSampleInterfaceSchema = type({
  'extension_attributes?': DownloadableDataSampleExtensionInterfaceSchema,
  'id?': type('number.integer').describe('Sample(or link) id'),
  'sample_file?': type('string').describe('relative file path'),
  'sample_file_content?': DownloadableDataFileContentInterfaceSchema,
  sample_type: 'string',
  'sample_url?': type('string').describe('file URL'),
  sort_order: type('number.integer').describe('Order index for sample'),
  title: type('string').describe('Title'),
}).describe('')

export type DownloadableDataSampleInterface = typeof DownloadableDataSampleInterfaceSchema.infer

export const GiftCardDataGiftcardAmountExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftcardAmountInterface',
)

export type GiftCardDataGiftcardAmountExtensionInterface =
  typeof GiftCardDataGiftcardAmountExtensionInterfaceSchema.infer

export const GiftCardDataGiftcardAmountInterfaceSchema = type({
  attribute_id: 'number.integer',
  'extension_attributes?': GiftCardDataGiftcardAmountExtensionInterfaceSchema,
  value: 'number',
  website_id: 'number.integer',
  website_value: 'number',
}).describe(
  'Interface GiftcardAmountInterface: this interface is used to serialize and deserialize EAV attribute giftcard_amounts',
)

export type GiftCardDataGiftcardAmountInterface =
  typeof GiftCardDataGiftcardAmountInterfaceSchema.infer

export const CatalogInventoryDataStockItemExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockItemInterface',
)

export type CatalogInventoryDataStockItemExtensionInterface =
  typeof CatalogInventoryDataStockItemExtensionInterfaceSchema.infer

export const CatalogInventoryDataStockItemInterfaceSchema = type({
  backorders: type('number.integer').describe('Backorders status'),
  enable_qty_increments: type('boolean').describe('Whether Quantity Increments is enabled'),
  'extension_attributes?': CatalogInventoryDataStockItemExtensionInterfaceSchema,
  is_decimal_divided: 'boolean',
  is_in_stock: type('boolean').describe('Stock Availability'),
  is_qty_decimal: 'boolean',
  'item_id?': 'number.integer',
  low_stock_date: 'string',
  manage_stock: type('boolean').describe('Can Manage Stock'),
  max_sale_qty: type('number').describe('Maximum Qty Allowed in Shopping Cart data wrapper'),
  min_qty: type('number').describe('Minimal quantity available for item status in stock'),
  min_sale_qty: type('number').describe(
    'Minimum Qty Allowed in Shopping Cart or NULL when there is no limitation',
  ),
  notify_stock_qty: type('number').describe('Notify for Quantity Below data wrapper'),
  'product_id?': 'number.integer',
  qty: 'number',
  qty_increments: type('number').describe('Quantity Increments data wrapper'),
  show_default_notification_message: 'boolean',
  'stock_id?': type('number.integer').describe('Stock identifier'),
  stock_status_changed_auto: 'number.integer',
  use_config_backorders: 'boolean',
  use_config_enable_qty_inc: 'boolean',
  use_config_manage_stock: 'boolean',
  use_config_max_sale_qty: 'boolean',
  use_config_min_qty: 'boolean',
  use_config_min_sale_qty: 'number.integer',
  use_config_notify_stock_qty: 'boolean',
  use_config_qty_increments: 'boolean',
}).describe('Interface StockItem')

export type CatalogInventoryDataStockItemInterface =
  typeof CatalogInventoryDataStockItemInterfaceSchema.infer

export const CatalogDataProductExtensionInterfaceSchema = type({
  'bundle_product_options?': type(BundleDataOptionInterfaceSchema).array(),
  'category_links?': type(CatalogDataCategoryLinkInterfaceSchema).array(),
  'configurable_product_links?': 'number.integer[]',
  'configurable_product_options?': type(ConfigurableProductDataOptionInterfaceSchema).array(),
  'downloadable_product_links?': type(DownloadableDataLinkInterfaceSchema).array(),
  'downloadable_product_samples?': type(DownloadableDataSampleInterfaceSchema).array(),
  'giftcard_amounts?': type(GiftCardDataGiftcardAmountInterfaceSchema).array(),
  'stock_item?': CatalogInventoryDataStockItemInterfaceSchema,
  'website_ids?': 'number.integer[]',
}).describe('ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductInterface')

export type CatalogDataProductExtensionInterface =
  typeof CatalogDataProductExtensionInterfaceSchema.infer

export const CatalogDataProductLinkExtensionInterfaceSchema = type({ 'qty?': 'number' }).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkInterface',
)

export type CatalogDataProductLinkExtensionInterface =
  typeof CatalogDataProductLinkExtensionInterfaceSchema.infer

export const CatalogDataProductLinkInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductLinkExtensionInterfaceSchema,
  link_type: type('string').describe('Link type'),
  linked_product_sku: type('string').describe('Linked product sku'),
  linked_product_type: type('string').describe('Linked product type (simple, virtual, etc)'),
  position: type('number.integer').describe('Linked item position'),
  sku: type('string').describe('SKU'),
}).describe('')

export type CatalogDataProductLinkInterface = typeof CatalogDataProductLinkInterfaceSchema.infer

export const CatalogDataProductTierPriceExtensionInterfaceSchema = type({
  'percentage_value?': 'number',
  'website_id?': 'number.integer',
}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTierPriceInterface',
)

export type CatalogDataProductTierPriceExtensionInterface =
  typeof CatalogDataProductTierPriceExtensionInterfaceSchema.infer

export const CatalogDataProductTierPriceInterfaceSchema = type({
  customer_group_id: type('number.integer').describe('Customer group id'),
  'extension_attributes?': CatalogDataProductTierPriceExtensionInterfaceSchema,
  qty: type('number').describe('Tier qty'),
  value: type('number').describe('Price value'),
}).describe('')

export type CatalogDataProductTierPriceInterface =
  typeof CatalogDataProductTierPriceInterfaceSchema.infer

export const CatalogDataProductInterfaceSchema = type({
  'attribute_set_id?': type('number.integer').describe('Attribute set id'),
  'created_at?': type('string').describe('Created date'),
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'extension_attributes?': CatalogDataProductExtensionInterfaceSchema,
  'id?': type('number.integer').describe('Id'),
  'media_gallery_entries?': type(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema)
    .array()
    .describe('Media gallery entries'),
  'name?': type('string').describe('Name'),
  'options?': type(CatalogDataProductCustomOptionInterfaceSchema)
    .array()
    .describe('List of product options'),
  'price?': type('number').describe('Price'),
  'product_links?': type(CatalogDataProductLinkInterfaceSchema)
    .array()
    .describe('Product links info'),
  sku: type('string').describe('Sku'),
  'status?': type('number.integer').describe('Status'),
  'tier_prices?': type(CatalogDataProductTierPriceInterfaceSchema)
    .array()
    .describe('List of product tier prices'),
  'type_id?': type('string').describe('Type id'),
  'updated_at?': type('string').describe('Updated date'),
  'visibility?': type('number.integer').describe('Visibility'),
  'weight?': type('number').describe('Weight'),
}).describe('')

export type CatalogDataProductInterface = typeof CatalogDataProductInterfaceSchema.infer

export const CatalogDataProductLinkAttributeExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkAttributeInterface',
)

export type CatalogDataProductLinkAttributeExtensionInterface =
  typeof CatalogDataProductLinkAttributeExtensionInterfaceSchema.infer

export const CatalogDataProductLinkAttributeInterfaceSchema = type({
  code: type('string').describe('Attribute code'),
  'extension_attributes?': CatalogDataProductLinkAttributeExtensionInterfaceSchema,
  type: type('string').describe('Attribute type'),
}).describe('')

export type CatalogDataProductLinkAttributeInterface =
  typeof CatalogDataProductLinkAttributeInterfaceSchema.infer

export const CatalogDataProductLinkTypeExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkTypeInterface',
)

export type CatalogDataProductLinkTypeExtensionInterface =
  typeof CatalogDataProductLinkTypeExtensionInterfaceSchema.infer

export const CatalogDataProductLinkTypeInterfaceSchema = type({
  code: type('number.integer').describe('Link type code'),
  'extension_attributes?': CatalogDataProductLinkTypeExtensionInterfaceSchema,
  name: type('string').describe('Link type name'),
}).describe('')

export type CatalogDataProductLinkTypeInterface =
  typeof CatalogDataProductLinkTypeInterfaceSchema.infer

export const ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema = type(
  {},
).describe(
  'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\ConfigurableItemOptionValueInterface',
)

export type ConfigurableProductDataConfigurableItemOptionValueExtensionInterface =
  typeof ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema.infer

export const ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema = type({
  'extension_attributes?':
    ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema,
  option_id: type('string').describe('Option SKU'),
  'option_value?': type('number.integer').describe('Item id'),
}).describe('Interface ConfigurableItemOptionValueInterface')

export type ConfigurableProductDataConfigurableItemOptionValueInterface =
  typeof ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema.infer

export const DownloadableDataDownloadableOptionInterfaceSchema = type({
  downloadable_links: type('number.integer[]').describe('The list of downloadable links'),
}).describe('Downloadable Option')

export type DownloadableDataDownloadableOptionInterface =
  typeof DownloadableDataDownloadableOptionInterfaceSchema.infer

export const GiftCardDataGiftCardOptionExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftCardOptionInterface',
)

export type GiftCardDataGiftCardOptionExtensionInterface =
  typeof GiftCardDataGiftCardOptionExtensionInterfaceSchema.infer

export const GiftCardDataGiftCardOptionInterfaceSchema = type({
  'custom_giftcard_amount?': type('number').describe('Gift card open amount value.'),
  'extension_attributes?': GiftCardDataGiftCardOptionExtensionInterfaceSchema,
  giftcard_amount: type('string').describe('Gift card amount.'),
  'giftcard_message?': type('string').describe('Giftcard message.'),
  giftcard_recipient_email: type('string').describe('Gift card recipient email.'),
  giftcard_recipient_name: type('string').describe('Gift card recipient name.'),
  giftcard_sender_email: type('string').describe('Gift card sender email.'),
  giftcard_sender_name: type('string').describe('Gift card sender name.'),
}).describe('Interface GiftCardOptionInterface')

export type GiftCardDataGiftCardOptionInterface =
  typeof GiftCardDataGiftCardOptionInterfaceSchema.infer

export const CatalogDataProductOptionExtensionInterfaceSchema = type({
  'bundle_options?': type(BundleDataBundleOptionInterfaceSchema).array(),
  'configurable_item_options?': type(
    ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema,
  ).array(),
  'custom_options?': type(CatalogDataCustomOptionInterfaceSchema).array(),
  'downloadable_option?': DownloadableDataDownloadableOptionInterfaceSchema,
  'giftcard_item_option?': GiftCardDataGiftCardOptionInterfaceSchema,
}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductOptionInterface',
)

export type CatalogDataProductOptionExtensionInterface =
  typeof CatalogDataProductOptionExtensionInterfaceSchema.infer

export const CatalogDataProductOptionInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductOptionExtensionInterfaceSchema,
}).describe('Product option interface')

export type CatalogDataProductOptionInterface = typeof CatalogDataProductOptionInterfaceSchema.infer

export const CatalogDataProductRenderButtonExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ButtonInterface',
)

export type CatalogDataProductRenderButtonExtensionInterface =
  typeof CatalogDataProductRenderButtonExtensionInterfaceSchema.infer

export const CatalogDataProductRenderButtonInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductRenderButtonExtensionInterfaceSchema,
  post_data: type('string').describe('Post data'),
  required_options: type('boolean').describe('Flag whether a product has options or not'),
  url: type('string').describe('Url, needed to add product to cart'),
}).describe(
  'Button interface. This interface represents all manner of product buttons: add to cart, add to compare, etc... The buttons describes by this interface should have interaction with backend',
)

export type CatalogDataProductRenderButtonInterface =
  typeof CatalogDataProductRenderButtonInterfaceSchema.infer

export const CatalogDataProductRenderExtensionInterfaceSchema = type({
  'review_html?': 'string',
  'wishlist_button?': CatalogDataProductRenderButtonInterfaceSchema,
}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRenderInterface',
)

export type CatalogDataProductRenderExtensionInterface =
  typeof CatalogDataProductRenderExtensionInterfaceSchema.infer

export const CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\FormattedPriceInfoInterface',
)

export type CatalogDataProductRenderFormattedPriceInfoExtensionInterface =
  typeof CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema.infer

export const CatalogDataProductRenderFormattedPriceInfoInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema,
  final_price: type('string').describe('Html with final price'),
  max_price: type('string').describe('Max price of a product'),
  max_regular_price: type('string').describe('Max regular price'),
  minimal_price: type('string').describe('The minimal price of the product or variation'),
  minimal_regular_price: type('string').describe('Minimal regular price'),
  regular_price: type('string').describe(
    'Price - is price of product without discounts and special price with taxes and fixed product tax',
  ),
  special_price: type('string').describe('Special price'),
}).describe(
  'Formatted Price interface. Aggregate formatted html with price representations. E.g.: <span class="price">$9.00</span> Consider currency, rounding and html',
)

export type CatalogDataProductRenderFormattedPriceInfoInterface =
  typeof CatalogDataProductRenderFormattedPriceInfoInterfaceSchema.infer

export const CatalogDataProductRenderImageExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ImageInterface',
)

export type CatalogDataProductRenderImageExtensionInterface =
  typeof CatalogDataProductRenderImageExtensionInterfaceSchema.infer

export const CatalogDataProductRenderImageInterfaceSchema = type({
  code: type('string').describe('Image code'),
  'extension_attributes?': CatalogDataProductRenderImageExtensionInterfaceSchema,
  height: type('number').describe('Image height'),
  label: type('string').describe('Image label'),
  resized_height: type('number').describe('Resize height'),
  resized_width: type('number').describe('Resize width'),
  url: type('string').describe('Image url'),
  width: type('number').describe('Image width in px'),
}).describe(
  'Product Render image interface. Represents physical characteristics of image, that can be used in product listing or product view',
)

export type CatalogDataProductRenderImageInterface =
  typeof CatalogDataProductRenderImageInterfaceSchema.infer

export const MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Msrp\\Api\\Data\\ProductRender\\MsrpPriceInfoInterface',
)

export type MsrpDataProductRenderMsrpPriceInfoExtensionInterface =
  typeof MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema.infer

export const MsrpDataProductRenderMsrpPriceInfoInterfaceSchema = type({
  explanation_message: 'string',
  'extension_attributes?': MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema,
  is_applicable: 'string',
  is_shown_price_on_gesture: 'string',
  msrp_message: 'string',
  msrp_price: 'string',
}).describe('Price interface.')

export type MsrpDataProductRenderMsrpPriceInfoInterface =
  typeof MsrpDataProductRenderMsrpPriceInfoInterfaceSchema.infer

export const WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema = type(
  {},
).describe(
  'ExtensionInterface class for @see \\Magento\\Weee\\Api\\Data\\ProductRender\\WeeeAdjustmentAttributeInterface',
)

export type WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterface =
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema.infer

export const WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema = type({
  amount: type('string').describe('Weee attribute amount'),
  amount_excl_tax: type('string').describe('Product amount exclude tax'),
  attribute_code: type('string').describe('Weee attribute code'),
  extension_attributes: WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema,
  tax_amount: type('string').describe('Tax which is calculated to fixed product tax attribute'),
  tax_amount_incl_tax: type('string').describe('Tax amount of weee attribute'),
}).describe('List of all weee attributes, their amounts, etc.., that product has')

export type WeeeDataProductRenderWeeeAdjustmentAttributeInterface =
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema.infer

export const CatalogDataProductRenderPriceInfoInterfaceSchema = scope({
  CatalogDataProductRenderFormattedPriceInfoInterfaceSchema:
    CatalogDataProductRenderFormattedPriceInfoInterfaceSchema,
  MsrpDataProductRenderMsrpPriceInfoInterfaceSchema:
    MsrpDataProductRenderMsrpPriceInfoInterfaceSchema,
  WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema:
    WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema,
  CatalogDataProductRenderPriceInfoInterfaceSchema: [
    {
      'extension_attributes?': 'CatalogDataProductRenderPriceInfoExtensionInterfaceSchema',
      final_price: ['number', '@', 'Final price'],
      formatted_prices: 'CatalogDataProductRenderFormattedPriceInfoInterfaceSchema',
      max_price: ['number', '@', 'Max price of a product'],
      max_regular_price: ['number', '@', 'Max regular price'],
      minimal_price: 'number',
      minimal_regular_price: ['number', '@', 'Minimal regular price'],
      regular_price: ['number', '@', 'Regular price'],
      special_price: ['number', '@', 'Special price'],
    },
    '@',
    'Price interface.',
  ],
  CatalogDataProductRenderPriceInfoExtensionInterfaceSchema: [
    {
      'msrp?': 'MsrpDataProductRenderMsrpPriceInfoInterfaceSchema',
      'tax_adjustments?': 'CatalogDataProductRenderPriceInfoInterfaceSchema',
      'weee_adjustment?': 'string',
      'weee_attributes?': 'WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema[]',
    },
    '@',
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\PriceInfoInterface',
  ],
}).export().CatalogDataProductRenderPriceInfoInterfaceSchema

export type CatalogDataProductRenderPriceInfoInterface =
  typeof CatalogDataProductRenderPriceInfoInterfaceSchema.infer

export const CatalogDataProductRenderPriceInfoExtensionInterfaceSchema = scope({
  CatalogDataProductRenderFormattedPriceInfoInterfaceSchema:
    CatalogDataProductRenderFormattedPriceInfoInterfaceSchema,
  MsrpDataProductRenderMsrpPriceInfoInterfaceSchema:
    MsrpDataProductRenderMsrpPriceInfoInterfaceSchema,
  WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema:
    WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema,
  CatalogDataProductRenderPriceInfoInterfaceSchema: [
    {
      'extension_attributes?': 'CatalogDataProductRenderPriceInfoExtensionInterfaceSchema',
      final_price: ['number', '@', 'Final price'],
      formatted_prices: 'CatalogDataProductRenderFormattedPriceInfoInterfaceSchema',
      max_price: ['number', '@', 'Max price of a product'],
      max_regular_price: ['number', '@', 'Max regular price'],
      minimal_price: 'number',
      minimal_regular_price: ['number', '@', 'Minimal regular price'],
      regular_price: ['number', '@', 'Regular price'],
      special_price: ['number', '@', 'Special price'],
    },
    '@',
    'Price interface.',
  ],
  CatalogDataProductRenderPriceInfoExtensionInterfaceSchema: [
    {
      'msrp?': 'MsrpDataProductRenderMsrpPriceInfoInterfaceSchema',
      'tax_adjustments?': 'CatalogDataProductRenderPriceInfoInterfaceSchema',
      'weee_adjustment?': 'string',
      'weee_attributes?': 'WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema[]',
    },
    '@',
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\PriceInfoInterface',
  ],
}).export().CatalogDataProductRenderPriceInfoExtensionInterfaceSchema

export type CatalogDataProductRenderPriceInfoExtensionInterface =
  typeof CatalogDataProductRenderPriceInfoExtensionInterfaceSchema.infer

export const CatalogDataProductRenderInterfaceSchema = type({
  add_to_cart_button: CatalogDataProductRenderButtonInterfaceSchema,
  add_to_compare_button: CatalogDataProductRenderButtonInterfaceSchema,
  currency_code: type('string').describe('Current or desired currency code to product'),
  extension_attributes: CatalogDataProductRenderExtensionInterfaceSchema,
  id: type('number.integer').describe('Product identifier'),
  images: type(CatalogDataProductRenderImageInterfaceSchema)
    .array()
    .describe('Enough information, that needed to render image on front'),
  is_salable: type('string').describe('Information about product saleability (In Stock)'),
  name: type('string').describe('Product name'),
  price_info: CatalogDataProductRenderPriceInfoInterfaceSchema,
  store_id: type('number.integer').describe(
    'Information about current store id or requested store id',
  ),
  type: type('string').describe('Product type. Such as bundle, grouped, simple, etc...'),
  url: type('string').describe('Product url'),
}).describe(
  'Represents Data Object which holds enough information to render product This information is put into part as Add To Cart or Add to Compare Data or Price Data',
)

export type CatalogDataProductRenderInterface = typeof CatalogDataProductRenderInterfaceSchema.infer

export const CatalogDataProductRenderSearchResultsInterfaceSchema = type({
  items: type(CatalogDataProductRenderInterfaceSchema)
    .array()
    .describe('List of products rendered information'),
}).describe('Dto that holds render information about products')

export type CatalogDataProductRenderSearchResultsInterface =
  typeof CatalogDataProductRenderSearchResultsInterfaceSchema.infer

export const CatalogDataProductSearchResultsInterfaceSchema = type({
  items: type(CatalogDataProductInterfaceSchema).array().describe('Attributes list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('')

export type CatalogDataProductSearchResultsInterface =
  typeof CatalogDataProductSearchResultsInterfaceSchema.infer

export const CatalogDataProductTypeExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTypeInterface',
)

export type CatalogDataProductTypeExtensionInterface =
  typeof CatalogDataProductTypeExtensionInterfaceSchema.infer

export const CatalogDataProductTypeInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductTypeExtensionInterfaceSchema,
  label: type('string').describe('Product type label'),
  name: type('string').describe('Product type code'),
}).describe('Product type details')

export type CatalogDataProductTypeInterface = typeof CatalogDataProductTypeInterfaceSchema.infer

export const CatalogDataProductWebsiteLinkInterfaceSchema = type({
  sku: 'string',
  website_id: type('number.integer').describe('Website ids'),
}).describe('')

export type CatalogDataProductWebsiteLinkInterface =
  typeof CatalogDataProductWebsiteLinkInterfaceSchema.infer

export const CatalogDataSpecialPriceExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\SpecialPriceInterface',
)

export type CatalogDataSpecialPriceExtensionInterface =
  typeof CatalogDataSpecialPriceExtensionInterfaceSchema.infer

export const CatalogDataSpecialPriceInterfaceSchema = type({
  'extension_attributes?': CatalogDataSpecialPriceExtensionInterfaceSchema,
  price: type('number').describe('Product special price value.'),
  price_from: type('string').describe('Start date for special price in Y-m-d H:i:s format.'),
  price_to: type('string').describe('End date for special price in Y-m-d H:i:s format.'),
  sku: type('string').describe('SKU of product, that contains special price value.'),
  store_id: type('number.integer').describe('ID of store, that contains special price value.'),
}).describe(
  'Product Special Price Interface is used to encapsulate data that can be processed by efficient price API.',
)

export type CatalogDataSpecialPriceInterface = typeof CatalogDataSpecialPriceInterfaceSchema.infer

export const CatalogDataTierPriceExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\TierPriceInterface',
)

export type CatalogDataTierPriceExtensionInterface =
  typeof CatalogDataTierPriceExtensionInterfaceSchema.infer

export const CatalogDataTierPriceInterfaceSchema = type({
  customer_group: type('string').describe('Customer group.'),
  'extension_attributes?': CatalogDataTierPriceExtensionInterfaceSchema,
  price: type('number').describe('Tier price.'),
  price_type: type('string').describe('Tier price type.'),
  quantity: type('number').describe('Quantity.'),
  sku: type('string').describe('SKU.'),
  website_id: type('number.integer').describe('Website id.'),
}).describe('Tier price interface.')

export type CatalogDataTierPriceInterface = typeof CatalogDataTierPriceInterfaceSchema.infer

export const FrameworkCriteriaInterfaceSchema = scope({
  FrameworkCriteriaInterfaceSchema: [
    {
      criteria_list: [
        'FrameworkCriteriaInterfaceSchema[]',
        '@',
        'Criteria objects added to current Composite Criteria',
      ],
      filters: ['string[]', '@', 'List of filters'],
      limit: ['string[]', '@', 'Limit'],
      mapper_interface_name: ['string', '@', 'Associated Mapper Interface name'],
      orders: ['string[]', '@', 'Ordering criteria'],
    },
    '@',
    'Interface CriteriaInterface',
  ],
}).export().FrameworkCriteriaInterfaceSchema

export type FrameworkCriteriaInterface = typeof FrameworkCriteriaInterfaceSchema.infer

export const CatalogInventoryStockItemCriteriaInterfaceSchema = type({
  criteria_list: type(FrameworkCriteriaInterfaceSchema)
    .array()
    .describe('Criteria objects added to current Composite Criteria'),
  filters: type('string[]').describe('List of filters'),
  limit: type('string[]').describe('Limit'),
  mapper_interface_name: type('string').describe('Associated Mapper Interface name'),
  orders: type('string[]').describe('Ordering criteria'),
}).describe('Interface StockItemCriteriaInterface')

export type CatalogInventoryStockItemCriteriaInterface =
  typeof CatalogInventoryStockItemCriteriaInterfaceSchema.infer

export const CatalogInventoryDataStockItemCollectionInterfaceSchema = type({
  items: type(CatalogInventoryDataStockItemInterfaceSchema).array().describe('Items'),
  search_criteria: CatalogInventoryStockItemCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface StockItemCollectionInterface')

export type CatalogInventoryDataStockItemCollectionInterface =
  typeof CatalogInventoryDataStockItemCollectionInterfaceSchema.infer

export const CatalogInventoryDataStockStatusExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockStatusInterface',
)

export type CatalogInventoryDataStockStatusExtensionInterface =
  typeof CatalogInventoryDataStockStatusExtensionInterfaceSchema.infer

export const CatalogInventoryDataStockStatusInterfaceSchema = type({
  'extension_attributes?': CatalogInventoryDataStockStatusExtensionInterfaceSchema,
  product_id: 'number.integer',
  qty: 'number.integer',
  stock_id: 'number.integer',
  stock_item: CatalogInventoryDataStockItemInterfaceSchema,
  stock_status: 'number.integer',
}).describe('Interface StockStatusInterface')

export type CatalogInventoryDataStockStatusInterface =
  typeof CatalogInventoryDataStockStatusInterfaceSchema.infer

export const CheckoutAgreementsDataAgreementExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\CheckoutAgreements\\Api\\Data\\AgreementInterface',
)

export type CheckoutAgreementsDataAgreementExtensionInterface =
  typeof CheckoutAgreementsDataAgreementExtensionInterfaceSchema.infer

export const CheckoutAgreementsDataAgreementInterfaceSchema = type({
  agreement_id: type('number.integer').describe('Agreement ID.'),
  checkbox_text: type('string').describe('Agreement checkbox text.'),
  content: type('string').describe('Agreement content.'),
  'content_height?': type('string').describe('Agreement content height. Otherwise, null.'),
  'extension_attributes?': CheckoutAgreementsDataAgreementExtensionInterfaceSchema,
  is_active: type('boolean').describe('Agreement status.'),
  is_html: type('boolean').describe('* true - HTML. * false - plain text.'),
  mode: type('number.integer').describe('The agreement applied mode.'),
  name: type('string').describe('Agreement name.'),
}).describe('Interface AgreementInterface')

export type CheckoutAgreementsDataAgreementInterface =
  typeof CheckoutAgreementsDataAgreementInterfaceSchema.infer

export const CheckoutDataPaymentDetailsExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\PaymentDetailsInterface',
)

export type CheckoutDataPaymentDetailsExtensionInterface =
  typeof CheckoutDataPaymentDetailsExtensionInterfaceSchema.infer

export const QuoteDataPaymentMethodInterfaceSchema = type({
  code: type('string').describe('Payment method code'),
  title: type('string').describe('Payment method title'),
}).describe('Interface PaymentMethodInterface')

export type QuoteDataPaymentMethodInterface = typeof QuoteDataPaymentMethodInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema = type({
  base_cost_total: type('number').describe('Total cost for quote in base currency.'),
  base_original_price_incl_tax: type('number').describe(
    'Original price with included tax for quote in base currency.',
  ),
  base_original_tax: type('number').describe('Original tax amount for quote in base currency.'),
  base_original_total: type('number').describe('Original quote total in base currency.'),
  base_to_quote_rate: type('number').describe('Base currency to quote currency rate.'),
  cost_total: type('number').describe('Total cost for quote.'),
  created_at: type('string').describe('The cart creation date and time.'),
  customer_group: type('number.integer').describe('Customer group id.'),
  items_count: type('number.integer').describe(
    'The number of different items or products in the cart.',
  ),
  negotiated_price_type: type('number.integer').describe('Negotiable quote type.'),
  negotiated_price_value: type('number').describe('Negotiable price value for quote.'),
  original_price_incl_tax: type('number').describe('Original price with included tax for quote.'),
  original_tax: type('number').describe('Original tax amount for quote.'),
  original_total: type('number').describe('Original quote total.'),
  quote_status: type('string').describe('Negotiable quote status.'),
  updated_at: type('string').describe('The cart last update date and time.'),
}).describe('Extension attribute for quote totals model.')

export type NegotiableQuoteDataNegotiableQuoteTotalsInterface =
  typeof NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema.infer

export const QuoteDataTotalsExtensionInterfaceSchema = type({
  'base_customer_balance_amount?': 'number',
  'base_reward_currency_amount?': 'number',
  'coupon_label?': 'string',
  'customer_balance_amount?': 'number',
  'negotiable_quote_totals?': NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema,
  'reward_currency_amount?': 'number',
  'reward_points_balance?': 'number',
}).describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsInterface')

export type QuoteDataTotalsExtensionInterface = typeof QuoteDataTotalsExtensionInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema = type(
  {},
).describe(
  'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemTotalsInterface',
)

export type NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterface =
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema = type({
  base_cart_price: type('number').describe('Cart price for quote item in base currency.'),
  base_cart_price_incl_tax: type('number').describe(
    'Cart price with included tax for quote item in base currency.',
  ),
  base_cart_tax: type('number').describe('Tax from catalog price for quote item in base currency.'),
  base_catalog_price: type('number').describe('Catalog price for quote item in base currency.'),
  base_catalog_price_incl_tax: type('number').describe(
    'Catalog price with included tax for quote item in base currency.',
  ),
  cart_price: type('number').describe('Cart price for quote item.'),
  cart_price_incl_tax: type('number').describe('Cart price with included tax for quote item.'),
  cart_tax: type('number').describe('Tax from catalog price for quote item.'),
  catalog_price: type('number').describe('Catalog price for quote item.'),
  catalog_price_incl_tax: type('number').describe(
    'Catalog price with included tax for quote item.',
  ),
  cost: type('number').describe('Cost for quote item.'),
  'extension_attributes?': NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema,
}).describe('Extension attribute for quote item totals model.')

export type NegotiableQuoteDataNegotiableQuoteItemTotalsInterface =
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema.infer

export const QuoteDataTotalsItemExtensionInterfaceSchema = type({
  'negotiable_quote_item_totals?': NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema,
}).describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsItemInterface')

export type QuoteDataTotalsItemExtensionInterface =
  typeof QuoteDataTotalsItemExtensionInterfaceSchema.infer

export const QuoteDataTotalsItemInterfaceSchema = type({
  'base_discount_amount?': type('number').describe(
    'Discount amount in base currency. Otherwise, null.',
  ),
  base_price: type('number').describe('Item price in base currency.'),
  'base_price_incl_tax?': type('number').describe(
    'Price including tax in base currency. Otherwise, null.',
  ),
  base_row_total: type('number').describe('Row total in base currency.'),
  'base_row_total_incl_tax?': type('number').describe(
    'Row total including tax in base currency. Otherwise, null.',
  ),
  'base_tax_amount?': type('number').describe('Tax amount in base currency. Otherwise, null.'),
  'discount_amount?': type('number').describe(
    'Discount amount in quote currency. Otherwise, null.',
  ),
  'discount_percent?': type('number').describe('Discount percent. Otherwise, null.'),
  'extension_attributes?': QuoteDataTotalsItemExtensionInterfaceSchema,
  item_id: type('number.integer').describe('Item id'),
  'name?': type('string').describe('Product name. Otherwise, null.'),
  options: type('string').describe('Item price in quote currency.'),
  price: type('number').describe('Item price in quote currency.'),
  'price_incl_tax?': type('number').describe(
    'Price including tax in quote currency. Otherwise, null.',
  ),
  qty: type('number').describe('Item quantity.'),
  row_total: type('number').describe('Row total in quote currency.'),
  'row_total_incl_tax?': type('number').describe(
    'Row total including tax in quote currency. Otherwise, null.',
  ),
  'row_total_with_discount?': type('number').describe(
    'Row total with discount in quote currency. Otherwise, null.',
  ),
  'tax_amount?': type('number').describe('Tax amount in quote currency. Otherwise, null.'),
  'tax_percent?': type('number').describe('Tax percent. Otherwise, null.'),
  weee_tax_applied: type('string').describe('Item weee tax applied in quote currency.'),
  weee_tax_applied_amount: type('number').describe(
    'Item weee tax applied amount in quote currency.',
  ),
}).describe('Interface TotalsItemInterface')

export type QuoteDataTotalsItemInterface = typeof QuoteDataTotalsItemInterfaceSchema.infer

export const TaxDataGrandTotalRatesInterfaceSchema = type({
  percent: type('string').describe('Tax percentage value'),
  title: type('string').describe('Rate title'),
}).describe('Interface GrandTotalRatesInterface')

export type TaxDataGrandTotalRatesInterface = typeof TaxDataGrandTotalRatesInterfaceSchema.infer

export const TaxDataGrandTotalDetailsInterfaceSchema = type({
  amount: type('number').describe('Tax amount value'),
  group_id: type('number.integer').describe('Group identifier'),
  rates: type(TaxDataGrandTotalRatesInterfaceSchema).array().describe('Tax rates info'),
}).describe('Interface GrandTotalDetailsInterface')

export type TaxDataGrandTotalDetailsInterface = typeof TaxDataGrandTotalDetailsInterfaceSchema.infer

export const QuoteDataTotalSegmentExtensionInterfaceSchema = type({
  'gift_cards?': 'string',
  'gw_add_card?': 'string',
  'gw_allow_gift_receipt?': 'string',
  'gw_base_price?': 'string',
  'gw_base_price_incl_tax?': 'string',
  'gw_base_tax_amount?': 'string',
  'gw_card_base_price?': 'string',
  'gw_card_base_price_incl_tax?': 'string',
  'gw_card_base_tax_amount?': 'string',
  'gw_card_price?': 'string',
  'gw_card_price_incl_tax?': 'string',
  'gw_card_tax_amount?': 'string',
  'gw_item_ids?': 'string[]',
  'gw_items_base_price?': 'string',
  'gw_items_base_price_incl_tax?': 'string',
  'gw_items_base_tax_amount?': 'string',
  'gw_items_price?': 'string',
  'gw_items_price_incl_tax?': 'string',
  'gw_items_tax_amount?': 'string',
  'gw_order_id?': 'string',
  'gw_price?': 'string',
  'gw_price_incl_tax?': 'string',
  'gw_tax_amount?': 'string',
  'tax_grandtotal_details?': type(TaxDataGrandTotalDetailsInterfaceSchema).array(),
  'vertex_tax_calculation_messages?': 'string[]',
}).describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalSegmentInterface')

export type QuoteDataTotalSegmentExtensionInterface =
  typeof QuoteDataTotalSegmentExtensionInterfaceSchema.infer

export const QuoteDataTotalSegmentInterfaceSchema = type({
  'area?': type('string').describe('Display area code.'),
  code: type('string').describe('Code'),
  'extension_attributes?': QuoteDataTotalSegmentExtensionInterfaceSchema,
  'title?': type('string').describe('Total title'),
  value: type('number').describe('Total value'),
}).describe('Interface TotalsInterface')

export type QuoteDataTotalSegmentInterface = typeof QuoteDataTotalSegmentInterfaceSchema.infer

export const QuoteDataTotalsInterfaceSchema = type({
  'base_currency_code?': type('string').describe('Base currency code'),
  'base_discount_amount?': type('number').describe('Discount amount in base currency'),
  'base_grand_total?': type('number').describe('Grand total in base currency'),
  'base_shipping_amount?': type('number').describe('Shipping amount in base currency'),
  'base_shipping_discount_amount?': type('number').describe(
    'Shipping discount amount in base currency',
  ),
  'base_shipping_incl_tax?': type('number').describe('Shipping including tax in base currency'),
  'base_shipping_tax_amount?': type('number').describe('Shipping tax amount in base currency'),
  'base_subtotal?': type('number').describe('Subtotal in base currency'),
  'base_subtotal_incl_tax?': type('number').describe('Subtotal including tax in base currency'),
  'base_subtotal_with_discount?': type('number').describe(
    'Subtotal in base currency with applied discount',
  ),
  'base_tax_amount?': type('number').describe('Tax amount in base currency'),
  'coupon_code?': type('string').describe('Applied coupon code'),
  'discount_amount?': type('number').describe('Discount amount in quote currency'),
  'extension_attributes?': QuoteDataTotalsExtensionInterfaceSchema,
  'grand_total?': type('number').describe('Grand total in quote currency'),
  'items?': type(QuoteDataTotalsItemInterfaceSchema).array().describe('Totals by items'),
  'items_qty?': type('number.integer').describe('Items qty'),
  'quote_currency_code?': type('string').describe('Quote currency code'),
  'shipping_amount?': type('number').describe('Shipping amount in quote currency'),
  'shipping_discount_amount?': type('number').describe(
    'Shipping discount amount in quote currency',
  ),
  'shipping_incl_tax?': type('number').describe('Shipping including tax in quote currency'),
  'shipping_tax_amount?': type('number').describe('Shipping tax amount in quote currency'),
  'subtotal?': type('number').describe('Subtotal in quote currency'),
  'subtotal_incl_tax?': type('number').describe('Subtotal including tax in quote currency'),
  'subtotal_with_discount?': type('number').describe(
    'Subtotal in quote currency with applied discount',
  ),
  'tax_amount?': type('number').describe('Tax amount in quote currency'),
  total_segments: type(QuoteDataTotalSegmentInterfaceSchema)
    .array()
    .describe('Dynamically calculated totals'),
  weee_tax_applied_amount: type('number').describe(
    'Item weee tax applied amount in quote currency.',
  ),
}).describe('Interface TotalsInterface')

export type QuoteDataTotalsInterface = typeof QuoteDataTotalsInterfaceSchema.infer

export const CheckoutDataPaymentDetailsInterfaceSchema = type({
  'extension_attributes?': CheckoutDataPaymentDetailsExtensionInterfaceSchema,
  payment_methods: type(QuoteDataPaymentMethodInterfaceSchema).array(),
  totals: QuoteDataTotalsInterfaceSchema,
}).describe('Interface PaymentDetailsInterface')

export type CheckoutDataPaymentDetailsInterface =
  typeof CheckoutDataPaymentDetailsInterfaceSchema.infer

export const CheckoutDataShippingInformationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\ShippingInformationInterface',
)

export type CheckoutDataShippingInformationExtensionInterface =
  typeof CheckoutDataShippingInformationExtensionInterfaceSchema.infer

export const QuoteDataAddressExtensionInterfaceSchema = type({
  'checkout_fields?': type(FrameworkAttributeInterfaceSchema).array(),
  'gift_registry_id?': 'number.integer',
}).describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\AddressInterface')

export type QuoteDataAddressExtensionInterface =
  typeof QuoteDataAddressExtensionInterfaceSchema.infer

export const QuoteDataAddressInterfaceSchema = type({
  city: type('string').describe('City name'),
  'company?': type('string').describe('Company'),
  country_id: type('string').describe('Country id'),
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'customer_address_id?': type('number.integer').describe('Customer address id'),
  'customer_id?': type('number.integer').describe('Customer id'),
  email: type('string').describe('Billing/shipping email'),
  'extension_attributes?': QuoteDataAddressExtensionInterfaceSchema,
  'fax?': type('string').describe('Fax number'),
  firstname: type('string').describe('First name'),
  'id?': type('number.integer').describe('Id'),
  lastname: type('string').describe('Last name'),
  'middlename?': type('string').describe('Middle name'),
  postcode: type('string').describe('Postcode'),
  'prefix?': type('string').describe('Prefix'),
  region: type('string').describe('Region name'),
  region_code: type('string').describe('Region code'),
  region_id: type('number.integer').describe('Region id'),
  'same_as_billing?': type('number.integer').describe('Same as billing flag'),
  'save_in_address_book?': type('number.integer').describe('Save in address book flag'),
  street: type('string[]').describe('Street'),
  'suffix?': type('string').describe('Suffix'),
  telephone: type('string').describe('Telephone number'),
  'vat_id?': type('string').describe('Vat id'),
}).describe('Interface AddressInterface')

export type QuoteDataAddressInterface = typeof QuoteDataAddressInterfaceSchema.infer

export const CheckoutDataShippingInformationInterfaceSchema = type({
  'billing_address?': QuoteDataAddressInterfaceSchema,
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'extension_attributes?': CheckoutDataShippingInformationExtensionInterfaceSchema,
  shipping_address: QuoteDataAddressInterfaceSchema,
  shipping_carrier_code: type('string').describe('Carrier code'),
  shipping_method_code: type('string').describe('Shipping method code'),
}).describe('Interface ShippingInformationInterface')

export type CheckoutDataShippingInformationInterface =
  typeof CheckoutDataShippingInformationInterfaceSchema.infer

export const CheckoutDataTotalsInformationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\TotalsInformationInterface',
)

export type CheckoutDataTotalsInformationExtensionInterface =
  typeof CheckoutDataTotalsInformationExtensionInterfaceSchema.infer

export const CheckoutDataTotalsInformationInterfaceSchema = type({
  address: QuoteDataAddressInterfaceSchema,
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'extension_attributes?': CheckoutDataTotalsInformationExtensionInterfaceSchema,
  'shipping_carrier_code?': type('string').describe('Carrier code'),
  'shipping_method_code?': type('string').describe('Shipping method code'),
}).describe('Interface TotalsInformationInterface')

export type CheckoutDataTotalsInformationInterface =
  typeof CheckoutDataTotalsInformationInterfaceSchema.infer

export const CmsDataBlockInterfaceSchema = type({
  'active?': type('boolean').describe('Active'),
  'content?': type('string').describe('Content'),
  'creation_time?': type('string').describe('Creation time'),
  'id?': type('number.integer').describe('ID'),
  identifier: type('string').describe('Identifier'),
  'title?': type('string').describe('Title'),
  'update_time?': type('string').describe('Update time'),
}).describe('CMS block interface.')

export type CmsDataBlockInterface = typeof CmsDataBlockInterfaceSchema.infer

export const CmsDataBlockSearchResultsInterfaceSchema = type({
  items: type(CmsDataBlockInterfaceSchema).array().describe('Blocks list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for cms block search results.')

export type CmsDataBlockSearchResultsInterface =
  typeof CmsDataBlockSearchResultsInterfaceSchema.infer

export const CmsDataPageInterfaceSchema = type({
  'active?': type('boolean').describe('Active'),
  'content?': type('string').describe('Content'),
  'content_heading?': type('string').describe('Content heading'),
  'creation_time?': type('string').describe('Creation time'),
  'custom_layout_update_xml?': type('string').describe('Custom layout update xml'),
  'custom_root_template?': type('string').describe('Custom root template'),
  'custom_theme?': type('string').describe('Custom theme'),
  'custom_theme_from?': type('string').describe('Custom theme from'),
  'custom_theme_to?': type('string').describe('Custom theme to'),
  'id?': type('number.integer').describe('ID'),
  identifier: type('string').describe('Identifier'),
  'layout_update_xml?': type('string').describe('Layout update xml'),
  'meta_description?': type('string').describe('Meta description'),
  'meta_keywords?': type('string').describe('Meta keywords'),
  'meta_title?': type('string').describe('Meta title'),
  'page_layout?': type('string').describe('Page layout'),
  'sort_order?': type('string').describe('Sort order'),
  'title?': type('string').describe('Title'),
  'update_time?': type('string').describe('Update time'),
}).describe('CMS page interface.')

export type CmsDataPageInterface = typeof CmsDataPageInterfaceSchema.infer

export const CmsDataPageSearchResultsInterfaceSchema = type({
  items: type(CmsDataPageInterfaceSchema).array().describe('Pages list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for cms page search results.')

export type CmsDataPageSearchResultsInterface = typeof CmsDataPageSearchResultsInterfaceSchema.infer

export const CompanyCreditDataCreditBalanceOptionsInterfaceSchema = type({
  currency_base: type('string').describe('Currency base.'),
  currency_display: type('string').describe('Currency display.'),
  order_increment: type('string').describe('Order increment.'),
  purchase_order: type('string').describe('Purchase order number.'),
}).describe('Credit balance data transfer object interface.')

export type CompanyCreditDataCreditBalanceOptionsInterface =
  typeof CompanyCreditDataCreditBalanceOptionsInterfaceSchema.infer

export const CompanyCreditDataCreditDataInterfaceSchema = type({
  'available_limit?': type('number').describe('Available Limit.'),
  'balance?': type('number').describe('Balance.'),
  'company_id?': type('number.integer').describe('Company id.'),
  'credit_limit?': type('number').describe('Credit Limit.'),
  'currency_code?': type('string').describe('Currency Code.'),
  exceed_limit: type('boolean').describe('Exceed Limit.'),
  'id?': type('number.integer').describe('ID.'),
}).describe('Credit Data interface.')

export type CompanyCreditDataCreditDataInterface =
  typeof CompanyCreditDataCreditDataInterfaceSchema.infer

export const CompanyCreditDataCreditLimitExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\CompanyCredit\\Api\\Data\\CreditLimitInterface',
)

export type CompanyCreditDataCreditLimitExtensionInterface =
  typeof CompanyCreditDataCreditLimitExtensionInterfaceSchema.infer

export const CompanyCreditDataCreditLimitInterfaceSchema = type({
  'available_limit?': type('number').describe('Available Limit.'),
  'balance?': type('number').describe('Balance.'),
  'company_id?': type('number.integer').describe('Company id.'),
  'credit_comment?': type('string').describe('Credit comment for company credit history.'),
  'credit_limit?': type('number').describe('Credit Limit.'),
  'currency_code?': type('string').describe('Currency Code.'),
  exceed_limit: type('boolean').describe('Exceed Limit.'),
  'extension_attributes?': CompanyCreditDataCreditLimitExtensionInterfaceSchema,
  'id?': type('number.integer').describe('ID.'),
}).describe('Credit Limit data transfer object interface.')

export type CompanyCreditDataCreditLimitInterface =
  typeof CompanyCreditDataCreditLimitInterfaceSchema.infer

export const CompanyCreditDataCreditLimitSearchResultsInterfaceSchema = type({
  items: type(CompanyCreditDataCreditDataInterfaceSchema).array().describe('Credit Limit list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for Credit Limit search results.')

export type CompanyCreditDataCreditLimitSearchResultsInterface =
  typeof CompanyCreditDataCreditLimitSearchResultsInterfaceSchema.infer

export const CompanyCreditDataHistoryDataInterfaceSchema = type({
  amount: type('number').describe('Amount.'),
  'available_limit?': type('number').describe('Available limit.'),
  balance: type('number').describe('Outstanding balance.'),
  'comment?': type('string').describe('Comment.'),
  'company_credit_id?': type('number.integer').describe('Company credit id.'),
  credit_limit: type('number').describe('Credit limit.'),
  'currency_credit?': type('string').describe('Currency code of credit.'),
  'currency_operation?': type('string').describe('Currency code of operation.'),
  'datetime?': type('string').describe('Operation datetime.'),
  'id?': type('number.integer').describe('ID.'),
  'purchase_order?': type('string').describe('Purchase Order number.'),
  rate: type('number').describe('Currency rate between credit and operation currencies.'),
  'rate_credit?': type('number').describe('Rate between credit and base currencies.'),
  'type?': type('number.integer').describe('Type of operation.'),
  'user_id?': type('number.integer').describe('User Id.'),
  'user_type?': type('number.integer').describe('User type: integration, admin, customer.'),
}).describe('History data transfer object interface.')

export type CompanyCreditDataHistoryDataInterface =
  typeof CompanyCreditDataHistoryDataInterfaceSchema.infer

export const CompanyCreditDataHistorySearchResultsInterfaceSchema = type({
  items: type(CompanyCreditDataHistoryDataInterfaceSchema).array().describe('History list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for History search results.')

export type CompanyCreditDataHistorySearchResultsInterface =
  typeof CompanyCreditDataHistorySearchResultsInterfaceSchema.infer

export const CompanyDataCompanyCustomerExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyCustomerInterface',
)

export type CompanyDataCompanyCustomerExtensionInterface =
  typeof CompanyDataCompanyCustomerExtensionInterfaceSchema.infer

export const CompanyDataCompanyCustomerInterfaceSchema = type({
  'company_id?': type('number.integer').describe('Company ID.'),
  'customer_id?': type('number.integer').describe('Customer ID.'),
  'extension_attributes?': CompanyDataCompanyCustomerExtensionInterfaceSchema,
  'job_title?': type('string').describe('Get job title.'),
  'status?': type('number.integer').describe('Customer status.'),
  'telephone?': type('string').describe('Get telephone.'),
}).describe('Extended customer custom attributes interface.')

export type CompanyDataCompanyCustomerInterface =
  typeof CompanyDataCompanyCustomerInterfaceSchema.infer

export const NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CompanyQuoteConfigInterface',
)

export type NegotiableQuoteDataCompanyQuoteConfigExtensionInterface =
  typeof NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema.infer

export const NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema = type({
  'company_id?': type('string').describe('Company id'),
  'extension_attributes?': NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema,
  is_quote_enabled: type('boolean').describe('Quote enabled for company'),
}).describe('Interface CompanyQuoteConfigInterface')

export type NegotiableQuoteDataCompanyQuoteConfigInterface =
  typeof NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema.infer

export const CompanyDataCompanyExtensionInterfaceSchema = type({
  'applicable_payment_method?': 'number.integer',
  'available_payment_methods?': 'string',
  'quote_config?': NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema,
  'use_config_settings?': 'number.integer',
}).describe('ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyInterface')

export type CompanyDataCompanyExtensionInterface =
  typeof CompanyDataCompanyExtensionInterfaceSchema.infer

export const CompanyDataCompanyInterfaceSchema = type({
  'city?': type('string').describe('City.'),
  'comment?': type('string').describe('Comment.'),
  'company_email?': type('string').describe('Company email.'),
  'company_name?': type('string').describe('Company name.'),
  'country_id?': type('string').describe('Country.'),
  customer_group_id: type('number.integer').describe('Customer Group Id.'),
  'extension_attributes?': CompanyDataCompanyExtensionInterfaceSchema,
  'id?': type('number.integer').describe('Id.'),
  'legal_name?': type('string').describe('Legal name.'),
  'postcode?': type('string').describe('Postcode.'),
  'region?': type('string').describe('Region.'),
  'region_id?': type('string').describe('Region Id.'),
  reject_reason: type('string').describe('Reject Reason.'),
  rejected_at: type('string').describe('Rejected at time.'),
  'reseller_id?': type('string').describe('Reseller Id.'),
  sales_representative_id: type('number.integer').describe('Sales Representative Id.'),
  'status?': type('number.integer').describe('Status.'),
  street: type('string[]').describe('Street.'),
  super_user_id: type('number.integer').describe('Company admin customer id.'),
  'telephone?': type('string').describe('Telephone.'),
  'vat_tax_id?': type('string').describe('Vat tax id.'),
}).describe('Interface for Company entity.')

export type CompanyDataCompanyInterface = typeof CompanyDataCompanyInterfaceSchema.infer

export const CompanyDataCompanyOrderExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyOrderInterface',
)

export type CompanyDataCompanyOrderExtensionInterface =
  typeof CompanyDataCompanyOrderExtensionInterfaceSchema.infer

export const CompanyDataCompanyOrderInterfaceSchema = type({
  'company_id?': type('number.integer').describe('Company ID.'),
  'company_name?': type('string').describe('Company name.'),
  'extension_attributes?': CompanyDataCompanyOrderExtensionInterfaceSchema,
  'order_id?': type('number.integer').describe('Order ID.'),
}).describe('Order company extension attributes interface. Adds new company attributes to orders.')

export type CompanyDataCompanyOrderInterface = typeof CompanyDataCompanyOrderInterfaceSchema.infer

export const CompanyDataCompanySearchResultsInterfaceSchema = type({
  items: type(CompanyDataCompanyInterfaceSchema).array().describe('Companies list'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for company search results')

export type CompanyDataCompanySearchResultsInterface =
  typeof CompanyDataCompanySearchResultsInterfaceSchema.infer

export const CompanyDataHierarchyExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\HierarchyInterface',
)

export type CompanyDataHierarchyExtensionInterface =
  typeof CompanyDataHierarchyExtensionInterfaceSchema.infer

export const CompanyDataHierarchyInterfaceSchema = type({
  'entity_id?': type('number.integer').describe('Entity ID.'),
  'entity_type?': type('string').describe('Entity type.'),
  'extension_attributes?': CompanyDataHierarchyExtensionInterfaceSchema,
  'structure_id?': type('number.integer').describe('Structure ID.'),
  'structure_parent_id?': type('number.integer').describe('Structure parent ID.'),
}).describe('Company hierarchy DTO interface for WebAPI.')

export type CompanyDataHierarchyInterface = typeof CompanyDataHierarchyInterfaceSchema.infer

export const CompanyDataPermissionInterfaceSchema = type({
  'id?': type('number.integer').describe('Id.'),
  permission: type('string').describe('Permission.'),
  resource_id: type('string').describe('Resource id.'),
  'role_id?': type('number.integer').describe('Role id.'),
}).describe('Permission interface.')

export type CompanyDataPermissionInterface = typeof CompanyDataPermissionInterfaceSchema.infer

export const CompanyDataRoleExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\RoleInterface',
)

export type CompanyDataRoleExtensionInterface = typeof CompanyDataRoleExtensionInterfaceSchema.infer

export const CompanyDataRoleInterfaceSchema = type({
  'company_id?': type('number.integer').describe('Company id.'),
  'extension_attributes?': CompanyDataRoleExtensionInterfaceSchema,
  'id?': type('number.integer').describe('Role id.'),
  permissions: type(CompanyDataPermissionInterfaceSchema).array().describe('Permissions.'),
  'role_name?': type('string').describe('Role name.'),
}).describe('Role data transfer object interface.')

export type CompanyDataRoleInterface = typeof CompanyDataRoleInterfaceSchema.infer

export const CompanyDataRoleSearchResultsInterfaceSchema = type({
  items: type(CompanyDataRoleInterfaceSchema).array().describe('Roles list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for role search results.')

export type CompanyDataRoleSearchResultsInterface =
  typeof CompanyDataRoleSearchResultsInterfaceSchema.infer

export const CompanyDataTeamExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\TeamInterface',
)

export type CompanyDataTeamExtensionInterface = typeof CompanyDataTeamExtensionInterfaceSchema.infer

export const CompanyDataTeamInterfaceSchema = type({
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'description?': type('string').describe('Description'),
  'extension_attributes?': CompanyDataTeamExtensionInterfaceSchema,
  'id?': type('number.integer').describe('ID'),
  'name?': type('string').describe('Name'),
}).describe('Team interface')

export type CompanyDataTeamInterface = typeof CompanyDataTeamInterfaceSchema.infer

export const CompanyDataTeamSearchResultsInterfaceSchema = type({
  items: type(CompanyDataTeamInterfaceSchema).array().describe('Teams list'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for company team search results')

export type CompanyDataTeamSearchResultsInterface =
  typeof CompanyDataTeamSearchResultsInterfaceSchema.infer

export const CustomerDataAddressExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\AddressInterface',
)

export type CustomerDataAddressExtensionInterface =
  typeof CustomerDataAddressExtensionInterfaceSchema.infer

export const CustomerDataRegionExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\RegionInterface',
)

export type CustomerDataRegionExtensionInterface =
  typeof CustomerDataRegionExtensionInterfaceSchema.infer

export const CustomerDataRegionInterfaceSchema = type({
  'extension_attributes?': CustomerDataRegionExtensionInterfaceSchema,
  region: type('string').describe('Region'),
  region_code: type('string').describe('Region code'),
  region_id: type('number.integer').describe('Region id'),
}).describe('Customer address region interface.')

export type CustomerDataRegionInterface = typeof CustomerDataRegionInterfaceSchema.infer

export const CustomerDataAddressInterfaceSchema = type({
  'city?': type('string').describe('City name'),
  'company?': type('string').describe('Company'),
  'country_id?': type('string').describe('Country code in ISO_3166-2 format'),
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'customer_id?': type('number.integer').describe('Customer ID'),
  'default_billing?': type('boolean').describe('If this address is default billing address'),
  'default_shipping?': type('boolean').describe('If this address is default shipping address.'),
  'extension_attributes?': CustomerDataAddressExtensionInterfaceSchema,
  'fax?': type('string').describe('Fax number'),
  'firstname?': type('string').describe('First name'),
  'id?': type('number.integer').describe('ID'),
  'lastname?': type('string').describe('Last name'),
  'middlename?': type('string').describe('Middle name'),
  'postcode?': type('string').describe('Postcode'),
  'prefix?': type('string').describe('Prefix'),
  'region?': CustomerDataRegionInterfaceSchema,
  'region_id?': type('number.integer').describe('Region ID'),
  'street?': type('string[]').describe('Street'),
  'suffix?': type('string').describe('Suffix'),
  'telephone?': type('string').describe('Telephone number'),
  'vat_id?': type('string').describe('Vat id'),
}).describe('Customer address interface.')

export type CustomerDataAddressInterface = typeof CustomerDataAddressInterfaceSchema.infer

export const CustomerDataOptionInterfaceSchema = scope({
  CustomerDataOptionInterfaceSchema: [
    {
      label: ['string', '@', 'Option label'],
      'options?': ['CustomerDataOptionInterfaceSchema[]', '@', 'Nested options'],
      'value?': ['string', '@', 'Option value'],
    },
    '@',
    'Option interface.',
  ],
}).export().CustomerDataOptionInterfaceSchema

export type CustomerDataOptionInterface = typeof CustomerDataOptionInterfaceSchema.infer

export const CustomerDataValidationRuleInterfaceSchema = type({
  name: type('string').describe('Validation rule name'),
  value: type('string').describe('Validation rule value'),
}).describe('Validation rule interface.')

export type CustomerDataValidationRuleInterface =
  typeof CustomerDataValidationRuleInterfaceSchema.infer

export const CustomerDataAttributeMetadataInterfaceSchema = type({
  attribute_code: type('string').describe('Code of the attribute.'),
  backend_type: type('string').describe('Backend type.'),
  data_model: type('string').describe('Data model for attribute.'),
  frontend_class: type('string').describe(
    'Class which is used to display the attribute on frontend.',
  ),
  frontend_input: type('string').describe('HTML for input element.'),
  frontend_label: type('string').describe('Label which supposed to be displayed on frontend.'),
  input_filter: type('string').describe('Template used for input (e.g. "date")'),
  'is_filterable_in_grid?': type('boolean').describe('It is filterable in customer grid'),
  'is_searchable_in_grid?': type('boolean').describe('It is searchable in customer grid'),
  'is_used_in_grid?': type('boolean').describe('It is used in customer grid'),
  'is_visible_in_grid?': type('boolean').describe('It is visible in customer grid'),
  multiline_count: type('number.integer').describe('Of lines of the attribute value.'),
  note: type('string').describe('The note attribute for the element.'),
  options: type(CustomerDataOptionInterfaceSchema)
    .array()
    .describe('Options of the attribute (key => value pairs for select)'),
  required: type('boolean').describe('Attribute is required.'),
  sort_order: type('number.integer').describe('Attributes sort order.'),
  store_label: type('string').describe('Label of the store.'),
  system: type('boolean').describe('This is a system attribute.'),
  user_defined: type('boolean').describe('Current attribute has been defined by a user.'),
  validation_rules: type(CustomerDataValidationRuleInterfaceSchema)
    .array()
    .describe('Validation rules.'),
  visible: type('boolean').describe('Attribute is visible on frontend.'),
}).describe('Customer attribute metadata interface.')

export type CustomerDataAttributeMetadataInterface =
  typeof CustomerDataAttributeMetadataInterfaceSchema.infer

export const CustomerDataCustomerExtensionInterfaceSchema = type({
  'amazon_id?': 'string',
  'company_attributes?': CompanyDataCompanyCustomerInterfaceSchema,
  'is_subscribed?': 'boolean',
  'vertex_customer_code?': 'string',
}).describe('ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\CustomerInterface')

export type CustomerDataCustomerExtensionInterface =
  typeof CustomerDataCustomerExtensionInterfaceSchema.infer

export const CustomerDataCustomerInterfaceSchema = type({
  'addresses?': type(CustomerDataAddressInterfaceSchema).array().describe('Customer addresses.'),
  'confirmation?': type('string').describe('Confirmation'),
  'created_at?': type('string').describe('Created at time'),
  'created_in?': type('string').describe('Created in area'),
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'default_billing?': type('string').describe('Default billing address id'),
  'default_shipping?': type('string').describe('Default shipping address id'),
  'disable_auto_group_change?': type('number.integer').describe('Disable auto group change flag.'),
  'dob?': type('string').describe('Date of birth'),
  email: type('string').describe('Email address'),
  'extension_attributes?': CustomerDataCustomerExtensionInterfaceSchema,
  firstname: type('string').describe('First name'),
  'gender?': type('number.integer').describe('Gender'),
  'group_id?': type('number.integer').describe('Group id'),
  'id?': type('number.integer').describe('Customer id'),
  lastname: type('string').describe('Last name'),
  'middlename?': type('string').describe('Middle name'),
  'prefix?': type('string').describe('Prefix'),
  'store_id?': type('number.integer').describe('Store id'),
  'suffix?': type('string').describe('Suffix'),
  'taxvat?': type('string').describe('Tax Vat'),
  'updated_at?': type('string').describe('Updated at time'),
  'website_id?': type('number.integer').describe('Website id'),
}).describe('Customer interface.')

export type CustomerDataCustomerInterface = typeof CustomerDataCustomerInterfaceSchema.infer

export const CustomerDataCustomerSearchResultsInterfaceSchema = type({
  items: type(CustomerDataCustomerInterfaceSchema).array().describe('Customers list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for customer search results.')

export type CustomerDataCustomerSearchResultsInterface =
  typeof CustomerDataCustomerSearchResultsInterfaceSchema.infer

export const CustomerDataGroupExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\GroupInterface',
)

export type CustomerDataGroupExtensionInterface =
  typeof CustomerDataGroupExtensionInterfaceSchema.infer

export const CustomerDataGroupInterfaceSchema = type({
  code: type('string').describe('Code'),
  'extension_attributes?': CustomerDataGroupExtensionInterfaceSchema,
  'id?': type('number.integer').describe('Id'),
  tax_class_id: type('number.integer').describe('Tax class id'),
  'tax_class_name?': type('string').describe('Tax class name'),
}).describe('Customer group interface.')

export type CustomerDataGroupInterface = typeof CustomerDataGroupInterfaceSchema.infer

export const CustomerDataGroupSearchResultsInterfaceSchema = type({
  items: type(CustomerDataGroupInterfaceSchema).array().describe('Customer groups list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for customer groups search results.')

export type CustomerDataGroupSearchResultsInterface =
  typeof CustomerDataGroupSearchResultsInterfaceSchema.infer

export const CustomerDataValidationResultsInterfaceSchema = type({
  messages: type('string[]').describe(
    'Error messages as array in case of validation failure, else return empty array.',
  ),
  valid: type('boolean').describe('If the provided data is valid.'),
}).describe('Validation results interface.')

export type CustomerDataValidationResultsInterface =
  typeof CustomerDataValidationResultsInterfaceSchema.infer

export const DirectoryDataCountryInformationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CountryInformationInterface',
)

export type DirectoryDataCountryInformationExtensionInterface =
  typeof DirectoryDataCountryInformationExtensionInterfaceSchema.infer

export const DirectoryDataRegionInformationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\RegionInformationInterface',
)

export type DirectoryDataRegionInformationExtensionInterface =
  typeof DirectoryDataRegionInformationExtensionInterfaceSchema.infer

export const DirectoryDataRegionInformationInterfaceSchema = type({
  code: type('string').describe('Region code'),
  'extension_attributes?': DirectoryDataRegionInformationExtensionInterfaceSchema,
  id: type('string').describe('Region id'),
  name: type('string').describe('Region name'),
}).describe('Region Information interface.')

export type DirectoryDataRegionInformationInterface =
  typeof DirectoryDataRegionInformationInterfaceSchema.infer

export const DirectoryDataCountryInformationInterfaceSchema = type({
  'available_regions?': type(DirectoryDataRegionInformationInterfaceSchema)
    .array()
    .describe('The available regions for the store.'),
  'extension_attributes?': DirectoryDataCountryInformationExtensionInterfaceSchema,
  full_name_english: type('string').describe('The country full name (in English) for the store.'),
  full_name_locale: type('string').describe(
    'The country full name (in store locale) for the store.',
  ),
  id: type('string').describe('The country id for the store.'),
  three_letter_abbreviation: type('string').describe(
    'The country 3 letter abbreviation for the store.',
  ),
  two_letter_abbreviation: type('string').describe(
    'The country 2 letter abbreviation for the store.',
  ),
}).describe('Country Information interface.')

export type DirectoryDataCountryInformationInterface =
  typeof DirectoryDataCountryInformationInterfaceSchema.infer

export const DirectoryDataCurrencyInformationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CurrencyInformationInterface',
)

export type DirectoryDataCurrencyInformationExtensionInterface =
  typeof DirectoryDataCurrencyInformationExtensionInterfaceSchema.infer

export const DirectoryDataExchangeRateExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\ExchangeRateInterface',
)

export type DirectoryDataExchangeRateExtensionInterface =
  typeof DirectoryDataExchangeRateExtensionInterfaceSchema.infer

export const DirectoryDataExchangeRateInterfaceSchema = type({
  currency_to: type('string').describe('The currency code associated with the exchange rate.'),
  'extension_attributes?': DirectoryDataExchangeRateExtensionInterfaceSchema,
  rate: type('number').describe(
    "The exchange rate for the associated currency and the store's base currency.",
  ),
}).describe('Exchange Rate interface.')

export type DirectoryDataExchangeRateInterface =
  typeof DirectoryDataExchangeRateInterfaceSchema.infer

export const DirectoryDataCurrencyInformationInterfaceSchema = type({
  available_currency_codes: type('string[]').describe(
    'The list of allowed currency codes for the store.',
  ),
  base_currency_code: type('string').describe('The base currency code for the store.'),
  base_currency_symbol: type('string').describe(
    'The currency symbol of the base currency for the store.',
  ),
  default_display_currency_code: type('string').describe(
    'The default display currency code for the store.',
  ),
  default_display_currency_symbol: type('string').describe(
    'The currency symbol of the default display currency for the store.',
  ),
  exchange_rates: type(DirectoryDataExchangeRateInterfaceSchema)
    .array()
    .describe('The list of exchange rate information for the store.'),
  'extension_attributes?': DirectoryDataCurrencyInformationExtensionInterfaceSchema,
}).describe('Currency Information interface.')

export type DirectoryDataCurrencyInformationInterface =
  typeof DirectoryDataCurrencyInformationInterfaceSchema.infer

export const EavDataAttributeGroupExtensionInterfaceSchema = type({
  'attribute_group_code?': 'string',
  'sort_order?': 'string',
}).describe('ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeGroupInterface')

export type EavDataAttributeGroupExtensionInterface =
  typeof EavDataAttributeGroupExtensionInterfaceSchema.infer

export const EavDataAttributeGroupInterfaceSchema = type({
  'attribute_group_id?': type('string').describe('Id'),
  'attribute_group_name?': type('string').describe('Name'),
  'attribute_set_id?': type('number.integer').describe('Attribute set id'),
  'extension_attributes?': EavDataAttributeGroupExtensionInterfaceSchema,
}).describe('Interface AttributeGroupInterface')

export type EavDataAttributeGroupInterface = typeof EavDataAttributeGroupInterfaceSchema.infer

export const EavDataAttributeGroupSearchResultsInterfaceSchema = type({
  items: type(EavDataAttributeGroupInterfaceSchema).array().describe('Attribute sets list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface AttributeGroupSearchResultsInterface')

export type EavDataAttributeGroupSearchResultsInterface =
  typeof EavDataAttributeGroupSearchResultsInterfaceSchema.infer

export const EavDataAttributeSetExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeSetInterface',
)

export type EavDataAttributeSetExtensionInterface =
  typeof EavDataAttributeSetExtensionInterfaceSchema.infer

export const EavDataAttributeSetInterfaceSchema = type({
  'attribute_set_id?': type('number.integer').describe('Attribute set ID'),
  attribute_set_name: type('string').describe('Attribute set name'),
  'entity_type_id?': type('number.integer').describe('Attribute set entity type id'),
  'extension_attributes?': EavDataAttributeSetExtensionInterfaceSchema,
  sort_order: type('number.integer').describe('Attribute set sort order index'),
}).describe('Interface AttributeSetInterface')

export type EavDataAttributeSetInterface = typeof EavDataAttributeSetInterfaceSchema.infer

export const EavDataAttributeSetSearchResultsInterfaceSchema = type({
  items: type(EavDataAttributeSetInterfaceSchema).array().describe('Attribute sets list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface AttributeSetSearchResultsInterface')

export type EavDataAttributeSetSearchResultsInterface =
  typeof EavDataAttributeSetSearchResultsInterfaceSchema.infer

export const ErrorParametersItemSchema = type({
  'fieldName?': type('string').describe('Missing or invalid field name'),
  'fieldValue?': type('string').describe('Incorrect field value'),
  'resources?': type('string').describe('ACL resource'),
}).describe('Error parameters item')

export type ErrorParametersItem = typeof ErrorParametersItemSchema.infer

export const ErrorParametersSchema = type(ErrorParametersItemSchema)
  .array()
  .describe('Error parameters list')

export type ErrorParameters = typeof ErrorParametersSchema.infer

export const ErrorErrorsItemSchema = type({
  'message?': type('string').describe('Error message'),
  'parameters?': ErrorParametersSchema,
}).describe('Error details')

export type ErrorErrorsItem = typeof ErrorErrorsItemSchema.infer

export const ErrorErrorsSchema = type(ErrorErrorsItemSchema).array().describe('Errors list')

export type ErrorErrors = typeof ErrorErrorsSchema.infer

export const ErrorResponseSchema = type({
  'code?': type('number.integer').describe('Error code'),
  'errors?': ErrorErrorsSchema,
  message: type('string').describe('Error message'),
  'parameters?': ErrorParametersSchema,
  'trace?': type('string').describe('Stack trace'),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const FrameworkMetadataObjectInterfaceSchema = type({
  attribute_code: type('string').describe('Code of the attribute.'),
}).describe('Provides metadata about an attribute.')

export type FrameworkMetadataObjectInterface = typeof FrameworkMetadataObjectInterfaceSchema.infer

export const FrameworkSearchAggregationValueInterfaceSchema = type({
  metrics: type('string[]').describe('Metrics'),
  value: type('string').describe('Aggregation'),
}).describe('Interface \\Magento\\Framework\\Api\\Search\\AggregationValueInterface')

export type FrameworkSearchAggregationValueInterface =
  typeof FrameworkSearchAggregationValueInterfaceSchema.infer

export const FrameworkSearchBucketInterfaceSchema = type({
  name: type('string').describe('Field name'),
  values: type(FrameworkSearchAggregationValueInterfaceSchema).array().describe('Field values'),
}).describe('Facet Bucket')

export type FrameworkSearchBucketInterface = typeof FrameworkSearchBucketInterfaceSchema.infer

export const FrameworkSearchAggregationInterfaceSchema = type({
  bucket_names: type('string[]').describe('Document field names'),
  buckets: type(FrameworkSearchBucketInterfaceSchema).array().describe('All Document fields'),
}).describe('Faceted data')

export type FrameworkSearchAggregationInterface =
  typeof FrameworkSearchAggregationInterfaceSchema.infer

export const FrameworkSearchDocumentInterfaceSchema = type({
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  id: 'number.integer',
}).describe('Interface \\Magento\\Framework\\Api\\Search\\DocumentInterface')

export type FrameworkSearchDocumentInterface = typeof FrameworkSearchDocumentInterfaceSchema.infer

export const FrameworkSearchSearchCriteriaInterfaceSchema = type({
  'current_page?': type('number.integer').describe('Current page.'),
  filter_groups: type(FrameworkSearchFilterGroupSchema)
    .array()
    .describe('A list of filter groups.'),
  'page_size?': type('number.integer').describe('Page size.'),
  request_name: 'string',
  'sort_orders?': type(FrameworkSortOrderSchema).array().describe('Sort order.'),
}).describe('Interface SearchCriteriaInterface')

export type FrameworkSearchSearchCriteriaInterface =
  typeof FrameworkSearchSearchCriteriaInterfaceSchema.infer

export const FrameworkSearchSearchResultInterfaceSchema = type({
  aggregations: FrameworkSearchAggregationInterfaceSchema,
  items: type(FrameworkSearchDocumentInterfaceSchema).array(),
  search_criteria: FrameworkSearchSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface SearchResultInterface')

export type FrameworkSearchSearchResultInterface =
  typeof FrameworkSearchSearchResultInterfaceSchema.infer

export const GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\GiftCardAccount\\Api\\Data\\GiftCardAccountInterface',
)

export type GiftCardAccountDataGiftCardAccountExtensionInterface =
  typeof GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema.infer

export const GiftCardAccountDataGiftCardAccountInterfaceSchema = type({
  base_gift_cards_amount: type('number').describe('Cards amount in base currency'),
  base_gift_cards_amount_used: type('number').describe('Cards amount used in base currency'),
  'extension_attributes?': GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema,
  gift_cards: type('string[]').describe('Cards codes'),
  gift_cards_amount: type('number').describe('Cards amount in quote currency'),
  gift_cards_amount_used: type('number').describe('Cards amount used in quote currency'),
}).describe('Gift Card Account data')

export type GiftCardAccountDataGiftCardAccountInterface =
  typeof GiftCardAccountDataGiftCardAccountInterfaceSchema.infer

export const GiftCardAccountDataGiftCardInterfaceSchema = type({
  amount: type('number').describe('Amount'),
  base_amount: type('number').describe('Base Amount'),
  code: type('string').describe('Code'),
  id: type('number.integer').describe('Id'),
}).describe('Gift Card data')

export type GiftCardAccountDataGiftCardInterface =
  typeof GiftCardAccountDataGiftCardInterfaceSchema.infer

export const GiftMessageDataMessageExtensionInterfaceSchema = type({
  'entity_id?': 'string',
  'entity_type?': 'string',
  'wrapping_add_printed_card?': 'boolean',
  'wrapping_allow_gift_receipt?': 'boolean',
  'wrapping_id?': 'number.integer',
}).describe('ExtensionInterface class for @see \\Magento\\GiftMessage\\Api\\Data\\MessageInterface')

export type GiftMessageDataMessageExtensionInterface =
  typeof GiftMessageDataMessageExtensionInterfaceSchema.infer

export const GiftMessageDataMessageInterfaceSchema = type({
  'customer_id?': type('number.integer').describe('Customer ID. Otherwise, null.'),
  'extension_attributes?': GiftMessageDataMessageExtensionInterfaceSchema,
  'gift_message_id?': type('number.integer').describe('Gift message ID. Otherwise, null.'),
  message: type('string').describe('Message text.'),
  recipient: type('string').describe('Recipient name.'),
  sender: type('string').describe('Sender name.'),
}).describe('Interface MessageInterface')

export type GiftMessageDataMessageInterface = typeof GiftMessageDataMessageInterfaceSchema.infer

export const GiftWrappingDataWrappingExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\GiftWrapping\\Api\\Data\\WrappingInterface',
)

export type GiftWrappingDataWrappingExtensionInterface =
  typeof GiftWrappingDataWrappingExtensionInterfaceSchema.infer

export const GiftWrappingDataWrappingInterfaceSchema = type({
  'base_currency_code?': 'string',
  base_price: 'number',
  design: 'string',
  'extension_attributes?': GiftWrappingDataWrappingExtensionInterfaceSchema,
  'image_base64_content?': 'string',
  'image_name?': 'string',
  'image_url?': type('string').describe('Wrapping image URL.'),
  status: 'number.integer',
  'website_ids?': 'number.integer[]',
  'wrapping_id?': 'number.integer',
}).describe('Interface WrappingInterface')

export type GiftWrappingDataWrappingInterface = typeof GiftWrappingDataWrappingInterfaceSchema.infer

export const GiftWrappingDataWrappingSearchResultsInterfaceSchema = type({
  items: type(GiftWrappingDataWrappingInterfaceSchema).array().describe('Items'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface WrappingSearchResultsInterface')

export type GiftWrappingDataWrappingSearchResultsInterface =
  typeof GiftWrappingDataWrappingSearchResultsInterfaceSchema.infer

export const NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\AttachmentContentInterface',
)

export type NegotiableQuoteDataAttachmentContentExtensionInterface =
  typeof NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema.infer

export const NegotiableQuoteDataAttachmentContentInterfaceSchema = type({
  base64_encoded_data: type('string').describe('Media data (base64 encoded content).'),
  'extension_attributes?': NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema,
  name: type('string').describe('File name.'),
  type: type('string').describe('MIME type.'),
}).describe('Attachment files content interface.')

export type NegotiableQuoteDataAttachmentContentInterface =
  typeof NegotiableQuoteDataAttachmentContentInterfaceSchema.infer

export const NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentAttachmentInterface',
)

export type NegotiableQuoteDataCommentAttachmentExtensionInterface =
  typeof NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema.infer

export const NegotiableQuoteDataCommentAttachmentInterfaceSchema = type({
  attachment_id: type('number.integer').describe('Attachment ID.'),
  comment_id: type('number.integer').describe('Comment ID.'),
  'extension_attributes?': NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema,
  file_name: type('string').describe('File name.'),
  file_path: type('string').describe('File path.'),
  file_type: type('string').describe('File type.'),
}).describe('Interface for quote comment attachment.')

export type NegotiableQuoteDataCommentAttachmentInterface =
  typeof NegotiableQuoteDataCommentAttachmentInterfaceSchema.infer

export const NegotiableQuoteDataCommentExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentInterface',
)

export type NegotiableQuoteDataCommentExtensionInterface =
  typeof NegotiableQuoteDataCommentExtensionInterfaceSchema.infer

export const NegotiableQuoteDataCommentInterfaceSchema = type({
  attachments: type(NegotiableQuoteDataCommentAttachmentInterfaceSchema)
    .array()
    .describe('Existing attachments.'),
  comment: type('string').describe('Comment.'),
  created_at: type('string').describe('Comment created at.'),
  creator_id: type('number.integer').describe('Comment creator ID.'),
  creator_type: type('number.integer').describe('The comment creator type.'),
  entity_id: type('number.integer').describe('Comment ID.'),
  'extension_attributes?': NegotiableQuoteDataCommentExtensionInterfaceSchema,
  is_decline: type('number.integer').describe('Is quote was declined by seller.'),
  is_draft: type('number.integer').describe('Is quote draft flag.'),
  parent_id: type('number.integer').describe('Negotiable quote ID, that this comment belongs to.'),
}).describe('Interface CommentInterface')

export type NegotiableQuoteDataCommentInterface =
  typeof NegotiableQuoteDataCommentInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteInterface',
)

export type NegotiableQuoteDataNegotiableQuoteExtensionInterface =
  typeof NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteInterfaceSchema = type({
  applied_rule_ids: type('string').describe('Quote rules.'),
  'base_negotiated_total_price?': type('number').describe(
    'Quote negotiated total price in base currency.',
  ),
  'base_original_total_price?': type('number').describe(
    'Quote original total price in base currency.',
  ),
  creator_id: type('number.integer').describe('Quote creator id.'),
  creator_type: type('number.integer').describe('Quote creator type.'),
  deleted_sku: type('string').describe('Deleted products sku.'),
  email_notification_status: type('number.integer').describe('Email notification status.'),
  expiration_period: type('string').describe('Expiration period.'),
  'extension_attributes?': NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema,
  has_unconfirmed_changes: type('boolean').describe('Has unconfirmed changes.'),
  is_address_draft: type('boolean').describe('Is address draft.'),
  is_customer_price_changed: type('boolean').describe('Customer price changes.'),
  is_regular_quote: type('boolean').describe('Is regular quote.'),
  is_shipping_tax_changed: type('boolean').describe('Shipping tax changes.'),
  negotiated_price_type: type('number.integer').describe('Negotiated price type.'),
  negotiated_price_value: type('number').describe('Negotiated price value.'),
  'negotiated_total_price?': type('number').describe('Quote negotiated total price.'),
  notifications: type('number.integer').describe('Quote notifications.'),
  'original_total_price?': type('number').describe('Quote original total price.'),
  quote_id: type('number.integer').describe('Negotiable quote ID.'),
  quote_name: type('string').describe('Negotiable quote name.'),
  shipping_price: type('number').describe('Proposed shipping price.'),
  status: type('string').describe('Negotiable quote status.'),
}).describe('Interface NegotiableQuoteInterface')

export type NegotiableQuoteDataNegotiableQuoteInterface =
  typeof NegotiableQuoteDataNegotiableQuoteInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemInterface',
)

export type NegotiableQuoteDataNegotiableQuoteItemExtensionInterface =
  typeof NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema = type({
  'extension_attributes?': NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema,
  item_id: type('number.integer').describe('Quote item id'),
  original_discount_amount: type('number').describe('Quote item original discount amount'),
  original_price: type('number').describe('Quote item original price'),
  original_tax_amount: type('number').describe('Quote item original tax amount'),
}).describe('Interface CompanyQuoteConfigInterface')

export type NegotiableQuoteDataNegotiableQuoteItemInterface =
  typeof NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema.infer

export const PaymentDataPaymentAdditionalInfoInterfaceSchema = type({
  key: type('string').describe('Object key'),
  value: type('string').describe('Object value'),
}).describe('Payment additional info interface.')

export type PaymentDataPaymentAdditionalInfoInterface =
  typeof PaymentDataPaymentAdditionalInfoInterfaceSchema.infer

export const QuoteDataShippingAssignmentExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingAssignmentInterface',
)

export type QuoteDataShippingAssignmentExtensionInterface =
  typeof QuoteDataShippingAssignmentExtensionInterfaceSchema.infer

export const QuoteDataCartItemExtensionInterfaceSchema = type({
  'negotiable_quote_item?': NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema,
}).describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartItemInterface')

export type QuoteDataCartItemExtensionInterface =
  typeof QuoteDataCartItemExtensionInterfaceSchema.infer

export const QuoteDataProductOptionExtensionInterfaceSchema = type({
  'bundle_options?': type(BundleDataBundleOptionInterfaceSchema).array(),
  'configurable_item_options?': type(
    ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema,
  ).array(),
  'custom_options?': type(CatalogDataCustomOptionInterfaceSchema).array(),
  'downloadable_option?': DownloadableDataDownloadableOptionInterfaceSchema,
  'giftcard_item_option?': GiftCardDataGiftCardOptionInterfaceSchema,
}).describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ProductOptionInterface')

export type QuoteDataProductOptionExtensionInterface =
  typeof QuoteDataProductOptionExtensionInterfaceSchema.infer

export const QuoteDataProductOptionInterfaceSchema = type({
  'extension_attributes?': QuoteDataProductOptionExtensionInterfaceSchema,
}).describe('Product option interface')

export type QuoteDataProductOptionInterface = typeof QuoteDataProductOptionInterfaceSchema.infer

export const QuoteDataCartItemInterfaceSchema = type({
  'extension_attributes?': QuoteDataCartItemExtensionInterfaceSchema,
  'item_id?': type('number.integer').describe('Item ID. Otherwise, null.'),
  'name?': type('string').describe('Product name. Otherwise, null.'),
  'price?': type('number').describe('Product price. Otherwise, null.'),
  'product_option?': QuoteDataProductOptionInterfaceSchema,
  'product_type?': type('string').describe('Product type. Otherwise, null.'),
  qty: type('number').describe('Product quantity.'),
  quote_id: type('string').describe('Quote id.'),
  'sku?': type('string').describe('Product SKU. Otherwise, null.'),
}).describe('Interface CartItemInterface')

export type QuoteDataCartItemInterface = typeof QuoteDataCartItemInterfaceSchema.infer

export const QuoteDataShippingExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingInterface',
)

export type QuoteDataShippingExtensionInterface =
  typeof QuoteDataShippingExtensionInterfaceSchema.infer

export const QuoteDataShippingInterfaceSchema = type({
  address: QuoteDataAddressInterfaceSchema,
  'extension_attributes?': QuoteDataShippingExtensionInterfaceSchema,
  method: type('string').describe('Shipping method'),
}).describe('Interface ShippingInterface')

export type QuoteDataShippingInterface = typeof QuoteDataShippingInterfaceSchema.infer

export const QuoteDataShippingAssignmentInterfaceSchema = type({
  'extension_attributes?': QuoteDataShippingAssignmentExtensionInterfaceSchema,
  items: type(QuoteDataCartItemInterfaceSchema).array(),
  shipping: QuoteDataShippingInterfaceSchema,
}).describe('Interface ShippingAssignmentInterface')

export type QuoteDataShippingAssignmentInterface =
  typeof QuoteDataShippingAssignmentInterfaceSchema.infer

export const QuoteDataCartExtensionInterfaceSchema = type({
  'amazon_order_reference_id?': 'string',
  'negotiable_quote?': NegotiableQuoteDataNegotiableQuoteInterfaceSchema,
  'shipping_assignments?': type(QuoteDataShippingAssignmentInterfaceSchema).array(),
}).describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartInterface')

export type QuoteDataCartExtensionInterface = typeof QuoteDataCartExtensionInterfaceSchema.infer

export const QuoteDataCurrencyExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CurrencyInterface',
)

export type QuoteDataCurrencyExtensionInterface =
  typeof QuoteDataCurrencyExtensionInterfaceSchema.infer

export const QuoteDataCurrencyInterfaceSchema = type({
  'base_currency_code?': type('string').describe('Base currency code'),
  'base_to_global_rate?': type('number').describe('Base currency to global currency rate'),
  'base_to_quote_rate?': type('number').describe('Base currency to quote currency rate'),
  'extension_attributes?': QuoteDataCurrencyExtensionInterfaceSchema,
  'global_currency_code?': type('string').describe('Global currency code'),
  'quote_currency_code?': type('string').describe('Quote currency code'),
  'store_currency_code?': type('string').describe('Store currency code'),
  'store_to_base_rate?': type('number').describe('Store currency to base currency rate'),
  'store_to_quote_rate?': type('number').describe('Store currency to quote currency rate'),
}).describe('Interface CurrencyInterface')

export type QuoteDataCurrencyInterface = typeof QuoteDataCurrencyInterfaceSchema.infer

export const QuoteDataCartInterfaceSchema = type({
  'billing_address?': QuoteDataAddressInterfaceSchema,
  'converted_at?': type('string').describe('Cart conversion date and time. Otherwise, null.'),
  'created_at?': type('string').describe('Cart creation date and time. Otherwise, null.'),
  'currency?': QuoteDataCurrencyInterfaceSchema,
  customer: CustomerDataCustomerInterfaceSchema,
  'customer_is_guest?': type('boolean').describe(
    'For guest customers, false for logged in customers',
  ),
  'customer_note?': type('string').describe('Notice text'),
  'customer_note_notify?': type('boolean').describe('Customer notification flag'),
  'customer_tax_class_id?': type('number.integer').describe('Customer tax class ID.'),
  'extension_attributes?': QuoteDataCartExtensionInterfaceSchema,
  id: type('number.integer').describe('Cart/quote ID.'),
  'is_active?': type('boolean').describe('Active status flag value. Otherwise, null.'),
  'is_virtual?': type('boolean').describe('Virtual flag value. Otherwise, null.'),
  'items?': type(QuoteDataCartItemInterfaceSchema)
    .array()
    .describe('Array of items. Otherwise, null.'),
  'items_count?': type('number.integer').describe(
    'Number of different items or products in the cart. Otherwise, null.',
  ),
  'items_qty?': type('number').describe('Total quantity of all cart items. Otherwise, null.'),
  'orig_order_id?': type('number.integer').describe('Original order ID. Otherwise, null.'),
  'reserved_order_id?': type('string').describe('Reserved order ID. Otherwise, null.'),
  store_id: type('number.integer').describe('Store identifier'),
  'updated_at?': type('string').describe('Cart last update date and time. Otherwise, null.'),
}).describe('Interface CartInterface')

export type QuoteDataCartInterface = typeof QuoteDataCartInterfaceSchema.infer

export const QuoteDataCartSearchResultsInterfaceSchema = type({
  items: type(QuoteDataCartInterfaceSchema).array().describe('Carts list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface CartSearchResultsInterface')

export type QuoteDataCartSearchResultsInterface =
  typeof QuoteDataCartSearchResultsInterfaceSchema.infer

export const QuoteDataPaymentExtensionInterfaceSchema = type({
  'agreement_ids?': 'string[]',
}).describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\PaymentInterface')

export type QuoteDataPaymentExtensionInterface =
  typeof QuoteDataPaymentExtensionInterfaceSchema.infer

export const QuoteDataPaymentInterfaceSchema = type({
  'additional_data?': type('string[]').describe('Payment additional details'),
  'extension_attributes?': QuoteDataPaymentExtensionInterfaceSchema,
  method: type('string').describe('Payment method code'),
  'po_number?': type('string').describe('Purchase order number'),
}).describe('Interface PaymentInterface')

export type QuoteDataPaymentInterface = typeof QuoteDataPaymentInterfaceSchema.infer

export const QuoteDataShippingMethodExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingMethodInterface',
)

export type QuoteDataShippingMethodExtensionInterface =
  typeof QuoteDataShippingMethodExtensionInterfaceSchema.infer

export const QuoteDataShippingMethodInterfaceSchema = type({
  amount: type('number').describe('Shipping amount in store currency.'),
  available: type('boolean').describe(
    'The value of the availability flag for the current shipping method.',
  ),
  base_amount: type('number').describe('Shipping amount in base currency.'),
  carrier_code: type('string').describe('Shipping carrier code.'),
  'carrier_title?': type('string').describe('Shipping carrier title. Otherwise, null.'),
  error_message: type('string').describe('Shipping Error message.'),
  'extension_attributes?': QuoteDataShippingMethodExtensionInterfaceSchema,
  method_code: type('string').describe('Shipping method code.'),
  'method_title?': type('string').describe('Shipping method title. Otherwise, null.'),
  price_excl_tax: type('number').describe('Shipping price excl tax.'),
  price_incl_tax: type('number').describe('Shipping price incl tax.'),
}).describe('Interface ShippingMethodInterface')

export type QuoteDataShippingMethodInterface = typeof QuoteDataShippingMethodInterfaceSchema.infer

export const QuoteDataTotalsAdditionalDataExtensionInterfaceSchema = type({
  'gift_messages?': type(GiftMessageDataMessageInterfaceSchema).array(),
}).describe(
  'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsAdditionalDataInterface',
)

export type QuoteDataTotalsAdditionalDataExtensionInterface =
  typeof QuoteDataTotalsAdditionalDataExtensionInterfaceSchema.infer

export const QuoteDataTotalsAdditionalDataInterfaceSchema = type({
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'extension_attributes?': QuoteDataTotalsAdditionalDataExtensionInterfaceSchema,
}).describe('Additional data for totals collection.')

export type QuoteDataTotalsAdditionalDataInterface =
  typeof QuoteDataTotalsAdditionalDataInterfaceSchema.infer

export const RequisitionListDataRequisitionListExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListInterface',
)

export type RequisitionListDataRequisitionListExtensionInterface =
  typeof RequisitionListDataRequisitionListExtensionInterfaceSchema.infer

export const RequisitionListDataRequisitionListItemExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListItemInterface',
)

export type RequisitionListDataRequisitionListItemExtensionInterface =
  typeof RequisitionListDataRequisitionListItemExtensionInterfaceSchema.infer

export const RequisitionListDataRequisitionListItemInterfaceSchema = type({
  added_at: type('string').describe('Added_at value.'),
  'extension_attributes?': RequisitionListDataRequisitionListItemExtensionInterfaceSchema,
  id: type('number.integer').describe('Requisition List ID.'),
  options: type('string[]').describe('Requisition list item options.'),
  qty: type('number').describe('Product Qty.'),
  requisition_list_id: type('number.integer').describe('Requisition List ID.'),
  sku: type('string').describe('Product SKU.'),
  store_id: type('number.integer').describe('Store ID.'),
}).describe('Interface RequisitionListItemInterface')

export type RequisitionListDataRequisitionListItemInterface =
  typeof RequisitionListDataRequisitionListItemInterfaceSchema.infer

export const RequisitionListDataRequisitionListInterfaceSchema = type({
  customer_id: type('number.integer').describe('Customer ID'),
  description: type('string').describe('Requisition List Description'),
  'extension_attributes?': RequisitionListDataRequisitionListExtensionInterfaceSchema,
  id: type('number.integer').describe('Requisition List ID'),
  items: type(RequisitionListDataRequisitionListItemInterfaceSchema)
    .array()
    .describe('Requisition List Items'),
  name: type('string').describe('Requisition List Name'),
  updated_at: type('string').describe('Requisition List Update Time'),
}).describe('Interface RequisitionListInterface')

export type RequisitionListDataRequisitionListInterface =
  typeof RequisitionListDataRequisitionListInterfaceSchema.infer

export const RmaDataCommentExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\CommentInterface',
)

export type RmaDataCommentExtensionInterface = typeof RmaDataCommentExtensionInterfaceSchema.infer

export const RmaDataCommentInterfaceSchema = type({
  admin: type('boolean').describe('Is_admin'),
  comment: type('string').describe('Comment'),
  created_at: type('string').describe('Created_at'),
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  customer_notified: type('boolean').describe('Is_customer_notified'),
  entity_id: type('number.integer').describe('Entity_id'),
  'extension_attributes?': RmaDataCommentExtensionInterfaceSchema,
  rma_entity_id: type('number.integer').describe('Rma Id'),
  status: type('string').describe('Status'),
  visible_on_front: type('boolean').describe('Is_visible_on_front'),
}).describe('Interface CommentInterface')

export type RmaDataCommentInterface = typeof RmaDataCommentInterfaceSchema.infer

export const RmaDataCommentSearchResultInterfaceSchema = type({
  items: type(RmaDataCommentInterfaceSchema).array().describe('Rma Status History list'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface CommentSearchResultInterface')

export type RmaDataCommentSearchResultInterface =
  typeof RmaDataCommentSearchResultInterfaceSchema.infer

export const RmaDataItemExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\ItemInterface',
)

export type RmaDataItemExtensionInterface = typeof RmaDataItemExtensionInterfaceSchema.infer

export const RmaDataItemInterfaceSchema = type({
  condition: type('string').describe('Condition'),
  entity_id: type('number.integer').describe('Id'),
  'extension_attributes?': RmaDataItemExtensionInterfaceSchema,
  order_item_id: type('number.integer').describe('Order_item_id'),
  qty_approved: type('number.integer').describe('Qty_approved'),
  qty_authorized: type('number.integer').describe('Qty_authorized'),
  qty_requested: type('number.integer').describe('Qty_requested'),
  qty_returned: type('number.integer').describe('Qty_returned'),
  reason: type('string').describe('Reason'),
  resolution: type('string').describe('Resolution'),
  rma_entity_id: type('number.integer').describe('RMA id'),
  status: type('string').describe('Status'),
}).describe('Interface CategoryInterface')

export type RmaDataItemInterface = typeof RmaDataItemInterfaceSchema.infer

export const RmaDataRmaExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\RmaInterface',
)

export type RmaDataRmaExtensionInterface = typeof RmaDataRmaExtensionInterfaceSchema.infer

export const RmaDataTrackExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\TrackInterface',
)

export type RmaDataTrackExtensionInterface = typeof RmaDataTrackExtensionInterfaceSchema.infer

export const RmaDataTrackInterfaceSchema = type({
  carrier_code: type('string').describe('Carrier code'),
  carrier_title: type('string').describe('Carrier title'),
  entity_id: type('number.integer').describe('Entity id'),
  'extension_attributes?': RmaDataTrackExtensionInterfaceSchema,
  rma_entity_id: type('number.integer').describe('Rma entity id'),
  track_number: type('string').describe('Track number'),
}).describe('Interface TrackInterface')

export type RmaDataTrackInterface = typeof RmaDataTrackInterfaceSchema.infer

export const RmaDataRmaInterfaceSchema = type({
  comments: type(RmaDataCommentInterfaceSchema).array().describe('Comments list'),
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  customer_custom_email: type('string').describe('Customer_custom_email'),
  customer_id: type('number.integer').describe('Customer_id'),
  date_requested: type('string').describe('Date_requested'),
  entity_id: type('number.integer').describe('Entity_id'),
  'extension_attributes?': RmaDataRmaExtensionInterfaceSchema,
  increment_id: type('string').describe('Entity_id'),
  items: type(RmaDataItemInterfaceSchema).array().describe('Items'),
  order_id: type('number.integer').describe('Order_id'),
  order_increment_id: type('string').describe('Order_increment_id'),
  status: type('string').describe('Status'),
  store_id: type('number.integer').describe('Store_id'),
  tracks: type(RmaDataTrackInterfaceSchema).array().describe('Tracks list'),
}).describe('Interface RmaInterface')

export type RmaDataRmaInterface = typeof RmaDataRmaInterfaceSchema.infer

export const RmaDataRmaSearchResultInterfaceSchema = type({
  items: type(RmaDataRmaInterfaceSchema).array().describe('Rma list'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface RmaSearchResultInterface')

export type RmaDataRmaSearchResultInterface = typeof RmaDataRmaSearchResultInterfaceSchema.infer

export const RmaDataTrackSearchResultInterfaceSchema = type({
  items: type(RmaDataTrackInterfaceSchema).array().describe('Rma list'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface TrackSearchResultInterface')

export type RmaDataTrackSearchResultInterface = typeof RmaDataTrackSearchResultInterfaceSchema.infer

export const SalesDataCreditmemoCommentCreationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentCreationInterface',
)

export type SalesDataCreditmemoCommentCreationExtensionInterface =
  typeof SalesDataCreditmemoCommentCreationExtensionInterfaceSchema.infer

export const SalesDataCreditmemoCommentCreationInterfaceSchema = type({
  comment: type('string').describe('Comment.'),
  'extension_attributes?': SalesDataCreditmemoCommentCreationExtensionInterfaceSchema,
  is_visible_on_front: type('number.integer').describe('Is-visible-on-storefront flag value.'),
}).describe('Interface CreditmemoCommentCreationInterface')

export type SalesDataCreditmemoCommentCreationInterface =
  typeof SalesDataCreditmemoCommentCreationInterfaceSchema.infer

export const SalesDataCreditmemoCommentExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentInterface',
)

export type SalesDataCreditmemoCommentExtensionInterface =
  typeof SalesDataCreditmemoCommentExtensionInterfaceSchema.infer

export const SalesDataCreditmemoCommentInterfaceSchema = type({
  comment: type('string').describe('Comment.'),
  'created_at?': type('string').describe('Created-at timestamp.'),
  'entity_id?': type('number.integer').describe('Credit memo ID.'),
  'extension_attributes?': SalesDataCreditmemoCommentExtensionInterfaceSchema,
  is_customer_notified: type('number.integer').describe('Is-customer-notified flag value.'),
  is_visible_on_front: type('number.integer').describe('Is-visible-on-storefront flag value.'),
  parent_id: type('number.integer').describe('Parent ID.'),
}).describe(
  'Credit memo comment interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
)

export type SalesDataCreditmemoCommentInterface =
  typeof SalesDataCreditmemoCommentInterfaceSchema.infer

export const SalesDataCreditmemoCommentSearchResultInterfaceSchema = type({
  items: type(SalesDataCreditmemoCommentInterfaceSchema)
    .array()
    .describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe(
  'Credit memo comment search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
)

export type SalesDataCreditmemoCommentSearchResultInterface =
  typeof SalesDataCreditmemoCommentSearchResultInterfaceSchema.infer

export const SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema = type({
  'return_to_stock_items?': 'number.integer[]',
}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCreationArgumentsInterface',
)

export type SalesDataCreditmemoCreationArgumentsExtensionInterface =
  typeof SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema.infer

export const SalesDataCreditmemoCreationArgumentsInterfaceSchema = type({
  'adjustment_negative?': type('number').describe('Credit memo negative adjustment.'),
  'adjustment_positive?': type('number').describe('Credit memo positive adjustment.'),
  'extension_attributes?': SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema,
  'shipping_amount?': type('number').describe('Credit memo shipping amount.'),
}).describe('Interface CreditmemoCreationArgumentsInterface')

export type SalesDataCreditmemoCreationArgumentsInterface =
  typeof SalesDataCreditmemoCreationArgumentsInterfaceSchema.infer

export const SalesDataCreditmemoExtensionInterfaceSchema = type({
  'base_customer_balance_amount?': 'number',
  'base_gift_cards_amount?': 'number',
  'customer_balance_amount?': 'number',
  'gift_cards_amount?': 'number',
  'gw_base_price?': 'string',
  'gw_base_tax_amount?': 'string',
  'gw_card_base_price?': 'string',
  'gw_card_base_tax_amount?': 'string',
  'gw_card_price?': 'string',
  'gw_card_tax_amount?': 'string',
  'gw_items_base_price?': 'string',
  'gw_items_base_tax_amount?': 'string',
  'gw_items_price?': 'string',
  'gw_items_tax_amount?': 'string',
  'gw_price?': 'string',
  'gw_tax_amount?': 'string',
}).describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoInterface')

export type SalesDataCreditmemoExtensionInterface =
  typeof SalesDataCreditmemoExtensionInterfaceSchema.infer

export const SalesDataCreditmemoItemExtensionInterfaceSchema = type({
  'invoice_text_codes?': 'string[]',
  'tax_codes?': 'string[]',
  'vertex_tax_codes?': 'string[]',
}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemInterface',
)

export type SalesDataCreditmemoItemExtensionInterface =
  typeof SalesDataCreditmemoItemExtensionInterfaceSchema.infer

export const SalesDataCreditmemoItemInterfaceSchema = type({
  'additional_data?': type('string').describe('Additional data.'),
  base_cost: type('number').describe('The base cost for a credit memo item.'),
  'base_discount_amount?': type('number').describe(
    'The base discount amount for a credit memo item.',
  ),
  'base_discount_tax_compensation_amount?': type('number').describe(
    'The base discount tax compensation amount for a credit memo item.',
  ),
  base_price: type('number').describe('The base price for a credit memo item.'),
  'base_price_incl_tax?': type('number').describe('Base price including tax.'),
  'base_row_total?': type('number').describe('Base row total.'),
  'base_row_total_incl_tax?': type('number').describe('Base row total including tax.'),
  'base_tax_amount?': type('number').describe('Base tax amount.'),
  'base_weee_tax_applied_amount?': type('number').describe('Base WEEE tax applied amount.'),
  'base_weee_tax_applied_row_amnt?': type('number').describe('Base WEEE tax applied row amount.'),
  'base_weee_tax_disposition?': type('number').describe('Base WEEE tax disposition.'),
  'base_weee_tax_row_disposition?': type('number').describe('Base WEEE tax row disposition.'),
  'description?': type('string').describe('Description.'),
  'discount_amount?': type('number').describe('Discount amount.'),
  'discount_tax_compensation_amount?': type('number').describe('Discount tax compensation amount.'),
  entity_id: type('number.integer').describe('Credit memo item ID.'),
  'extension_attributes?': SalesDataCreditmemoItemExtensionInterfaceSchema,
  'name?': type('string').describe('Name.'),
  order_item_id: type('number.integer').describe('Order item ID.'),
  'parent_id?': type('number.integer').describe('Parent ID.'),
  'price?': type('number').describe('Price.'),
  'price_incl_tax?': type('number').describe('Price including tax.'),
  'product_id?': type('number.integer').describe('Product ID.'),
  qty: type('number').describe('Quantity.'),
  'row_total?': type('number').describe('Row total.'),
  'row_total_incl_tax?': type('number').describe('Row total including tax.'),
  'sku?': type('string').describe('SKU.'),
  'tax_amount?': type('number').describe('Tax amount.'),
  'weee_tax_applied?': type('string').describe('WEEE tax applied.'),
  'weee_tax_applied_amount?': type('number').describe('WEEE tax applied amount.'),
  'weee_tax_applied_row_amount?': type('number').describe('WEEE tax applied row amount.'),
  'weee_tax_disposition?': type('number').describe('WEEE tax disposition.'),
  'weee_tax_row_disposition?': type('number').describe('WEEE tax row disposition.'),
}).describe(
  'Credit memo item interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo item is an invoiced item for which a merchant creates a credit memo.',
)

export type SalesDataCreditmemoItemInterface = typeof SalesDataCreditmemoItemInterfaceSchema.infer

export const SalesDataCreditmemoInterfaceSchema = type({
  'adjustment?': type('number').describe('Credit memo adjustment.'),
  'adjustment_negative?': type('number').describe('Credit memo negative adjustment.'),
  'adjustment_positive?': type('number').describe('Credit memo positive adjustment.'),
  'base_adjustment?': type('number').describe('Credit memo base adjustment.'),
  'base_adjustment_negative?': type('number').describe('Credit memo negative base adjustment.'),
  'base_adjustment_positive?': type('number').describe('Credit memo positive base adjustment.'),
  'base_currency_code?': type('string').describe('Credit memo base currency code.'),
  'base_discount_amount?': type('number').describe('Credit memo base discount amount.'),
  'base_discount_tax_compensation_amount?': type('number').describe(
    'Credit memo base discount tax compensation amount.',
  ),
  'base_grand_total?': type('number').describe('Credit memo base grand total.'),
  'base_shipping_amount?': type('number').describe('Credit memo base shipping amount.'),
  'base_shipping_discount_tax_compensation_amnt?': type('number').describe(
    'Credit memo base shipping discount tax compensation amount.',
  ),
  'base_shipping_incl_tax?': type('number').describe('Credit memo base shipping including tax.'),
  'base_shipping_tax_amount?': type('number').describe('Credit memo base shipping tax amount.'),
  'base_subtotal?': type('number').describe('Credit memo base subtotal.'),
  'base_subtotal_incl_tax?': type('number').describe('Credit memo base subtotal including tax.'),
  'base_tax_amount?': type('number').describe('Credit memo base tax amount.'),
  'base_to_global_rate?': type('number').describe('Credit memo base-to-global rate.'),
  'base_to_order_rate?': type('number').describe('Credit memo base-to-order rate.'),
  'billing_address_id?': type('number.integer').describe('Credit memo billing address ID.'),
  'comments?': type(SalesDataCreditmemoCommentInterfaceSchema)
    .array()
    .describe('Array of any credit memo comments. Otherwise, null.'),
  'created_at?': type('string').describe('Credit memo created-at timestamp.'),
  'creditmemo_status?': type('number.integer').describe('Credit memo status.'),
  'discount_amount?': type('number').describe('Credit memo discount amount.'),
  'discount_description?': type('string').describe('Credit memo discount description.'),
  'discount_tax_compensation_amount?': type('number').describe(
    'Credit memo discount tax compensation amount.',
  ),
  'email_sent?': type('number.integer').describe('Credit memo email sent flag value.'),
  'entity_id?': type('number.integer').describe('Credit memo ID.'),
  'extension_attributes?': SalesDataCreditmemoExtensionInterfaceSchema,
  'global_currency_code?': type('string').describe('Credit memo global currency code.'),
  'grand_total?': type('number').describe('Credit memo grand total.'),
  'increment_id?': type('string').describe('Credit memo increment ID.'),
  'invoice_id?': type('number.integer').describe('Credit memo invoice ID.'),
  items: type(SalesDataCreditmemoItemInterfaceSchema)
    .array()
    .describe('Array of credit memo items.'),
  'order_currency_code?': type('string').describe('Credit memo order currency code.'),
  order_id: type('number.integer').describe('Credit memo order ID.'),
  'shipping_address_id?': type('number.integer').describe('Credit memo shipping address ID.'),
  'shipping_amount?': type('number').describe('Credit memo shipping amount.'),
  'shipping_discount_tax_compensation_amount?': type('number').describe(
    'Credit memo shipping discount tax compensation amount.',
  ),
  'shipping_incl_tax?': type('number').describe('Credit memo shipping including tax.'),
  'shipping_tax_amount?': type('number').describe('Credit memo shipping tax amount.'),
  'state?': type('number.integer').describe('Credit memo state.'),
  'store_currency_code?': type('string').describe('Credit memo store currency code.'),
  'store_id?': type('number.integer').describe('Credit memo store ID.'),
  'store_to_base_rate?': type('number').describe('Credit memo store-to-base rate.'),
  'store_to_order_rate?': type('number').describe('Credit memo store-to-order rate.'),
  'subtotal?': type('number').describe('Credit memo subtotal.'),
  'subtotal_incl_tax?': type('number').describe('Credit memo subtotal including tax.'),
  'tax_amount?': type('number').describe('Credit memo tax amount.'),
  'transaction_id?': type('string').describe('Credit memo transaction ID.'),
  'updated_at?': type('string').describe('Credit memo updated-at timestamp.'),
}).describe(
  'Credit memo interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
)

export type SalesDataCreditmemoInterface = typeof SalesDataCreditmemoInterfaceSchema.infer

export const SalesDataCreditmemoItemCreationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemCreationInterface',
)

export type SalesDataCreditmemoItemCreationExtensionInterface =
  typeof SalesDataCreditmemoItemCreationExtensionInterfaceSchema.infer

export const SalesDataCreditmemoItemCreationInterfaceSchema = type({
  'extension_attributes?': SalesDataCreditmemoItemCreationExtensionInterfaceSchema,
  order_item_id: type('number.integer').describe('Order item ID.'),
  qty: type('number').describe('Quantity.'),
}).describe('Interface CreditmemoItemCreationInterface')

export type SalesDataCreditmemoItemCreationInterface =
  typeof SalesDataCreditmemoItemCreationInterfaceSchema.infer

export const SalesDataCreditmemoSearchResultInterfaceSchema = type({
  items: type(SalesDataCreditmemoInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe(
  'Credit memo search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
)

export type SalesDataCreditmemoSearchResultInterface =
  typeof SalesDataCreditmemoSearchResultInterfaceSchema.infer

export const SalesDataInvoiceCommentCreationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentCreationInterface',
)

export type SalesDataInvoiceCommentCreationExtensionInterface =
  typeof SalesDataInvoiceCommentCreationExtensionInterfaceSchema.infer

export const SalesDataInvoiceCommentCreationInterfaceSchema = type({
  comment: type('string').describe('Comment.'),
  'extension_attributes?': SalesDataInvoiceCommentCreationExtensionInterfaceSchema,
  is_visible_on_front: type('number.integer').describe('Is-visible-on-storefront flag value.'),
}).describe('Interface InvoiceCommentCreationInterface')

export type SalesDataInvoiceCommentCreationInterface =
  typeof SalesDataInvoiceCommentCreationInterfaceSchema.infer

export const SalesDataInvoiceCommentExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentInterface',
)

export type SalesDataInvoiceCommentExtensionInterface =
  typeof SalesDataInvoiceCommentExtensionInterfaceSchema.infer

export const SalesDataInvoiceCommentInterfaceSchema = type({
  comment: type('string').describe('Comment.'),
  'created_at?': type('string').describe('Created-at timestamp.'),
  'entity_id?': type('number.integer').describe('Invoice ID.'),
  'extension_attributes?': SalesDataInvoiceCommentExtensionInterfaceSchema,
  is_customer_notified: type('number.integer').describe('Is-customer-notified flag value.'),
  is_visible_on_front: type('number.integer').describe('Is-visible-on-storefront flag value.'),
  parent_id: type('number.integer').describe('Parent ID.'),
}).describe(
  'Invoice comment interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
)

export type SalesDataInvoiceCommentInterface = typeof SalesDataInvoiceCommentInterfaceSchema.infer

export const SalesDataInvoiceCommentSearchResultInterfaceSchema = type({
  items: type(SalesDataInvoiceCommentInterfaceSchema)
    .array()
    .describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe(
  'Invoice comment search result interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
)

export type SalesDataInvoiceCommentSearchResultInterface =
  typeof SalesDataInvoiceCommentSearchResultInterfaceSchema.infer

export const SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCreationArgumentsInterface',
)

export type SalesDataInvoiceCreationArgumentsExtensionInterface =
  typeof SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema.infer

export const SalesDataInvoiceCreationArgumentsInterfaceSchema = type({
  'extension_attributes?': SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema,
}).describe('Interface for creation arguments for Invoice.')

export type SalesDataInvoiceCreationArgumentsInterface =
  typeof SalesDataInvoiceCreationArgumentsInterfaceSchema.infer

export const SalesDataOrderAddressExtensionInterfaceSchema = type({
  'checkout_fields?': type(FrameworkAttributeInterfaceSchema).array(),
}).describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderAddressInterface')

export type SalesDataOrderAddressExtensionInterface =
  typeof SalesDataOrderAddressExtensionInterfaceSchema.infer

export const SalesDataOrderAddressInterfaceSchema = type({
  address_type: type('string').describe('Address type.'),
  city: type('string').describe('City.'),
  'company?': type('string').describe('Company.'),
  country_id: type('string').describe('Country ID.'),
  'customer_address_id?': type('number.integer').describe('Country address ID.'),
  'customer_id?': type('number.integer').describe('Customer ID.'),
  'email?': type('string').describe('Email address.'),
  'entity_id?': type('number.integer').describe('Order address ID.'),
  'extension_attributes?': SalesDataOrderAddressExtensionInterfaceSchema,
  'fax?': type('string').describe('Fax number.'),
  firstname: type('string').describe('First name.'),
  lastname: type('string').describe('Last name.'),
  'middlename?': type('string').describe('Middle name.'),
  'parent_id?': type('number.integer').describe('Parent ID.'),
  postcode: type('string').describe('Postal code.'),
  'prefix?': type('string').describe('Prefix.'),
  'region?': type('string').describe('Region.'),
  'region_code?': type('string').describe('Region code.'),
  'region_id?': type('number.integer').describe('Region ID.'),
  'street?': type('string[]').describe('Array of any street values. Otherwise, null.'),
  'suffix?': type('string').describe('Suffix.'),
  telephone: type('string').describe('Telephone number.'),
  'vat_id?': type('string').describe('VAT ID.'),
  'vat_is_valid?': type('number.integer').describe('VAT-is-valid flag value.'),
  'vat_request_date?': type('string').describe('VAT request date.'),
  'vat_request_id?': type('string').describe('VAT request ID.'),
  'vat_request_success?': type('number.integer').describe('VAT-request-success flag value.'),
}).describe(
  'Order address interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
)

export type SalesDataOrderAddressInterface = typeof SalesDataOrderAddressInterfaceSchema.infer

export const TaxDataAppliedTaxRateExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\AppliedTaxRateInterface',
)

export type TaxDataAppliedTaxRateExtensionInterface =
  typeof TaxDataAppliedTaxRateExtensionInterfaceSchema.infer

export const TaxDataAppliedTaxRateInterfaceSchema = type({
  'code?': type('string').describe('Code'),
  'extension_attributes?': TaxDataAppliedTaxRateExtensionInterfaceSchema,
  'percent?': type('number').describe('Tax Percent'),
  'title?': type('string').describe('Title'),
}).describe('Applied tax rate interface.')

export type TaxDataAppliedTaxRateInterface = typeof TaxDataAppliedTaxRateInterfaceSchema.infer

export const TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema = type({
  'rates?': type(TaxDataAppliedTaxRateInterfaceSchema).array(),
}).describe(
  'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsAppliedTaxInterface',
)

export type TaxDataOrderTaxDetailsAppliedTaxExtensionInterface =
  typeof TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema.infer

export const TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema = type({
  amount: type('number').describe('Tax amount'),
  base_amount: type('number').describe('Tax amount in base currency'),
  'code?': type('string').describe('Code'),
  'extension_attributes?': TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema,
  'percent?': type('number').describe('Tax Percent'),
  'title?': type('string').describe('Title'),
}).describe('Interface OrderTaxDetailsAppliedTaxInterface')

export type TaxDataOrderTaxDetailsAppliedTaxInterface =
  typeof TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema.infer

export const TaxDataOrderTaxDetailsItemExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsItemInterface',
)

export type TaxDataOrderTaxDetailsItemExtensionInterface =
  typeof TaxDataOrderTaxDetailsItemExtensionInterfaceSchema.infer

export const TaxDataOrderTaxDetailsItemInterfaceSchema = type({
  'applied_taxes?': type(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema)
    .array()
    .describe('Applied taxes'),
  'associated_item_id?': type('number.integer').describe(
    'Associated item id if this item is associated with another item, null otherwise',
  ),
  'extension_attributes?': TaxDataOrderTaxDetailsItemExtensionInterfaceSchema,
  'item_id?': type('number.integer').describe('Item id if this item is a product'),
  'type?': type('string').describe('Type (shipping, product, weee, gift wrapping, etc)'),
}).describe('Interface OrderTaxDetailsItemInterface')

export type TaxDataOrderTaxDetailsItemInterface =
  typeof TaxDataOrderTaxDetailsItemInterfaceSchema.infer

export const SalesDataShippingAssignmentExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingAssignmentInterface',
)

export type SalesDataShippingAssignmentExtensionInterface =
  typeof SalesDataShippingAssignmentExtensionInterfaceSchema.infer

export const SalesDataOrderItemExtensionInterfaceSchema = type({
  'gift_message?': GiftMessageDataMessageInterfaceSchema,
  'gw_base_price?': 'string',
  'gw_base_price_invoiced?': 'string',
  'gw_base_price_refunded?': 'string',
  'gw_base_tax_amount?': 'string',
  'gw_base_tax_amount_invoiced?': 'string',
  'gw_base_tax_amount_refunded?': 'string',
  'gw_id?': 'string',
  'gw_price?': 'string',
  'gw_price_invoiced?': 'string',
  'gw_price_refunded?': 'string',
  'gw_tax_amount?': 'string',
  'gw_tax_amount_invoiced?': 'string',
  'gw_tax_amount_refunded?': 'string',
  'invoice_text_codes?': 'string[]',
  'tax_codes?': 'string[]',
  'vertex_tax_codes?': 'string[]',
}).describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderItemInterface')

export type SalesDataOrderItemExtensionInterface =
  typeof SalesDataOrderItemExtensionInterfaceSchema.infer

export const SalesDataOrderItemInterfaceSchema = scope({
  SalesDataOrderItemExtensionInterfaceSchema: SalesDataOrderItemExtensionInterfaceSchema,
  CatalogDataProductOptionInterfaceSchema: CatalogDataProductOptionInterfaceSchema,
  SalesDataOrderItemInterfaceSchema: [
    {
      'additional_data?': ['string', '@', 'Additional data.'],
      'amount_refunded?': ['number', '@', 'Amount refunded.'],
      'applied_rule_ids?': ['string', '@', 'Applied rule IDs.'],
      'base_amount_refunded?': ['number', '@', 'Base amount refunded.'],
      'base_cost?': ['number', '@', 'Base cost.'],
      'base_discount_amount?': ['number', '@', 'Base discount amount.'],
      'base_discount_invoiced?': ['number', '@', 'Base discount invoiced.'],
      'base_discount_refunded?': ['number', '@', 'Base discount refunded.'],
      'base_discount_tax_compensation_amount?': [
        'number',
        '@',
        'Base discount tax compensation amount.',
      ],
      'base_discount_tax_compensation_invoiced?': [
        'number',
        '@',
        'Base discount tax compensation invoiced.',
      ],
      'base_discount_tax_compensation_refunded?': [
        'number',
        '@',
        'Base discount tax compensation refunded.',
      ],
      'base_original_price?': ['number', '@', 'Base original price.'],
      'base_price?': ['number', '@', 'Base price.'],
      'base_price_incl_tax?': ['number', '@', 'Base price including tax.'],
      'base_row_invoiced?': ['number', '@', 'Base row invoiced.'],
      'base_row_total?': ['number', '@', 'Base row total.'],
      'base_row_total_incl_tax?': ['number', '@', 'Base row total including tax.'],
      'base_tax_amount?': ['number', '@', 'Base tax amount.'],
      'base_tax_before_discount?': ['number', '@', 'Base tax before discount.'],
      'base_tax_invoiced?': ['number', '@', 'Base tax invoiced.'],
      'base_tax_refunded?': ['number', '@', 'Base tax refunded.'],
      'base_weee_tax_applied_amount?': ['number', '@', 'Base WEEE tax applied amount.'],
      'base_weee_tax_applied_row_amnt?': ['number', '@', 'Base WEEE tax applied row amount.'],
      'base_weee_tax_disposition?': ['number', '@', 'Base WEEE tax disposition.'],
      'base_weee_tax_row_disposition?': ['number', '@', 'Base WEEE tax row disposition.'],
      'created_at?': ['string', '@', 'Created-at timestamp.'],
      'description?': ['string', '@', 'Description.'],
      'discount_amount?': ['number', '@', 'Discount amount.'],
      'discount_invoiced?': ['number', '@', 'Discount invoiced.'],
      'discount_percent?': ['number', '@', 'Discount percent.'],
      'discount_refunded?': ['number', '@', 'Discount refunded.'],
      'discount_tax_compensation_amount?': ['number', '@', 'Discount tax compensation amount.'],
      'discount_tax_compensation_canceled?': ['number', '@', 'Discount tax compensation canceled.'],
      'discount_tax_compensation_invoiced?': ['number', '@', 'Discount tax compensation invoiced.'],
      'discount_tax_compensation_refunded?': ['number', '@', 'Discount tax compensation refunded.'],
      'event_id?': ['number.integer', '@', 'Event ID.'],
      'ext_order_item_id?': ['string', '@', 'External order item ID.'],
      'extension_attributes?': 'SalesDataOrderItemExtensionInterfaceSchema',
      'free_shipping?': ['number.integer', '@', 'Free-shipping flag value.'],
      'gw_base_price?': ['number', '@', 'GW base price.'],
      'gw_base_price_invoiced?': ['number', '@', 'GW base price invoiced.'],
      'gw_base_price_refunded?': ['number', '@', 'GW base price refunded.'],
      'gw_base_tax_amount?': ['number', '@', 'GW base tax amount.'],
      'gw_base_tax_amount_invoiced?': ['number', '@', 'GW base tax amount invoiced.'],
      'gw_base_tax_amount_refunded?': ['number', '@', 'GW base tax amount refunded.'],
      'gw_id?': ['number.integer', '@', 'GW ID.'],
      'gw_price?': ['number', '@', 'GW price.'],
      'gw_price_invoiced?': ['number', '@', 'GW price invoiced.'],
      'gw_price_refunded?': ['number', '@', 'GW price refunded.'],
      'gw_tax_amount?': ['number', '@', 'GW tax amount.'],
      'gw_tax_amount_invoiced?': ['number', '@', 'GW tax amount invoiced.'],
      'gw_tax_amount_refunded?': ['number', '@', 'GW tax amount refunded.'],
      'is_qty_decimal?': ['number.integer', '@', 'Is-quantity-decimal flag value.'],
      'is_virtual?': ['number.integer', '@', 'Is-virtual flag value.'],
      'item_id?': ['number.integer', '@', 'Item ID.'],
      'locked_do_invoice?': ['number.integer', '@', 'Locked DO invoice flag value.'],
      'locked_do_ship?': ['number.integer', '@', 'Locked DO ship flag value.'],
      'name?': ['string', '@', 'Name.'],
      'no_discount?': ['number.integer', '@', 'No-discount flag value.'],
      'order_id?': ['number.integer', '@', 'Order ID.'],
      'original_price?': ['number', '@', 'Original price.'],
      'parent_item?': 'SalesDataOrderItemInterfaceSchema',
      'parent_item_id?': ['number.integer', '@', 'Parent item ID.'],
      'price?': ['number', '@', 'Price.'],
      'price_incl_tax?': ['number', '@', 'Price including tax.'],
      'product_id?': ['number.integer', '@', 'Product ID.'],
      'product_option?': 'CatalogDataProductOptionInterfaceSchema',
      'product_type?': ['string', '@', 'Product type.'],
      'qty_backordered?': ['number', '@', 'Quantity backordered.'],
      'qty_canceled?': ['number', '@', 'Quantity canceled.'],
      'qty_invoiced?': ['number', '@', 'Quantity invoiced.'],
      'qty_ordered?': ['number', '@', 'Quantity ordered.'],
      'qty_refunded?': ['number', '@', 'Quantity refunded.'],
      'qty_returned?': ['number', '@', 'Quantity returned.'],
      'qty_shipped?': ['number', '@', 'Quantity shipped.'],
      'quote_item_id?': ['number.integer', '@', 'Quote item ID.'],
      'row_invoiced?': ['number', '@', 'Row invoiced.'],
      'row_total?': ['number', '@', 'Row total.'],
      'row_total_incl_tax?': ['number', '@', 'Row total including tax.'],
      'row_weight?': ['number', '@', 'Row weight.'],
      sku: ['string', '@', 'SKU.'],
      'store_id?': ['number.integer', '@', 'Store ID.'],
      'tax_amount?': ['number', '@', 'Tax amount.'],
      'tax_before_discount?': ['number', '@', 'Tax before discount.'],
      'tax_canceled?': ['number', '@', 'Tax canceled.'],
      'tax_invoiced?': ['number', '@', 'Tax invoiced.'],
      'tax_percent?': ['number', '@', 'Tax percent.'],
      'tax_refunded?': ['number', '@', 'Tax refunded.'],
      'updated_at?': ['string', '@', 'Updated-at timestamp.'],
      'weee_tax_applied?': ['string', '@', 'WEEE tax applied.'],
      'weee_tax_applied_amount?': ['number', '@', 'WEEE tax applied amount.'],
      'weee_tax_applied_row_amount?': ['number', '@', 'WEEE tax applied row amount.'],
      'weee_tax_disposition?': ['number', '@', 'WEEE tax disposition.'],
      'weee_tax_row_disposition?': ['number', '@', 'WEEE tax row disposition.'],
      'weight?': ['number', '@', 'Weight.'],
    },
    '@',
    'Order item interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  ],
}).export().SalesDataOrderItemInterfaceSchema

export type SalesDataOrderItemInterface = typeof SalesDataOrderItemInterfaceSchema.infer

export const TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema = type({
  city: 'string',
  collection_point_id: 'string',
  country: 'string',
  name: 'string',
  postcode: 'string',
  recipient_address_id: 'number.integer',
  region: 'string',
  street: 'string[]',
}).describe('Temando Order Collection Point Interface – Order Details/Fulfillment')

export type TemandoShippingDataCollectionPointOrderCollectionPointInterface =
  typeof TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema.infer

export const TemandoShippingDataOrderShippingExperienceInterfaceSchema = type({
  code: 'string',
  cost: 'number',
  label: 'string',
}).describe(
  'Temando Shipping Experience Interface Local representation of a shipping rate in checkout. A set of shipping experiences is the result of creating an order at the Temando platform. (!) Needs to reside in Api namespace because selected shipping experience is exposed to public as a ShippingInterface extension attribute.',
)

export type TemandoShippingDataOrderShippingExperienceInterface =
  typeof TemandoShippingDataOrderShippingExperienceInterfaceSchema.infer

export const SalesDataShippingExtensionInterfaceSchema = type({
  'collection_point?': TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema,
  'ext_order_id?': 'string',
  'shipping_experience?': TemandoShippingDataOrderShippingExperienceInterfaceSchema,
}).describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingInterface')

export type SalesDataShippingExtensionInterface =
  typeof SalesDataShippingExtensionInterfaceSchema.infer

export const SalesDataTotalExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TotalInterface',
)

export type SalesDataTotalExtensionInterface = typeof SalesDataTotalExtensionInterfaceSchema.infer

export const SalesDataTotalInterfaceSchema = type({
  'base_shipping_amount?': type('number').describe('Base shipping amount.'),
  'base_shipping_canceled?': type('number').describe('Base shipping canceled.'),
  'base_shipping_discount_amount?': type('number').describe('Base shipping discount amount.'),
  'base_shipping_discount_tax_compensation_amnt?': type('number').describe(
    'Base shipping discount tax compensation amount.',
  ),
  'base_shipping_incl_tax?': type('number').describe('Base shipping including tax.'),
  'base_shipping_invoiced?': type('number').describe('Base shipping invoiced.'),
  'base_shipping_refunded?': type('number').describe('Base shipping refunded.'),
  'base_shipping_tax_amount?': type('number').describe('Base shipping tax amount.'),
  'base_shipping_tax_refunded?': type('number').describe('Base shipping tax refunded.'),
  'extension_attributes?': SalesDataTotalExtensionInterfaceSchema,
  'shipping_amount?': type('number').describe('Shipping amount.'),
  'shipping_canceled?': type('number').describe('Shipping canceled amount.'),
  'shipping_discount_amount?': type('number').describe('Shipping discount amount.'),
  'shipping_discount_tax_compensation_amount?': type('number').describe(
    'Shipping discount tax compensation amount.',
  ),
  'shipping_incl_tax?': type('number').describe('Shipping including tax amount.'),
  'shipping_invoiced?': type('number').describe('Shipping invoiced amount.'),
  'shipping_refunded?': type('number').describe('Shipping refunded amount.'),
  'shipping_tax_amount?': type('number').describe('Shipping tax amount.'),
  'shipping_tax_refunded?': type('number').describe('Shipping tax refunded amount.'),
}).describe('Interface TotalInterface')

export type SalesDataTotalInterface = typeof SalesDataTotalInterfaceSchema.infer

export const SalesDataShippingInterfaceSchema = type({
  'address?': SalesDataOrderAddressInterfaceSchema,
  'extension_attributes?': SalesDataShippingExtensionInterfaceSchema,
  'method?': type('string').describe('Shipping method'),
  'total?': SalesDataTotalInterfaceSchema,
}).describe('Interface ShippingInterface')

export type SalesDataShippingInterface = typeof SalesDataShippingInterfaceSchema.infer

export const SalesDataShippingAssignmentInterfaceSchema = type({
  'extension_attributes?': SalesDataShippingAssignmentExtensionInterfaceSchema,
  items: type(SalesDataOrderItemInterfaceSchema)
    .array()
    .describe('Order items of shipping assignment'),
  shipping: SalesDataShippingInterfaceSchema,
  'stock_id?': type('number.integer').describe('Stock id'),
}).describe('Interface ShippingAssignmentInterface')

export type SalesDataShippingAssignmentInterface =
  typeof SalesDataShippingAssignmentInterfaceSchema.infer

export const SalesDataOrderExtensionInterfaceSchema = type({
  'amazon_order_reference_id?': 'string',
  'applied_taxes?': type(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema).array(),
  'base_customer_balance_amount?': 'number',
  'base_customer_balance_invoiced?': 'number',
  'base_customer_balance_refunded?': 'number',
  'base_customer_balance_total_refunded?': 'number',
  'base_gift_cards_amount?': 'number',
  'base_gift_cards_invoiced?': 'number',
  'base_gift_cards_refunded?': 'number',
  'base_reward_currency_amount?': 'number',
  'company_order_attributes?': CompanyDataCompanyOrderInterfaceSchema,
  'converting_from_quote?': 'boolean',
  'customer_balance_amount?': 'number',
  'customer_balance_invoiced?': 'number',
  'customer_balance_refunded?': 'number',
  'customer_balance_total_refunded?': 'number',
  'gift_cards?': type(GiftCardAccountDataGiftCardInterfaceSchema).array(),
  'gift_cards_amount?': 'number',
  'gift_cards_invoiced?': 'number',
  'gift_cards_refunded?': 'number',
  'gift_message?': GiftMessageDataMessageInterfaceSchema,
  'gw_add_card?': 'string',
  'gw_allow_gift_receipt?': 'string',
  'gw_base_price?': 'string',
  'gw_base_price_incl_tax?': 'string',
  'gw_base_price_invoiced?': 'string',
  'gw_base_price_refunded?': 'string',
  'gw_base_tax_amount?': 'string',
  'gw_base_tax_amount_invoiced?': 'string',
  'gw_base_tax_amount_refunded?': 'string',
  'gw_card_base_price?': 'string',
  'gw_card_base_price_incl_tax?': 'string',
  'gw_card_base_price_invoiced?': 'string',
  'gw_card_base_price_refunded?': 'string',
  'gw_card_base_tax_amount?': 'string',
  'gw_card_base_tax_invoiced?': 'string',
  'gw_card_base_tax_refunded?': 'string',
  'gw_card_price?': 'string',
  'gw_card_price_incl_tax?': 'string',
  'gw_card_price_invoiced?': 'string',
  'gw_card_price_refunded?': 'string',
  'gw_card_tax_amount?': 'string',
  'gw_card_tax_invoiced?': 'string',
  'gw_card_tax_refunded?': 'string',
  'gw_id?': 'string',
  'gw_items_base_price?': 'string',
  'gw_items_base_price_incl_tax?': 'string',
  'gw_items_base_price_invoiced?': 'string',
  'gw_items_base_price_refunded?': 'string',
  'gw_items_base_tax_amount?': 'string',
  'gw_items_base_tax_invoiced?': 'string',
  'gw_items_base_tax_refunded?': 'string',
  'gw_items_price?': 'string',
  'gw_items_price_incl_tax?': 'string',
  'gw_items_price_invoiced?': 'string',
  'gw_items_price_refunded?': 'string',
  'gw_items_tax_amount?': 'string',
  'gw_items_tax_invoiced?': 'string',
  'gw_items_tax_refunded?': 'string',
  'gw_price?': 'string',
  'gw_price_incl_tax?': 'string',
  'gw_price_invoiced?': 'string',
  'gw_price_refunded?': 'string',
  'gw_tax_amount?': 'string',
  'gw_tax_amount_invoiced?': 'string',
  'gw_tax_amount_refunded?': 'string',
  'item_applied_taxes?': type(TaxDataOrderTaxDetailsItemInterfaceSchema).array(),
  'payment_additional_info?': type(PaymentDataPaymentAdditionalInfoInterfaceSchema).array(),
  'reward_currency_amount?': 'number',
  'reward_points_balance?': 'number.integer',
  'shipping_assignments?': type(SalesDataShippingAssignmentInterfaceSchema).array(),
}).describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderInterface')

export type SalesDataOrderExtensionInterface = typeof SalesDataOrderExtensionInterfaceSchema.infer

export const VaultDataPaymentTokenInterfaceSchema = type({
  'created_at?': type('string').describe('Token creation timestamp'),
  'customer_id?': type('number.integer').describe('Customer ID.'),
  'entity_id?': type('number.integer').describe('Entity ID.'),
  'expires_at?': type('string').describe('Token expiration timestamp'),
  gateway_token: type('string').describe('Gateway token ID'),
  is_active: type('boolean').describe('Is active.'),
  is_visible: type('boolean').describe('Is visible.'),
  payment_method_code: type('string').describe('Payment method code'),
  public_hash: type('string').describe('Public hash'),
  token_details: type('string').describe('Token details'),
  type: type('string').describe('Type'),
}).describe('Gateway vault payment token interface.')

export type VaultDataPaymentTokenInterface = typeof VaultDataPaymentTokenInterfaceSchema.infer

export const SalesDataOrderPaymentExtensionInterfaceSchema = type({
  'vault_payment_token?': VaultDataPaymentTokenInterfaceSchema,
}).describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderPaymentInterface')

export type SalesDataOrderPaymentExtensionInterface =
  typeof SalesDataOrderPaymentExtensionInterfaceSchema.infer

export const SalesDataOrderPaymentInterfaceSchema = type({
  account_status: type('string').describe('Account status.'),
  'additional_data?': type('string').describe('Additional data.'),
  additional_information: type('string[]').describe('Array of additional information.'),
  'address_status?': type('string').describe('Address status.'),
  'amount_authorized?': type('number').describe('Amount authorized.'),
  'amount_canceled?': type('number').describe('Amount canceled.'),
  'amount_ordered?': type('number').describe('Amount ordered.'),
  'amount_paid?': type('number').describe('Amount paid.'),
  'amount_refunded?': type('number').describe('Amount refunded.'),
  'anet_trans_method?': type('string').describe('Anet transaction method.'),
  'base_amount_authorized?': type('number').describe('Base amount authorized.'),
  'base_amount_canceled?': type('number').describe('Base amount canceled.'),
  'base_amount_ordered?': type('number').describe('Base amount ordered.'),
  'base_amount_paid?': type('number').describe('Base amount paid.'),
  'base_amount_paid_online?': type('number').describe('Base amount paid online.'),
  'base_amount_refunded?': type('number').describe('Base amount refunded.'),
  'base_amount_refunded_online?': type('number').describe('Base amount refunded online.'),
  'base_shipping_amount?': type('number').describe('Base shipping amount.'),
  'base_shipping_captured?': type('number').describe('Base shipping captured amount.'),
  'base_shipping_refunded?': type('number').describe('Base shipping refunded amount.'),
  'cc_approval?': type('string').describe('Credit card approval.'),
  'cc_avs_status?': type('string').describe('Credit card avs status.'),
  'cc_cid_status?': type('string').describe('Credit card CID status.'),
  'cc_debug_request_body?': type('string').describe('Credit card debug request body.'),
  'cc_debug_response_body?': type('string').describe('Credit card debug response body.'),
  'cc_debug_response_serialized?': type('string').describe(
    'Credit card debug response serialized.',
  ),
  'cc_exp_month?': type('string').describe('Credit card expiration month.'),
  'cc_exp_year?': type('string').describe('Credit card expiration year.'),
  cc_last4: type('string').describe('Last four digits of the credit card.'),
  'cc_number_enc?': type('string').describe('Encrypted credit card number.'),
  'cc_owner?': type('string').describe('Credit card number.'),
  'cc_secure_verify?': type('string').describe('Credit card secure verify.'),
  'cc_ss_issue?': type('string').describe('Credit card SS issue.'),
  'cc_ss_start_month?': type('string').describe('Credit card SS start month.'),
  'cc_ss_start_year?': type('string').describe('Credit card SS start year.'),
  'cc_status?': type('string').describe('Credit card status.'),
  'cc_status_description?': type('string').describe('Credit card status description.'),
  'cc_trans_id?': type('string').describe('Credit card transaction ID.'),
  'cc_type?': type('string').describe('Credit card type.'),
  'echeck_account_name?': type('string').describe('eCheck account name.'),
  'echeck_account_type?': type('string').describe('eCheck account type.'),
  'echeck_bank_name?': type('string').describe('eCheck bank name.'),
  'echeck_routing_number?': type('string').describe('eCheck routing number.'),
  'echeck_type?': type('string').describe('eCheck type.'),
  'entity_id?': type('number.integer').describe('Entity ID.'),
  'extension_attributes?': SalesDataOrderPaymentExtensionInterfaceSchema,
  'last_trans_id?': type('string').describe('Last transaction ID.'),
  method: type('string').describe('Method.'),
  'parent_id?': type('number.integer').describe('Parent ID.'),
  'po_number?': type('string').describe('PO number.'),
  'protection_eligibility?': type('string').describe('Protection eligibility.'),
  'quote_payment_id?': type('number.integer').describe('Quote payment ID.'),
  'shipping_amount?': type('number').describe('Shipping amount.'),
  'shipping_captured?': type('number').describe('Shipping captured.'),
  'shipping_refunded?': type('number').describe('Shipping refunded.'),
}).describe(
  'Order payment interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
)

export type SalesDataOrderPaymentInterface = typeof SalesDataOrderPaymentInterfaceSchema.infer

export const SalesDataOrderStatusHistoryExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderStatusHistoryInterface',
)

export type SalesDataOrderStatusHistoryExtensionInterface =
  typeof SalesDataOrderStatusHistoryExtensionInterfaceSchema.infer

export const SalesDataOrderStatusHistoryInterfaceSchema = type({
  comment: type('string').describe('Comment.'),
  'created_at?': type('string').describe('Created-at timestamp.'),
  'entity_id?': type('number.integer').describe('Order status history ID.'),
  'entity_name?': type('string').describe('Entity name.'),
  'extension_attributes?': SalesDataOrderStatusHistoryExtensionInterfaceSchema,
  is_customer_notified: type('number.integer').describe('Is-customer-notified flag value.'),
  is_visible_on_front: type('number.integer').describe('Is-visible-on-storefront flag value.'),
  parent_id: type('number.integer').describe('Parent ID.'),
  'status?': type('string').describe('Status.'),
}).describe(
  'Order status history interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
)

export type SalesDataOrderStatusHistoryInterface =
  typeof SalesDataOrderStatusHistoryInterfaceSchema.infer

export const SalesDataOrderInterfaceSchema = type({
  'adjustment_negative?': type('number').describe('Negative adjustment value.'),
  'adjustment_positive?': type('number').describe('Positive adjustment value.'),
  'applied_rule_ids?': type('string').describe('Applied rule IDs.'),
  'base_adjustment_negative?': type('number').describe('Base negative adjustment value.'),
  'base_adjustment_positive?': type('number').describe('Base positive adjustment value.'),
  'base_currency_code?': type('string').describe('Base currency code.'),
  'base_discount_amount?': type('number').describe('Base discount amount.'),
  'base_discount_canceled?': type('number').describe('Base discount canceled.'),
  'base_discount_invoiced?': type('number').describe('Base discount invoiced.'),
  'base_discount_refunded?': type('number').describe('Base discount refunded.'),
  'base_discount_tax_compensation_amount?': type('number').describe(
    'Base discount tax compensation amount.',
  ),
  'base_discount_tax_compensation_invoiced?': type('number').describe(
    'Base discount tax compensation invoiced.',
  ),
  'base_discount_tax_compensation_refunded?': type('number').describe(
    'Base discount tax compensation refunded.',
  ),
  base_grand_total: type('number').describe('Base grand total.'),
  'base_shipping_amount?': type('number').describe('Base shipping amount.'),
  'base_shipping_canceled?': type('number').describe('Base shipping canceled.'),
  'base_shipping_discount_amount?': type('number').describe('Base shipping discount amount.'),
  'base_shipping_discount_tax_compensation_amnt?': type('number').describe(
    'Base shipping discount tax compensation amount.',
  ),
  'base_shipping_incl_tax?': type('number').describe('Base shipping including tax.'),
  'base_shipping_invoiced?': type('number').describe('Base shipping invoiced.'),
  'base_shipping_refunded?': type('number').describe('Base shipping refunded.'),
  'base_shipping_tax_amount?': type('number').describe('Base shipping tax amount.'),
  'base_shipping_tax_refunded?': type('number').describe('Base shipping tax refunded.'),
  'base_subtotal?': type('number').describe('Base subtotal.'),
  'base_subtotal_canceled?': type('number').describe('Base subtotal canceled.'),
  'base_subtotal_incl_tax?': type('number').describe('Base subtotal including tax.'),
  'base_subtotal_invoiced?': type('number').describe('Base subtotal invoiced.'),
  'base_subtotal_refunded?': type('number').describe('Base subtotal refunded.'),
  'base_tax_amount?': type('number').describe('Base tax amount.'),
  'base_tax_canceled?': type('number').describe('Base tax canceled.'),
  'base_tax_invoiced?': type('number').describe('Base tax invoiced.'),
  'base_tax_refunded?': type('number').describe('Base tax refunded.'),
  'base_to_global_rate?': type('number').describe('Base-to-global rate.'),
  'base_to_order_rate?': type('number').describe('Base-to-order rate.'),
  'base_total_canceled?': type('number').describe('Base total canceled.'),
  'base_total_due?': type('number').describe('Base total due.'),
  'base_total_invoiced?': type('number').describe('Base total invoiced.'),
  'base_total_invoiced_cost?': type('number').describe('Base total invoiced cost.'),
  'base_total_offline_refunded?': type('number').describe('Base total offline refunded.'),
  'base_total_online_refunded?': type('number').describe('Base total online refunded.'),
  'base_total_paid?': type('number').describe('Base total paid.'),
  'base_total_qty_ordered?': type('number').describe('Base total quantity ordered.'),
  'base_total_refunded?': type('number').describe('Base total refunded.'),
  'billing_address?': SalesDataOrderAddressInterfaceSchema,
  'billing_address_id?': type('number.integer').describe('Billing address ID.'),
  'can_ship_partially?': type('number.integer').describe('Can-ship-partially flag value.'),
  'can_ship_partially_item?': type('number.integer').describe(
    'Can-ship-partially-item flag value.',
  ),
  'coupon_code?': type('string').describe('Coupon code.'),
  'created_at?': type('string').describe('Created-at timestamp.'),
  'customer_dob?': type('string').describe('Customer date-of-birth (DOB).'),
  customer_email: type('string').describe('Customer email address.'),
  'customer_firstname?': type('string').describe('Customer first name.'),
  'customer_gender?': type('number.integer').describe('Customer gender.'),
  'customer_group_id?': type('number.integer').describe('Customer group ID.'),
  'customer_id?': type('number.integer').describe('Customer ID.'),
  'customer_is_guest?': type('number.integer').describe('Customer-is-guest flag value.'),
  'customer_lastname?': type('string').describe('Customer last name.'),
  'customer_middlename?': type('string').describe('Customer middle name.'),
  'customer_note?': type('string').describe('Customer note.'),
  'customer_note_notify?': type('number.integer').describe('Customer-note-notify flag value.'),
  'customer_prefix?': type('string').describe('Customer prefix.'),
  'customer_suffix?': type('string').describe('Customer suffix.'),
  'customer_taxvat?': type('string').describe('Customer value-added tax (VAT).'),
  'discount_amount?': type('number').describe('Discount amount.'),
  'discount_canceled?': type('number').describe('Discount canceled.'),
  'discount_description?': type('string').describe('Discount description.'),
  'discount_invoiced?': type('number').describe('Discount invoiced.'),
  'discount_refunded?': type('number').describe('Discount refunded amount.'),
  'discount_tax_compensation_amount?': type('number').describe('Discount tax compensation amount.'),
  'discount_tax_compensation_invoiced?': type('number').describe(
    'Discount tax compensation invoiced amount.',
  ),
  'discount_tax_compensation_refunded?': type('number').describe(
    'Discount tax compensation refunded amount.',
  ),
  'edit_increment?': type('number.integer').describe('Edit increment value.'),
  'email_sent?': type('number.integer').describe('Email-sent flag value.'),
  'entity_id?': type('number.integer').describe('Order ID.'),
  'ext_customer_id?': type('string').describe('External customer ID.'),
  'ext_order_id?': type('string').describe('External order ID.'),
  'extension_attributes?': SalesDataOrderExtensionInterfaceSchema,
  'forced_shipment_with_invoice?': type('number.integer').describe(
    'Forced-shipment-with-invoice flag value.',
  ),
  'global_currency_code?': type('string').describe('Global currency code.'),
  grand_total: type('number').describe('Grand total.'),
  'hold_before_state?': type('string').describe('Hold before state.'),
  'hold_before_status?': type('string').describe('Hold before status.'),
  'increment_id?': type('string').describe('Increment ID.'),
  'is_virtual?': type('number.integer').describe('Is-virtual flag value.'),
  items: type(SalesDataOrderItemInterfaceSchema).array().describe('Array of items.'),
  'order_currency_code?': type('string').describe('Order currency code.'),
  'original_increment_id?': type('string').describe('Original increment ID.'),
  'payment?': SalesDataOrderPaymentInterfaceSchema,
  'payment_auth_expiration?': type('number.integer').describe(
    'Payment authorization expiration date.',
  ),
  'payment_authorization_amount?': type('number').describe('Payment authorization amount.'),
  'protect_code?': type('string').describe('Protect code.'),
  'quote_address_id?': type('number.integer').describe('Quote address ID.'),
  'quote_id?': type('number.integer').describe('Quote ID.'),
  'relation_child_id?': type('string').describe('Relation child ID.'),
  'relation_child_real_id?': type('string').describe('Relation child real ID.'),
  'relation_parent_id?': type('string').describe('Relation parent ID.'),
  'relation_parent_real_id?': type('string').describe('Relation parent real ID.'),
  'remote_ip?': type('string').describe('Remote IP address.'),
  'shipping_amount?': type('number').describe('Shipping amount.'),
  'shipping_canceled?': type('number').describe('Shipping canceled amount.'),
  'shipping_description?': type('string').describe('Shipping description.'),
  'shipping_discount_amount?': type('number').describe('Shipping discount amount.'),
  'shipping_discount_tax_compensation_amount?': type('number').describe(
    'Shipping discount tax compensation amount.',
  ),
  'shipping_incl_tax?': type('number').describe('Shipping including tax amount.'),
  'shipping_invoiced?': type('number').describe('Shipping invoiced amount.'),
  'shipping_refunded?': type('number').describe('Shipping refunded amount.'),
  'shipping_tax_amount?': type('number').describe('Shipping tax amount.'),
  'shipping_tax_refunded?': type('number').describe('Shipping tax refunded amount.'),
  'state?': type('string').describe('State.'),
  'status?': type('string').describe('Status.'),
  'status_histories?': type(SalesDataOrderStatusHistoryInterfaceSchema)
    .array()
    .describe('Array of status histories.'),
  'store_currency_code?': type('string').describe('Store currency code.'),
  'store_id?': type('number.integer').describe('Store ID.'),
  'store_name?': type('string').describe('Store name.'),
  'store_to_base_rate?': type('number').describe('Store-to-base rate.'),
  'store_to_order_rate?': type('number').describe('Store-to-order rate.'),
  'subtotal?': type('number').describe('Subtotal.'),
  'subtotal_canceled?': type('number').describe('Subtotal canceled amount.'),
  'subtotal_incl_tax?': type('number').describe('Subtotal including tax amount.'),
  'subtotal_invoiced?': type('number').describe('Subtotal invoiced amount.'),
  'subtotal_refunded?': type('number').describe('Subtotal refunded amount.'),
  'tax_amount?': type('number').describe('Tax amount.'),
  'tax_canceled?': type('number').describe('Tax canceled amount.'),
  'tax_invoiced?': type('number').describe('Tax invoiced amount.'),
  'tax_refunded?': type('number').describe('Tax refunded amount.'),
  'total_canceled?': type('number').describe('Total canceled.'),
  'total_due?': type('number').describe('Total due.'),
  'total_invoiced?': type('number').describe('Total invoiced amount.'),
  'total_item_count?': type('number.integer').describe('Total item count.'),
  'total_offline_refunded?': type('number').describe('Total offline refunded amount.'),
  'total_online_refunded?': type('number').describe('Total online refunded amount.'),
  'total_paid?': type('number').describe('Total paid.'),
  'total_qty_ordered?': type('number').describe('Total quantity ordered.'),
  'total_refunded?': type('number').describe('Total amount refunded.'),
  'updated_at?': type('string').describe('Updated-at timestamp.'),
  'weight?': type('number').describe('Weight.'),
  'x_forwarded_for?': type('string').describe('X-Forwarded-For field value.'),
}).describe(
  'Order interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
)

export type SalesDataOrderInterface = typeof SalesDataOrderInterfaceSchema.infer

export const SalesDataInvoiceExtensionInterfaceSchema = type({
  'base_customer_balance_amount?': 'number',
  'base_gift_cards_amount?': 'number',
  'customer_balance_amount?': 'number',
  'gift_cards_amount?': 'number',
  'gw_base_price?': 'string',
  'gw_base_tax_amount?': 'string',
  'gw_card_base_price?': 'string',
  'gw_card_base_tax_amount?': 'string',
  'gw_card_price?': 'string',
  'gw_card_tax_amount?': 'string',
  'gw_items_base_price?': 'string',
  'gw_items_base_tax_amount?': 'string',
  'gw_items_price?': 'string',
  'gw_items_tax_amount?': 'string',
  'gw_price?': 'string',
  'gw_tax_amount?': 'string',
  'vertex_tax_calculation_billing_address?': SalesDataOrderAddressInterfaceSchema,
  'vertex_tax_calculation_order?': SalesDataOrderInterfaceSchema,
  'vertex_tax_calculation_shipping_address?': SalesDataOrderAddressInterfaceSchema,
}).describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceInterface')

export type SalesDataInvoiceExtensionInterface =
  typeof SalesDataInvoiceExtensionInterfaceSchema.infer

export const SalesDataInvoiceItemExtensionInterfaceSchema = type({
  'invoice_text_codes?': 'string[]',
  'tax_codes?': 'string[]',
  'vertex_tax_codes?': 'string[]',
}).describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemInterface')

export type SalesDataInvoiceItemExtensionInterface =
  typeof SalesDataInvoiceItemExtensionInterfaceSchema.infer

export const SalesDataInvoiceItemInterfaceSchema = type({
  'additional_data?': type('string').describe('Additional data.'),
  'base_cost?': type('number').describe('Base cost.'),
  'base_discount_amount?': type('number').describe('Base discount amount.'),
  'base_discount_tax_compensation_amount?': type('number').describe(
    'Base discount tax compensation amount.',
  ),
  'base_price?': type('number').describe('Base price.'),
  'base_price_incl_tax?': type('number').describe('Base price including tax.'),
  'base_row_total?': type('number').describe('Base row total.'),
  'base_row_total_incl_tax?': type('number').describe('Base row total including tax.'),
  'base_tax_amount?': type('number').describe('Base tax amount.'),
  'description?': type('string').describe('Description.'),
  'discount_amount?': type('number').describe('Discount amount.'),
  'discount_tax_compensation_amount?': type('number').describe('Discount tax compensation amount.'),
  'entity_id?': type('number.integer').describe('Invoice item ID.'),
  'extension_attributes?': SalesDataInvoiceItemExtensionInterfaceSchema,
  'name?': type('string').describe('Name.'),
  order_item_id: type('number.integer').describe('Order item ID.'),
  'parent_id?': type('number.integer').describe('Parent ID.'),
  'price?': type('number').describe('Price.'),
  'price_incl_tax?': type('number').describe('Price including tax.'),
  'product_id?': type('number.integer').describe('Product ID.'),
  qty: type('number').describe('Quantity.'),
  'row_total?': type('number').describe('Row total.'),
  'row_total_incl_tax?': type('number').describe('Row total including tax.'),
  sku: type('string').describe('SKU.'),
  'tax_amount?': type('number').describe('Tax amount.'),
}).describe(
  'Invoice item interface. An invoice is a record of the receipt of payment for an order. An invoice item is a purchased item in an invoice.',
)

export type SalesDataInvoiceItemInterface = typeof SalesDataInvoiceItemInterfaceSchema.infer

export const SalesDataInvoiceInterfaceSchema = type({
  'base_currency_code?': type('string').describe('Base currency code.'),
  'base_discount_amount?': type('number').describe('Base discount amount.'),
  'base_discount_tax_compensation_amount?': type('number').describe(
    'Base discount tax compensation amount.',
  ),
  'base_grand_total?': type('number').describe('Base grand total.'),
  'base_shipping_amount?': type('number').describe('Base shipping amount.'),
  'base_shipping_discount_tax_compensation_amnt?': type('number').describe(
    'Base shipping discount tax compensation amount.',
  ),
  'base_shipping_incl_tax?': type('number').describe('Base shipping including tax.'),
  'base_shipping_tax_amount?': type('number').describe('Base shipping tax amount.'),
  'base_subtotal?': type('number').describe('Base subtotal.'),
  'base_subtotal_incl_tax?': type('number').describe('Base subtotal including tax.'),
  'base_tax_amount?': type('number').describe('Base tax amount.'),
  'base_to_global_rate?': type('number').describe('Base-to-global rate.'),
  'base_to_order_rate?': type('number').describe('Base-to-order rate.'),
  'base_total_refunded?': type('number').describe('Base total refunded.'),
  'billing_address_id?': type('number.integer').describe('Billing address ID.'),
  'can_void_flag?': type('number.integer').describe('Can void flag value.'),
  'comments?': type(SalesDataInvoiceCommentInterfaceSchema)
    .array()
    .describe('Array of any invoice comments. Otherwise, null.'),
  'created_at?': type('string').describe('Created-at timestamp.'),
  'discount_amount?': type('number').describe('Discount amount.'),
  'discount_description?': type('string').describe('Discount description.'),
  'discount_tax_compensation_amount?': type('number').describe('Discount tax compensation amount.'),
  'email_sent?': type('number.integer').describe('Email-sent flag value.'),
  'entity_id?': type('number.integer').describe('Invoice ID.'),
  'extension_attributes?': SalesDataInvoiceExtensionInterfaceSchema,
  'global_currency_code?': type('string').describe('Global currency code.'),
  'grand_total?': type('number').describe('Grand total.'),
  'increment_id?': type('string').describe('Increment ID.'),
  'is_used_for_refund?': type('number.integer').describe('Is-used-for-refund flag value.'),
  items: type(SalesDataInvoiceItemInterfaceSchema).array().describe('Array of invoice items.'),
  'order_currency_code?': type('string').describe('Order currency code.'),
  order_id: type('number.integer').describe('Order ID.'),
  'shipping_address_id?': type('number.integer').describe('Shipping address ID.'),
  'shipping_amount?': type('number').describe('Shipping amount.'),
  'shipping_discount_tax_compensation_amount?': type('number').describe(
    'Shipping discount tax compensation amount.',
  ),
  'shipping_incl_tax?': type('number').describe('Shipping including tax.'),
  'shipping_tax_amount?': type('number').describe('Shipping tax amount.'),
  'state?': type('number.integer').describe('State.'),
  'store_currency_code?': type('string').describe('Store currency code.'),
  'store_id?': type('number.integer').describe('Store ID.'),
  'store_to_base_rate?': type('number').describe('Store-to-base rate.'),
  'store_to_order_rate?': type('number').describe('Store-to-order rate.'),
  'subtotal?': type('number').describe('Subtotal.'),
  'subtotal_incl_tax?': type('number').describe('Subtotal including tax.'),
  'tax_amount?': type('number').describe('Tax amount.'),
  total_qty: type('number').describe('Total quantity.'),
  'transaction_id?': type('string').describe('Transaction ID.'),
  'updated_at?': type('string').describe('Updated-at timestamp.'),
}).describe('Invoice interface. An invoice is a record of the receipt of payment for an order.')

export type SalesDataInvoiceInterface = typeof SalesDataInvoiceInterfaceSchema.infer

export const SalesDataInvoiceItemCreationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemCreationInterface',
)

export type SalesDataInvoiceItemCreationExtensionInterface =
  typeof SalesDataInvoiceItemCreationExtensionInterfaceSchema.infer

export const SalesDataInvoiceItemCreationInterfaceSchema = type({
  'extension_attributes?': SalesDataInvoiceItemCreationExtensionInterfaceSchema,
  order_item_id: type('number.integer').describe('Order item ID.'),
  qty: type('number').describe('Quantity.'),
}).describe('Input argument for invoice creation Interface InvoiceItemCreationInterface')

export type SalesDataInvoiceItemCreationInterface =
  typeof SalesDataInvoiceItemCreationInterfaceSchema.infer

export const SalesDataInvoiceSearchResultInterfaceSchema = type({
  items: type(SalesDataInvoiceInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe(
  'Invoice search result interface. An invoice is a record of the receipt of payment for an order.',
)

export type SalesDataInvoiceSearchResultInterface =
  typeof SalesDataInvoiceSearchResultInterfaceSchema.infer

export const SalesDataOrderItemSearchResultInterfaceSchema = type({
  items: type(SalesDataOrderItemInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe(
  'Order item search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
)

export type SalesDataOrderItemSearchResultInterface =
  typeof SalesDataOrderItemSearchResultInterfaceSchema.infer

export const SalesDataOrderSearchResultInterfaceSchema = type({
  items: type(SalesDataOrderInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe(
  'Order search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
)

export type SalesDataOrderSearchResultInterface =
  typeof SalesDataOrderSearchResultInterfaceSchema.infer

export const SalesDataOrderStatusHistorySearchResultInterfaceSchema = type({
  items: type(SalesDataOrderStatusHistoryInterfaceSchema)
    .array()
    .describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe(
  'Order status history search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
)

export type SalesDataOrderStatusHistorySearchResultInterface =
  typeof SalesDataOrderStatusHistorySearchResultInterfaceSchema.infer

export const SalesDataShipmentCommentCreationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentCreationInterface',
)

export type SalesDataShipmentCommentCreationExtensionInterface =
  typeof SalesDataShipmentCommentCreationExtensionInterfaceSchema.infer

export const SalesDataShipmentCommentCreationInterfaceSchema = type({
  comment: type('string').describe('Comment.'),
  'extension_attributes?': SalesDataShipmentCommentCreationExtensionInterfaceSchema,
  is_visible_on_front: type('number.integer').describe('Is-visible-on-storefront flag value.'),
}).describe('Interface ShipmentCommentCreationInterface')

export type SalesDataShipmentCommentCreationInterface =
  typeof SalesDataShipmentCommentCreationInterfaceSchema.infer

export const SalesDataShipmentCommentExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentInterface',
)

export type SalesDataShipmentCommentExtensionInterface =
  typeof SalesDataShipmentCommentExtensionInterfaceSchema.infer

export const SalesDataShipmentCommentInterfaceSchema = type({
  comment: type('string').describe('Comment.'),
  'created_at?': type('string').describe('Created-at timestamp.'),
  'entity_id?': type('number.integer').describe('Invoice ID.'),
  'extension_attributes?': SalesDataShipmentCommentExtensionInterfaceSchema,
  is_customer_notified: type('number.integer').describe('Is-customer-notified flag value.'),
  is_visible_on_front: type('number.integer').describe('Is-visible-on-storefront flag value.'),
  parent_id: type('number.integer').describe('Parent ID.'),
}).describe(
  'Shipment comment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
)

export type SalesDataShipmentCommentInterface = typeof SalesDataShipmentCommentInterfaceSchema.infer

export const SalesDataShipmentCommentSearchResultInterfaceSchema = type({
  items: type(SalesDataShipmentCommentInterfaceSchema)
    .array()
    .describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe(
  'Shipment comment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
)

export type SalesDataShipmentCommentSearchResultInterface =
  typeof SalesDataShipmentCommentSearchResultInterfaceSchema.infer

export const SalesDataShipmentCreationArgumentsExtensionInterfaceSchema = type({
  'ext_location_id?': 'string',
  'ext_return_shipment_id?': 'string',
  'ext_shipment_id?': 'string',
  'ext_tracking_reference?': 'string',
  'ext_tracking_url?': 'string',
  'shipping_label?': 'string',
}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCreationArgumentsInterface',
)

export type SalesDataShipmentCreationArgumentsExtensionInterface =
  typeof SalesDataShipmentCreationArgumentsExtensionInterfaceSchema.infer

export const SalesDataShipmentCreationArgumentsInterfaceSchema = type({
  'extension_attributes?': SalesDataShipmentCreationArgumentsExtensionInterfaceSchema,
}).describe('Interface for creation arguments for Shipment.')

export type SalesDataShipmentCreationArgumentsInterface =
  typeof SalesDataShipmentCreationArgumentsInterfaceSchema.infer

export const SalesDataShipmentExtensionInterfaceSchema = type({
  'ext_location_id?': 'string',
  'ext_return_shipment_id?': 'string',
  'ext_shipment_id?': 'string',
  'ext_tracking_reference?': 'string',
  'ext_tracking_url?': 'string',
}).describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentInterface')

export type SalesDataShipmentExtensionInterface =
  typeof SalesDataShipmentExtensionInterfaceSchema.infer

export const SalesDataShipmentItemExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemInterface',
)

export type SalesDataShipmentItemExtensionInterface =
  typeof SalesDataShipmentItemExtensionInterfaceSchema.infer

export const SalesDataShipmentItemInterfaceSchema = type({
  'additional_data?': type('string').describe('Additional data.'),
  'description?': type('string').describe('Description.'),
  'entity_id?': type('number.integer').describe('Shipment item ID.'),
  'extension_attributes?': SalesDataShipmentItemExtensionInterfaceSchema,
  'name?': type('string').describe('Name.'),
  order_item_id: type('number.integer').describe('Order item ID.'),
  'parent_id?': type('number.integer').describe('Parent ID.'),
  'price?': type('number').describe('Price.'),
  'product_id?': type('number.integer').describe('Product ID.'),
  qty: type('number').describe('Quantity.'),
  'row_total?': type('number').describe('Row total.'),
  'sku?': type('string').describe('SKU.'),
  'weight?': type('number').describe('Weight.'),
}).describe(
  'Shipment item interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A product is an item in a shipment.',
)

export type SalesDataShipmentItemInterface = typeof SalesDataShipmentItemInterfaceSchema.infer

export const SalesDataShipmentPackageExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageInterface',
)

export type SalesDataShipmentPackageExtensionInterface =
  typeof SalesDataShipmentPackageExtensionInterfaceSchema.infer

export const SalesDataShipmentPackageInterfaceSchema = type({
  'extension_attributes?': SalesDataShipmentPackageExtensionInterfaceSchema,
}).describe(
  'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
)

export type SalesDataShipmentPackageInterface = typeof SalesDataShipmentPackageInterfaceSchema.infer

export const SalesDataShipmentTrackExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackInterface',
)

export type SalesDataShipmentTrackExtensionInterface =
  typeof SalesDataShipmentTrackExtensionInterfaceSchema.infer

export const SalesDataShipmentTrackInterfaceSchema = type({
  carrier_code: type('string').describe('Carrier code.'),
  'created_at?': type('string').describe('Created-at timestamp.'),
  description: type('string').describe('Description.'),
  'entity_id?': type('number.integer').describe('Shipment package ID.'),
  'extension_attributes?': SalesDataShipmentTrackExtensionInterfaceSchema,
  order_id: type('number.integer').describe('The order_id for the shipment package.'),
  parent_id: type('number.integer').describe('Parent ID.'),
  qty: type('number').describe('Quantity.'),
  title: type('string').describe('Title.'),
  track_number: type('string').describe('Track number.'),
  'updated_at?': type('string').describe('Updated-at timestamp.'),
  weight: type('number').describe('Weight.'),
}).describe(
  'Shipment track interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. Merchants and customers can track shipments.',
)

export type SalesDataShipmentTrackInterface = typeof SalesDataShipmentTrackInterfaceSchema.infer

export const SalesDataShipmentInterfaceSchema = type({
  'billing_address_id?': type('number.integer').describe('Billing address ID.'),
  comments: type(SalesDataShipmentCommentInterfaceSchema).array().describe('Array of comments.'),
  'created_at?': type('string').describe('Created-at timestamp.'),
  'customer_id?': type('number.integer').describe('Customer ID.'),
  'email_sent?': type('number.integer').describe('Email-sent flag value.'),
  'entity_id?': type('number.integer').describe('Shipment ID.'),
  'extension_attributes?': SalesDataShipmentExtensionInterfaceSchema,
  'increment_id?': type('string').describe('Increment ID.'),
  items: type(SalesDataShipmentItemInterfaceSchema).array().describe('Array of items.'),
  order_id: type('number.integer').describe('Order ID.'),
  'packages?': type(SalesDataShipmentPackageInterfaceSchema)
    .array()
    .describe('Array of packages, if any. Otherwise, null.'),
  'shipment_status?': type('number.integer').describe('Shipment status.'),
  'shipping_address_id?': type('number.integer').describe('Shipping address ID.'),
  'shipping_label?': type('string').describe('Shipping label.'),
  'store_id?': type('number.integer').describe('Store ID.'),
  'total_qty?': type('number').describe('Total quantity.'),
  'total_weight?': type('number').describe('Total weight.'),
  tracks: type(SalesDataShipmentTrackInterfaceSchema).array().describe('Array of tracks.'),
  'updated_at?': type('string').describe('Updated-at timestamp.'),
}).describe(
  'Shipment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
)

export type SalesDataShipmentInterface = typeof SalesDataShipmentInterfaceSchema.infer

export const SalesDataShipmentItemCreationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemCreationInterface',
)

export type SalesDataShipmentItemCreationExtensionInterface =
  typeof SalesDataShipmentItemCreationExtensionInterfaceSchema.infer

export const SalesDataShipmentItemCreationInterfaceSchema = type({
  'extension_attributes?': SalesDataShipmentItemCreationExtensionInterfaceSchema,
  order_item_id: type('number.integer').describe('Order item ID.'),
  qty: type('number').describe('Quantity.'),
}).describe('Input argument for shipment item creation Interface ShipmentItemCreationInterface')

export type SalesDataShipmentItemCreationInterface =
  typeof SalesDataShipmentItemCreationInterfaceSchema.infer

export const SalesDataShipmentPackageCreationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageCreationInterface',
)

export type SalesDataShipmentPackageCreationExtensionInterface =
  typeof SalesDataShipmentPackageCreationExtensionInterfaceSchema.infer

export const SalesDataShipmentPackageCreationInterfaceSchema = type({
  'extension_attributes?': SalesDataShipmentPackageCreationExtensionInterfaceSchema,
}).describe(
  'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
)

export type SalesDataShipmentPackageCreationInterface =
  typeof SalesDataShipmentPackageCreationInterfaceSchema.infer

export const SalesDataShipmentSearchResultInterfaceSchema = type({
  items: type(SalesDataShipmentInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe(
  'Shipment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
)

export type SalesDataShipmentSearchResultInterface =
  typeof SalesDataShipmentSearchResultInterfaceSchema.infer

export const SalesDataShipmentTrackCreationExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackCreationInterface',
)

export type SalesDataShipmentTrackCreationExtensionInterface =
  typeof SalesDataShipmentTrackCreationExtensionInterfaceSchema.infer

export const SalesDataShipmentTrackCreationInterfaceSchema = type({
  carrier_code: type('string').describe('Carrier code.'),
  'extension_attributes?': SalesDataShipmentTrackCreationExtensionInterfaceSchema,
  title: type('string').describe('Title.'),
  track_number: type('string').describe('Track number.'),
}).describe('Shipment Track Creation interface.')

export type SalesDataShipmentTrackCreationInterface =
  typeof SalesDataShipmentTrackCreationInterfaceSchema.infer

export const SalesDataTransactionExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TransactionInterface',
)

export type SalesDataTransactionExtensionInterface =
  typeof SalesDataTransactionExtensionInterfaceSchema.infer

export const SalesDataTransactionInterfaceSchema = scope({
  SalesDataTransactionExtensionInterfaceSchema: SalesDataTransactionExtensionInterfaceSchema,
  SalesDataTransactionInterfaceSchema: [
    {
      'additional_information?': [
        'string[]',
        '@',
        'Array of additional information. Otherwise, null.',
      ],
      child_transactions: [
        'SalesDataTransactionInterfaceSchema[]',
        '@',
        'Array of child transactions.',
      ],
      created_at: ['string', '@', 'Created-at timestamp.'],
      'extension_attributes?': 'SalesDataTransactionExtensionInterfaceSchema',
      is_closed: ['number.integer', '@', 'Is-closed flag value.'],
      order_id: ['number.integer', '@', 'Order ID.'],
      'parent_id?': ['number.integer', '@', 'The parent ID for the transaction. Otherwise, null.'],
      parent_txn_id: ['string', '@', 'Parent transaction business ID.'],
      payment_id: ['number.integer', '@', 'Payment ID.'],
      transaction_id: ['number.integer', '@', 'Transaction ID.'],
      txn_id: ['string', '@', 'Transaction business ID.'],
      txn_type: ['string', '@', 'Transaction type.'],
    },
    '@',
    'Transaction interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
  ],
}).export().SalesDataTransactionInterfaceSchema

export type SalesDataTransactionInterface = typeof SalesDataTransactionInterfaceSchema.infer

export const SalesDataTransactionSearchResultInterfaceSchema = type({
  items: type(SalesDataTransactionInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe(
  'Transaction search result interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
)

export type SalesDataTransactionSearchResultInterface =
  typeof SalesDataTransactionSearchResultInterfaceSchema.infer

export const SalesRuleDataConditionExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\ConditionInterface',
)

export type SalesRuleDataConditionExtensionInterface =
  typeof SalesRuleDataConditionExtensionInterfaceSchema.infer

export const SalesRuleDataConditionInterfaceSchema = scope({
  SalesRuleDataConditionExtensionInterfaceSchema: SalesRuleDataConditionExtensionInterfaceSchema,
  SalesRuleDataConditionInterfaceSchema: [
    {
      'aggregator_type?': ['string', '@', 'The aggregator type'],
      'attribute_name?': ['string', '@', 'The attribute name of the condition'],
      condition_type: ['string', '@', 'Condition type'],
      'conditions?': ['SalesRuleDataConditionInterfaceSchema[]', '@', 'List of conditions'],
      'extension_attributes?': 'SalesRuleDataConditionExtensionInterfaceSchema',
      operator: ['string', '@', 'The operator of the condition'],
      value: ['string', '@', 'The value of the condition'],
    },
    '@',
    'Interface ConditionInterface',
  ],
}).export().SalesRuleDataConditionInterfaceSchema

export type SalesRuleDataConditionInterface = typeof SalesRuleDataConditionInterfaceSchema.infer

export const SalesRuleDataCouponExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponInterface',
)

export type SalesRuleDataCouponExtensionInterface =
  typeof SalesRuleDataCouponExtensionInterfaceSchema.infer

export const SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponGenerationSpecInterface',
)

export type SalesRuleDataCouponGenerationSpecExtensionInterface =
  typeof SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema.infer

export const SalesRuleDataCouponGenerationSpecInterfaceSchema = type({
  'delimiter?': type('string').describe('The delimiter'),
  'delimiter_at_every?': type('number.integer').describe(
    'The spacing where the delimiter should exist',
  ),
  'extension_attributes?': SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema,
  format: type('string').describe('Format of generated coupon code'),
  length: type('number.integer').describe('Length of coupon code'),
  'prefix?': type('string').describe('The prefix'),
  quantity: type('number.integer').describe('Of coupons to generate'),
  rule_id: type('number.integer').describe('The id of the rule associated with the coupon'),
  'suffix?': type('string').describe('The suffix'),
}).describe('CouponGenerationSpecInterface')

export type SalesRuleDataCouponGenerationSpecInterface =
  typeof SalesRuleDataCouponGenerationSpecInterfaceSchema.infer

export const SalesRuleDataCouponInterfaceSchema = type({
  'code?': type('string').describe('Coupon code'),
  'coupon_id?': type('number.integer').describe('Coupon id'),
  'created_at?': type('string').describe('When the coupon is created'),
  'expiration_date?': type('string').describe('Expiration date'),
  'extension_attributes?': SalesRuleDataCouponExtensionInterfaceSchema,
  is_primary: type('boolean').describe(
    "The coupon is primary coupon for the rule that it's associated with",
  ),
  rule_id: type('number.integer').describe('The id of the rule associated with the coupon'),
  times_used: type('number.integer').describe('The number of times the coupon has been used'),
  'type?': type('number.integer').describe('Of coupon'),
  'usage_limit?': type('number.integer').describe('Usage limit'),
  'usage_per_customer?': type('number.integer').describe('Usage limit per customer'),
}).describe('Interface CouponInterface')

export type SalesRuleDataCouponInterface = typeof SalesRuleDataCouponInterfaceSchema.infer

export const SalesRuleDataCouponMassDeleteResultInterfaceSchema = type({
  failed_items: type('string[]').describe('List of failed items.'),
  missing_items: type('string[]').describe('List of missing items.'),
}).describe('Coupon mass delete results interface.')

export type SalesRuleDataCouponMassDeleteResultInterface =
  typeof SalesRuleDataCouponMassDeleteResultInterfaceSchema.infer

export const SalesRuleDataCouponSearchResultInterfaceSchema = type({
  items: type(SalesRuleDataCouponInterfaceSchema).array().describe('Rules.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('')

export type SalesRuleDataCouponSearchResultInterface =
  typeof SalesRuleDataCouponSearchResultInterfaceSchema.infer

export const SalesRuleDataRuleExtensionInterfaceSchema = type({
  'reward_points_delta?': 'number.integer',
}).describe('ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleInterface')

export type SalesRuleDataRuleExtensionInterface =
  typeof SalesRuleDataRuleExtensionInterfaceSchema.infer

export const SalesRuleDataRuleLabelExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleLabelInterface',
)

export type SalesRuleDataRuleLabelExtensionInterface =
  typeof SalesRuleDataRuleLabelExtensionInterfaceSchema.infer

export const SalesRuleDataRuleLabelInterfaceSchema = type({
  'extension_attributes?': SalesRuleDataRuleLabelExtensionInterfaceSchema,
  store_id: type('number.integer').describe('StoreId'),
  store_label: type('string').describe('The label for the store'),
}).describe('Interface RuleLabelInterface')

export type SalesRuleDataRuleLabelInterface = typeof SalesRuleDataRuleLabelInterfaceSchema.infer

export const SalesRuleDataRuleInterfaceSchema = type({
  'action_condition?': SalesRuleDataConditionInterfaceSchema,
  apply_to_shipping: type('boolean').describe('The rule applies to shipping'),
  'condition?': SalesRuleDataConditionInterfaceSchema,
  coupon_type: type('string').describe('Coupon type'),
  customer_group_ids: type('number.integer[]').describe(
    'Ids of customer groups that the rule applies to',
  ),
  'description?': type('string').describe('Description'),
  discount_amount: type('number').describe('Discount amount'),
  'discount_qty?': type('number').describe('Maximum qty discount is applied'),
  discount_step: type('number.integer').describe('Discount step'),
  'extension_attributes?': SalesRuleDataRuleExtensionInterfaceSchema,
  'from_date?': type('string').describe('The start date when the coupon is active'),
  is_active: type('boolean').describe('The coupon is active'),
  is_advanced: type('boolean').describe('Is this field needed'),
  is_rss: type('boolean').describe('Whether the rule is in RSS'),
  'name?': type('string').describe('Rule name'),
  'product_ids?': type('number.integer[]').describe('Product ids'),
  'rule_id?': type('number.integer').describe('Rule id'),
  'simple_action?': type('string').describe('Simple action of the rule'),
  'simple_free_shipping?': type('string').describe('To grant free shipping'),
  sort_order: type('number.integer').describe('Sort order'),
  stop_rules_processing: type('boolean').describe('To stop rule processing'),
  'store_labels?': type(SalesRuleDataRuleLabelInterfaceSchema).array().describe('Display label'),
  times_used: type('number.integer').describe('How many times the rule has been used'),
  'to_date?': type('string').describe('The end date when the coupon is active'),
  use_auto_generation: type('boolean').describe('To auto generate coupon'),
  uses_per_coupon: type('number.integer').describe('Limit of uses per coupon'),
  uses_per_customer: type('number.integer').describe('Number of uses per customer'),
  website_ids: type('number.integer[]').describe('A list of websites the rule applies to'),
}).describe('Interface RuleInterface')

export type SalesRuleDataRuleInterface = typeof SalesRuleDataRuleInterfaceSchema.infer

export const SalesRuleDataRuleSearchResultInterfaceSchema = type({
  items: type(SalesRuleDataRuleInterfaceSchema).array().describe('Rules.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('')

export type SalesRuleDataRuleSearchResultInterface =
  typeof SalesRuleDataRuleSearchResultInterfaceSchema.infer

export const SharedCatalogDataSharedCatalogInterfaceSchema = type({
  created_at: type('string').describe('Created time for Shared Catalog.'),
  created_by: type('number.integer').describe('Admin id for Shared Catalog.'),
  customer_group_id: type('number.integer').describe('Customer Group Id.'),
  description: type('string').describe('Shared Catalog description.'),
  'id?': type('number.integer').describe('ID.'),
  name: type('string').describe('Shared Catalog name.'),
  store_id: type('number.integer').describe('Store id for Shared Catalog.'),
  tax_class_id: type('number.integer').describe('Tax class id.'),
  type: type('number.integer').describe('Shared Catalog type.'),
}).describe('SharedCatalogInterface interface.')

export type SharedCatalogDataSharedCatalogInterface =
  typeof SharedCatalogDataSharedCatalogInterfaceSchema.infer

export const SharedCatalogDataSearchResultsInterfaceSchema = type({
  items: type(SharedCatalogDataSharedCatalogInterfaceSchema)
    .array()
    .describe('Shared Catalog list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for Shared Catalog search results.')

export type SharedCatalogDataSearchResultsInterface =
  typeof SharedCatalogDataSearchResultsInterfaceSchema.infer

export const StoreDataGroupExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\GroupInterface',
)

export type StoreDataGroupExtensionInterface = typeof StoreDataGroupExtensionInterfaceSchema.infer

export const StoreDataGroupInterfaceSchema = type({
  code: type('string').describe('Group code.'),
  default_store_id: 'number.integer',
  'extension_attributes?': StoreDataGroupExtensionInterfaceSchema,
  id: 'number.integer',
  name: 'string',
  root_category_id: 'number.integer',
  website_id: 'number.integer',
}).describe('Group interface')

export type StoreDataGroupInterface = typeof StoreDataGroupInterfaceSchema.infer

export const StoreDataStoreConfigExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreConfigInterface',
)

export type StoreDataStoreConfigExtensionInterface =
  typeof StoreDataStoreConfigExtensionInterfaceSchema.infer

export const StoreDataStoreConfigInterfaceSchema = type({
  base_currency_code: type('string').describe('Base currency code'),
  base_link_url: type('string').describe('Base link URL for the store'),
  base_media_url: type('string').describe('Base media URL for the store'),
  base_static_url: type('string').describe('Base static URL for the store'),
  base_url: type('string').describe('Base URL for the store'),
  code: type('string').describe('Store code'),
  default_display_currency_code: type('string').describe('Default display currency code'),
  'extension_attributes?': StoreDataStoreConfigExtensionInterfaceSchema,
  id: type('number.integer').describe('Store id'),
  locale: type('string').describe('Store locale'),
  secure_base_link_url: type('string').describe('Secure base link URL for the store'),
  secure_base_media_url: type('string').describe('Secure base media URL for the store'),
  secure_base_static_url: type('string').describe('Secure base static URL for the store'),
  secure_base_url: type('string').describe('Secure base URL for the store'),
  timezone: type('string').describe('Timezone of the store'),
  website_id: type('number.integer').describe('Website id of the store'),
  weight_unit: type('string').describe('The unit of weight'),
}).describe('StoreConfig interface')

export type StoreDataStoreConfigInterface = typeof StoreDataStoreConfigInterfaceSchema.infer

export const StoreDataStoreExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreInterface',
)

export type StoreDataStoreExtensionInterface = typeof StoreDataStoreExtensionInterfaceSchema.infer

export const StoreDataStoreInterfaceSchema = type({
  code: 'string',
  'extension_attributes?': StoreDataStoreExtensionInterfaceSchema,
  id: 'number.integer',
  name: type('string').describe('Store name'),
  store_group_id: 'number.integer',
  website_id: 'number.integer',
}).describe('Store interface')

export type StoreDataStoreInterface = typeof StoreDataStoreInterfaceSchema.infer

export const StoreDataWebsiteExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\WebsiteInterface',
)

export type StoreDataWebsiteExtensionInterface =
  typeof StoreDataWebsiteExtensionInterfaceSchema.infer

export const StoreDataWebsiteInterfaceSchema = type({
  code: 'string',
  default_group_id: 'number.integer',
  'extension_attributes?': StoreDataWebsiteExtensionInterfaceSchema,
  id: 'number.integer',
  name: type('string').describe('Website name'),
}).describe('Website interface')

export type StoreDataWebsiteInterface = typeof StoreDataWebsiteInterfaceSchema.infer

export const TaxDataTaxClassExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxClassInterface',
)

export type TaxDataTaxClassExtensionInterface = typeof TaxDataTaxClassExtensionInterfaceSchema.infer

export const TaxDataTaxClassInterfaceSchema = type({
  'class_id?': type('number.integer').describe('Tax class ID.'),
  class_name: type('string').describe('Tax class name.'),
  class_type: type('string').describe('Tax class type.'),
  'extension_attributes?': TaxDataTaxClassExtensionInterfaceSchema,
}).describe('Tax class interface.')

export type TaxDataTaxClassInterface = typeof TaxDataTaxClassInterfaceSchema.infer

export const TaxDataTaxClassSearchResultsInterfaceSchema = type({
  items: type(TaxDataTaxClassInterfaceSchema).array().describe('Items'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for tax class search results.')

export type TaxDataTaxClassSearchResultsInterface =
  typeof TaxDataTaxClassSearchResultsInterfaceSchema.infer

export const TaxDataTaxRateExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateInterface',
)

export type TaxDataTaxRateExtensionInterface = typeof TaxDataTaxRateExtensionInterfaceSchema.infer

export const TaxDataTaxRateTitleExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateTitleInterface',
)

export type TaxDataTaxRateTitleExtensionInterface =
  typeof TaxDataTaxRateTitleExtensionInterfaceSchema.infer

export const TaxDataTaxRateTitleInterfaceSchema = type({
  'extension_attributes?': TaxDataTaxRateTitleExtensionInterfaceSchema,
  store_id: type('string').describe('Store id'),
  value: type('string').describe('Title value'),
}).describe('Tax rate title interface.')

export type TaxDataTaxRateTitleInterface = typeof TaxDataTaxRateTitleInterfaceSchema.infer

export const TaxDataTaxRateInterfaceSchema = type({
  code: type('string').describe('Tax rate code'),
  'extension_attributes?': TaxDataTaxRateExtensionInterfaceSchema,
  'id?': type('number.integer').describe('Id'),
  rate: type('number').describe('Tax rate in percentage'),
  'region_name?': type('string').describe('Region name'),
  tax_country_id: type('string').describe('Country id'),
  'tax_postcode?': type('string').describe('Postcode'),
  'tax_region_id?': type('number.integer').describe('Region id'),
  'titles?': type(TaxDataTaxRateTitleInterfaceSchema).array().describe('Tax rate titles'),
  'zip_from?': type('number.integer').describe('Zip range from'),
  'zip_is_range?': type('number.integer').describe('Zip is range'),
  'zip_to?': type('number.integer').describe('Zip range to'),
}).describe('Tax rate interface.')

export type TaxDataTaxRateInterface = typeof TaxDataTaxRateInterfaceSchema.infer

export const TaxDataTaxRateSearchResultsInterfaceSchema = type({
  items: type(TaxDataTaxRateInterfaceSchema).array().describe('Items'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for tax rate search results.')

export type TaxDataTaxRateSearchResultsInterface =
  typeof TaxDataTaxRateSearchResultsInterfaceSchema.infer

export const TaxDataTaxRuleExtensionInterfaceSchema = type({}).describe(
  'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRuleInterface',
)

export type TaxDataTaxRuleExtensionInterface = typeof TaxDataTaxRuleExtensionInterfaceSchema.infer

export const TaxDataTaxRuleInterfaceSchema = type({
  'calculate_subtotal?': type('boolean').describe('Calculate subtotal.'),
  code: type('string').describe('Tax rule code'),
  customer_tax_class_ids: type('number.integer[]').describe('Customer tax class id'),
  'extension_attributes?': TaxDataTaxRuleExtensionInterfaceSchema,
  'id?': type('number.integer').describe('Id'),
  position: type('number.integer').describe('Sort order.'),
  priority: type('number.integer').describe('Priority'),
  product_tax_class_ids: type('number.integer[]').describe('Product tax class id'),
  tax_rate_ids: type('number.integer[]').describe('Tax rate ids'),
}).describe('Tax rule interface.')

export type TaxDataTaxRuleInterface = typeof TaxDataTaxRuleInterfaceSchema.infer

export const TaxDataTaxRuleSearchResultsInterfaceSchema = type({
  items: type(TaxDataTaxRuleInterfaceSchema).array().describe('Items'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
}).describe('Interface for tax rule search results.')

export type TaxDataTaxRuleSearchResultsInterface =
  typeof TaxDataTaxRuleSearchResultsInterfaceSchema.infer

export const TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema = type({
  city: 'string',
  collection_point_id: 'string',
  country: 'string',
  entity_id: 'number.integer',
  name: 'string',
  opening_hours: 'string[]',
  postcode: 'string',
  recipient_address_id: 'number.integer',
  region: 'string',
  selected: 'boolean',
  shipping_experiences: 'string[]',
  street: 'string[]',
}).describe('Temando Quote Collection Point Interface – Checkout/Quoting')

export type TemandoShippingDataCollectionPointQuoteCollectionPointInterface =
  typeof TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema.infer

export const TemandoShippingDataCollectionPointSearchRequestInterfaceSchema = type({
  country_id: 'string',
  pending: 'boolean',
  postcode: 'string',
  shipping_address_id: 'number.integer',
}).describe('Temando Collection Point Search Request Interface')

export type TemandoShippingDataCollectionPointSearchRequestInterface =
  typeof TemandoShippingDataCollectionPointSearchRequestInterfaceSchema.infer

export const AmazonPaymentAddressManagementV1GetBillingAddressPutAmazonpaymentaddressmanagementv1getbillingaddressputbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ addressConsentToken: 'string' }) },
      'application/xml': { schema: type({ addressConsentToken: 'string' }) },
    },
  }
export const BundleProductLinkManagementV1SaveChildPutBundleproductlinkmanagementv1savechildputbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ linkedProduct: BundleDataLinkInterfaceSchema }) },
      'application/xml': { schema: type({ linkedProduct: BundleDataLinkInterfaceSchema }) },
    },
  }
export const BundleProductOptionManagementV1SavePostBundleproductoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ option: BundleDataOptionInterfaceSchema }) },
      'application/xml': { schema: type({ option: BundleDataOptionInterfaceSchema }) },
    },
  }
export const CatalogBasePriceStorageV1GetPostCatalogbasepricestoragev1getpostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ skus: 'string[]' }) },
    'application/xml': { schema: type({ skus: 'string[]' }) },
  },
}
export const CatalogCategoryLinkRepositoryV1SavePostCatalogcategorylinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
      },
      'application/xml': {
        schema: type({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
      },
    },
  }
export const CatalogCategoryRepositoryV1SavePostCatalogcategoryrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ category: CatalogDataCategoryInterfaceSchema }) },
      'application/xml': { schema: type({ category: CatalogDataCategoryInterfaceSchema }) },
    },
  }
export const CatalogProductAttributeGroupRepositoryV1SavePostCatalogproductattributegrouprepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ group: EavDataAttributeGroupInterfaceSchema }) },
      'application/xml': { schema: type({ group: EavDataAttributeGroupInterfaceSchema }) },
    },
  }
export const CatalogProductAttributeMediaGalleryManagementV1CreatePostCatalogproductattributemediagallerymanagementv1createpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
      },
      'application/xml': {
        schema: type({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
      },
    },
  }
export const CatalogProductAttributeRepositoryV1SavePostCatalogproductattributerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ attribute: CatalogDataProductAttributeInterfaceSchema }),
      },
      'application/xml': {
        schema: type({ attribute: CatalogDataProductAttributeInterfaceSchema }),
      },
    },
  }
export const CatalogProductCustomOptionRepositoryV1SavePostCatalogproductcustomoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ option: CatalogDataProductCustomOptionInterfaceSchema }),
      },
      'application/xml': {
        schema: type({ option: CatalogDataProductCustomOptionInterfaceSchema }),
      },
    },
  }
export const CatalogProductRepositoryV1SavePostCatalogproductrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' }),
    },
    'application/xml': {
      schema: type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' }),
    },
  },
}
export const CatalogProductWebsiteLinkRepositoryV1SavePostCatalogproductwebsitelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
      },
      'application/xml': {
        schema: type({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
      },
    },
  }
export const CatalogSpecialPriceStorageV1UpdatePostCatalogspecialpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() }),
      },
      'application/xml': {
        schema: type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() }),
      },
    },
  }
export const CatalogTierPriceStorageV1UpdatePostCatalogtierpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() }),
      },
      'application/xml': {
        schema: type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() }),
      },
    },
  }
export const CheckoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutguestpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({
          'billingAddress?': QuoteDataAddressInterfaceSchema,
          email: 'string',
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: type({
          'billingAddress?': QuoteDataAddressInterfaceSchema,
          email: 'string',
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
    },
  }
export const CheckoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({
          'billingAddress?': QuoteDataAddressInterfaceSchema,
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: type({
          'billingAddress?': QuoteDataAddressInterfaceSchema,
          paymentMethod: QuoteDataPaymentInterfaceSchema,
        }),
      },
    },
  }
export const CheckoutShippingInformationManagementV1SaveAddressInformationPostCheckoutshippinginformationmanagementv1saveaddressinformationpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      },
      'application/xml': {
        schema: type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
      },
    },
  }
export const CheckoutTotalsInformationManagementV1CalculatePostCheckouttotalsinformationmanagementv1calculatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
      },
      'application/xml': {
        schema: type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
      },
    },
  }
export const CmsBlockRepositoryV1SavePostCmsblockrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ block: CmsDataBlockInterfaceSchema }) },
    'application/xml': { schema: type({ block: CmsDataBlockInterfaceSchema }) },
  },
}
export const CmsPageRepositoryV1SavePostCmspagerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ page: CmsDataPageInterfaceSchema }) },
    'application/xml': { schema: type({ page: CmsDataPageInterfaceSchema }) },
  },
}
export const CompanyCompanyRepositoryV1SavePostCompanycompanyrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ company: CompanyDataCompanyInterfaceSchema }) },
    'application/xml': { schema: type({ company: CompanyDataCompanyInterfaceSchema }) },
  },
}
export const CompanyCreditCreditBalanceManagementV1DecreasePostCompanycreditcreditbalancemanagementv1decreasepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({
          'comment?': type('string').describe('[optional]'),
          currency: 'string',
          operationType: 'number.integer',
          'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
          value: 'number',
        }),
      },
      'application/xml': {
        schema: type({
          'comment?': type('string').describe('[optional]'),
          currency: 'string',
          operationType: 'number.integer',
          'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
          value: 'number',
        }),
      },
    },
  }
export const CompanyRoleRepositoryV1SavePostCompanyrolerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ role: CompanyDataRoleInterfaceSchema }) },
    'application/xml': { schema: type({ role: CompanyDataRoleInterfaceSchema }) },
  },
}
export const CompanyTeamRepositoryV1CreatePostCompanyteamrepositoryv1createpostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ team: CompanyDataTeamInterfaceSchema }) },
    'application/xml': { schema: type({ team: CompanyDataTeamInterfaceSchema }) },
  },
}
export const ConfigurableProductOptionRepositoryV1SavePostConfigurableproductoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ option: ConfigurableProductDataOptionInterfaceSchema }),
      },
      'application/xml': { schema: type({ option: ConfigurableProductDataOptionInterfaceSchema }) },
    },
  }
export const CustomerAccountManagementV1ActivateByIdPutCustomeraccountmanagementv1activatebyidputbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ confirmationKey: 'string' }) },
      'application/xml': { schema: type({ confirmationKey: 'string' }) },
    },
  }
export const CustomerCustomerRepositoryV1SavePutCustomercustomerrepositoryv1saveputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' }),
      },
      'application/xml': {
        schema: type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' }),
      },
    },
  }
export const CustomerGroupRepositoryV1SavePostCustomergrouprepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ group: CustomerDataGroupInterfaceSchema }) },
    'application/xml': { schema: type({ group: CustomerDataGroupInterfaceSchema }) },
  },
}
export const DownloadableLinkRepositoryV1SavePostDownloadablelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({
          'isGlobalScopeContent?': 'boolean',
          link: DownloadableDataLinkInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: type({
          'isGlobalScopeContent?': 'boolean',
          link: DownloadableDataLinkInterfaceSchema,
        }),
      },
    },
  }
export const DownloadableSampleRepositoryV1SavePostDownloadablesamplerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({
          'isGlobalScopeContent?': 'boolean',
          sample: DownloadableDataSampleInterfaceSchema,
        }),
      },
      'application/xml': {
        schema: type({
          'isGlobalScopeContent?': 'boolean',
          sample: DownloadableDataSampleInterfaceSchema,
        }),
      },
    },
  }
export const EavAttributeSetRepositoryV1SavePutEavattributesetrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': { schema: type({ attributeSet: EavDataAttributeSetInterfaceSchema }) },
    'application/xml': { schema: type({ attributeSet: EavDataAttributeSetInterfaceSchema }) },
  },
}
export const GiftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostGiftcardaccountguestgiftcardaccountmanagementv1addgiftcardpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
      },
      'application/xml': {
        schema: type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
      },
    },
  }
export const GiftMessageCartRepositoryV1SavePostGiftmessagecartrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ giftMessage: GiftMessageDataMessageInterfaceSchema }) },
      'application/xml': { schema: type({ giftMessage: GiftMessageDataMessageInterfaceSchema }) },
    },
  }
export const GiftRegistryShippingMethodManagementV1EstimateByRegistryIdPostGiftregistryshippingmethodmanagementv1estimatebyregistryidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ registryId: type('number.integer').describe('The estimate registry id') }),
      },
      'application/xml': {
        schema: type({ registryId: type('number.integer').describe('The estimate registry id') }),
      },
    },
  }
export const GiftWrappingWrappingRepositoryV1SavePostGiftwrappingwrappingrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({
          data: GiftWrappingDataWrappingInterfaceSchema,
          'storeId?': 'number.integer',
        }),
      },
      'application/xml': {
        schema: type({
          data: GiftWrappingDataWrappingInterfaceSchema,
          'storeId?': 'number.integer',
        }),
      },
    },
  }
export const IntegrationAdminTokenServiceV1CreateAdminAccessTokenPostIntegrationadmintokenservicev1createadminaccesstokenpostbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ password: 'string', username: 'string' }) },
      'application/xml': { schema: type({ password: 'string', username: 'string' }) },
    },
  }
export const QuoteBillingAddressManagementV1AssignPostQuotebillingaddressmanagementv1assignpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
      },
      'application/xml': {
        schema: type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
      },
    },
  }
export const QuoteCartItemRepositoryV1SavePostQuotecartitemrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ cartItem: QuoteDataCartItemInterfaceSchema }) },
    'application/xml': { schema: type({ cartItem: QuoteDataCartItemInterfaceSchema }) },
  },
}
export const QuoteCartManagementV1AssignCustomerPutQuotecartmanagementv1assigncustomerputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({
          customerId: type('number.integer').describe('The customer ID.'),
          storeId: 'number.integer',
        }),
      },
      'application/xml': {
        schema: type({
          customerId: type('number.integer').describe('The customer ID.'),
          storeId: 'number.integer',
        }),
      },
    },
  }
export const QuoteCartManagementV1PlaceOrderPutQuotecartmanagementv1placeorderputbodyRequestBody = {
  content: {
    'application/json': { schema: type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema }) },
    'application/xml': { schema: type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema }) },
  },
}
export const QuoteCartRepositoryV1SavePutQuotecartrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': { schema: type({ quote: QuoteDataCartInterfaceSchema }) },
    'application/xml': { schema: type({ quote: QuoteDataCartInterfaceSchema }) },
  },
}
export const QuoteCartTotalManagementV1CollectTotalsPutQuotecarttotalmanagementv1collecttotalsputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({
          'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
          paymentMethod: QuoteDataPaymentInterfaceSchema,
          'shippingCarrierCode?': type('string').describe('The carrier code.'),
          'shippingMethodCode?': type('string').describe('The shipping method code.'),
        }),
      },
      'application/xml': {
        schema: type({
          'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
          paymentMethod: QuoteDataPaymentInterfaceSchema,
          'shippingCarrierCode?': type('string').describe('The carrier code.'),
          'shippingMethodCode?': type('string').describe('The shipping method code.'),
        }),
      },
    },
  }
export const QuotePaymentMethodManagementV1SetPutQuotepaymentmethodmanagementv1setputbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ method: QuoteDataPaymentInterfaceSchema }) },
      'application/xml': { schema: type({ method: QuoteDataPaymentInterfaceSchema }) },
    },
  }
export const QuoteShipmentEstimationV1EstimateByExtendedAddressPostQuoteshipmentestimationv1estimatebyextendedaddresspostbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ address: QuoteDataAddressInterfaceSchema }) },
      'application/xml': { schema: type({ address: QuoteDataAddressInterfaceSchema }) },
    },
  }
export const QuoteShippingMethodManagementV1EstimateByAddressIdPostQuoteshippingmethodmanagementv1estimatebyaddressidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ addressId: type('number.integer').describe('The estimate address id') }),
      },
      'application/xml': {
        schema: type({ addressId: type('number.integer').describe('The estimate address id') }),
      },
    },
  }
export const RmaRmaManagementV1SaveRmaPostRmarmamanagementv1savermapostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ rmaDataObject: RmaDataRmaInterfaceSchema }) },
    'application/xml': { schema: type({ rmaDataObject: RmaDataRmaInterfaceSchema }) },
  },
}
export const SalesOrderRepositoryV1SavePostSalesorderrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ entity: SalesDataOrderInterfaceSchema }) },
    'application/xml': { schema: type({ entity: SalesDataOrderInterfaceSchema }) },
  },
}
export const SalesRuleCouponRepositoryV1SavePostSalesrulecouponrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ coupon: SalesRuleDataCouponInterfaceSchema }) },
      'application/xml': { schema: type({ coupon: SalesRuleDataCouponInterfaceSchema }) },
    },
  }
export const SalesRuleRuleRepositoryV1SavePostSalesrulerulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ rule: SalesRuleDataRuleInterfaceSchema }) },
    'application/xml': { schema: type({ rule: SalesRuleDataRuleInterfaceSchema }) },
  },
}
export const SharedCatalogCategoryManagementV1AssignCategoriesPostSharedcatalogcategorymanagementv1assigncategoriespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ categories: type(CatalogDataCategoryInterfaceSchema).array() }),
      },
      'application/xml': {
        schema: type({ categories: type(CatalogDataCategoryInterfaceSchema).array() }),
      },
    },
  }
export const SharedCatalogCompanyManagementV1AssignCompaniesPostSharedcatalogcompanymanagementv1assigncompaniespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ companies: type(CompanyDataCompanyInterfaceSchema).array() }),
      },
      'application/xml': {
        schema: type({ companies: type(CompanyDataCompanyInterfaceSchema).array() }),
      },
    },
  }
export const SharedCatalogProductManagementV1AssignProductsPostSharedcatalogproductmanagementv1assignproductspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ products: type(CatalogDataProductInterfaceSchema).array() }),
      },
      'application/xml': {
        schema: type({ products: type(CatalogDataProductInterfaceSchema).array() }),
      },
    },
  }
export const SharedCatalogSharedCatalogRepositoryV1SavePostSharedcatalogsharedcatalogrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
      },
      'application/xml': {
        schema: type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
      },
    },
  }
export const TaxTaxClassRepositoryV1SavePostTaxtaxclassrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ taxClass: TaxDataTaxClassInterfaceSchema }) },
    'application/xml': { schema: type({ taxClass: TaxDataTaxClassInterfaceSchema }) },
  },
}
export const TaxTaxRateRepositoryV1SavePostTaxtaxraterepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ taxRate: TaxDataTaxRateInterfaceSchema }) },
    'application/xml': { schema: type({ taxRate: TaxDataTaxRateInterfaceSchema }) },
  },
}
export const TaxTaxRuleRepositoryV1SavePostTaxtaxrulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: type({ rule: TaxDataTaxRuleInterfaceSchema }) },
    'application/xml': { schema: type({ rule: TaxDataTaxRuleInterfaceSchema }) },
  },
}
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SaveSearchRequestPutTemandoshippingcollectionpointcartcollectionpointmanagementv1savesearchrequestputbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ countryId: 'string', postcode: 'string' }) },
      'application/xml': { schema: type({ countryId: 'string', postcode: 'string' }) },
    },
  }
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPostTemandoshippingcollectionpointcartcollectionpointmanagementv1selectcollectionpointpostbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ entityId: 'number.integer' }) },
      'application/xml': { schema: type({ entityId: 'number.integer' }) },
    },
  }
export const TemandoShippingQuoteCartCheckoutFieldManagementV1SaveCheckoutFieldsPostTemandoshippingquotecartcheckoutfieldmanagementv1savecheckoutfieldspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() }),
      },
      'application/xml': {
        schema: type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() }),
      },
    },
  }
export const TemandoShippingQuoteCartDeliveryOptionManagementV1SavePostTemandoshippingquotecartdeliveryoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: type({ selectedOption: 'string' }) },
      'application/xml': { schema: type({ selectedOption: 'string' }) },
    },
  }

export const deleteV1AddressesAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      addressId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const putV1AmazonBillingAddressAmazonOrderReferenceIdHandler = defineHandler({
  param: { '~standard': type({ amazonOrderReferenceId: 'string' })['~standard'] },
  json: { '~standard': type({ addressConsentToken: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putV1AmazonShippingAddressAmazonOrderReferenceIdHandler = defineHandler({
  param: { '~standard': type({ amazonOrderReferenceId: 'string' })['~standard'] },
  json: { '~standard': type({ addressConsentToken: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteV1AmazonOrderRefHandler = defineHandler({})

export const getV1AnalyticsLinkHandler = defineHandler({
  response: { '~standard': AnalyticsDataLinkInterfaceSchema['~standard'] },
})

export const getV1AttributeMetadataCustomerHandler = defineHandler({
  response: {
    '~standard': type(CustomerDataAttributeMetadataInterfaceSchema).array()['~standard'],
  },
})

export const getV1AttributeMetadataCustomerAttributeAttributeCodeHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string' })['~standard'] },
  response: { '~standard': CustomerDataAttributeMetadataInterfaceSchema['~standard'] },
})

export const getV1AttributeMetadataCustomerCustomHandler = defineHandler({
  query: { '~standard': type({ 'dataInterfaceName?': 'string' })['~standard'] },
  response: {
    '~standard': type(CustomerDataAttributeMetadataInterfaceSchema).array()['~standard'],
  },
})

export const getV1AttributeMetadataCustomerFormFormCodeHandler = defineHandler({
  param: { '~standard': type({ formCode: 'string' })['~standard'] },
  response: {
    '~standard': type(CustomerDataAttributeMetadataInterfaceSchema).array()['~standard'],
  },
})

export const getV1AttributeMetadataCustomerAddressHandler = defineHandler({
  response: {
    '~standard': type(CustomerDataAttributeMetadataInterfaceSchema).array()['~standard'],
  },
})

export const getV1AttributeMetadataCustomerAddressAttributeAttributeCodeHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string' })['~standard'] },
  response: { '~standard': CustomerDataAttributeMetadataInterfaceSchema['~standard'] },
})

export const getV1AttributeMetadataCustomerAddressCustomHandler = defineHandler({
  query: { '~standard': type({ 'dataInterfaceName?': 'string' })['~standard'] },
  response: {
    '~standard': type(CustomerDataAttributeMetadataInterfaceSchema).array()['~standard'],
  },
})

export const getV1AttributeMetadataCustomerAddressFormFormCodeHandler = defineHandler({
  param: { '~standard': type({ formCode: 'string' })['~standard'] },
  response: {
    '~standard': type(CustomerDataAttributeMetadataInterfaceSchema).array()['~standard'],
  },
})

export const getV1BulkBulkUuidDetailedStatusHandler = defineHandler({
  param: { '~standard': type({ bulkUuid: 'string' })['~standard'] },
  response: {
    '~standard': AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema['~standard'],
  },
})

export const getV1BulkBulkUuidOperationStatusStatusHandler = defineHandler({
  param: {
    '~standard': type({
      bulkUuid: 'string',
      status: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1BulkBulkUuidStatusHandler = defineHandler({
  param: { '~standard': type({ bulkUuid: 'string' })['~standard'] },
  response: {
    '~standard': AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema['~standard'],
  },
})

export const postV1BundleProductsOptionsAddHandler = defineHandler({
  json: { '~standard': type({ option: BundleDataOptionInterfaceSchema })['~standard'] },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1BundleProductsOptionsTypesHandler = defineHandler({
  response: { '~standard': type(BundleDataOptionTypeInterfaceSchema).array()['~standard'] },
})

export const putV1BundleProductsOptionsOptionIdHandler = defineHandler({
  param: { '~standard': type({ optionId: 'string' })['~standard'] },
  json: { '~standard': type({ option: BundleDataOptionInterfaceSchema })['~standard'] },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1BundleProductsProductSkuChildrenHandler = defineHandler({
  param: { '~standard': type({ productSku: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'optionId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(BundleDataLinkInterfaceSchema).array()['~standard'] },
})

export const putV1BundleProductsSkuLinksIdHandler = defineHandler({
  param: { '~standard': type({ sku: 'string', id: 'string' })['~standard'] },
  json: { '~standard': type({ linkedProduct: BundleDataLinkInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1BundleProductsSkuLinksOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      optionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ linkedProduct: BundleDataLinkInterfaceSchema })['~standard'] },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1BundleProductsSkuOptionsAllHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  response: { '~standard': type(BundleDataOptionInterfaceSchema).array()['~standard'] },
})

export const getV1BundleProductsSkuOptionsOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      optionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BundleDataOptionInterfaceSchema['~standard'] },
})

export const deleteV1BundleProductsSkuOptionsOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      optionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSkuHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      optionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      childSku: 'string',
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1CartsIndexHandler = defineHandler({
  response: { '~standard': type('number.integer').describe('Cart ID.')['~standard'] },
})

export const getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCodeHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string', giftCardCode: 'string' })['~standard'] },
  response: { '~standard': type('number')['~standard'] },
})

export const postV1CartsGuestCartsCartIdGiftCardsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCodeHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string', giftCardCode: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CartsLicenceHandler = defineHandler({
  response: {
    '~standard': type(CheckoutAgreementsDataAgreementInterfaceSchema).array()['~standard'],
  },
})

export const getV1CartsMineHandler = defineHandler({
  response: { '~standard': QuoteDataCartInterfaceSchema['~standard'] },
})

export const putV1CartsMineHandler = defineHandler({
  json: { '~standard': type({ quote: QuoteDataCartInterfaceSchema })['~standard'] },
})

export const postV1CartsMineHandler = defineHandler({
  response: {
    '~standard': type('number.integer').describe(
      'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
    )['~standard'],
  },
})

export const postV1CartsMineBalanceApplyHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1CartsMineBalanceUnapplyHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CartsMineBillingAddressHandler = defineHandler({
  response: { '~standard': QuoteDataAddressInterfaceSchema['~standard'] },
})

export const postV1CartsMineBillingAddressHandler = defineHandler({
  json: {
    '~standard': type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' })[
      '~standard'
    ],
  },
  response: { '~standard': type('number.integer').describe('Address ID.')['~standard'] },
})

export const getV1CartsMineCheckGiftCardGiftCardCodeHandler = defineHandler({
  param: { '~standard': type({ giftCardCode: 'string' })['~standard'] },
  response: { '~standard': type('number')['~standard'] },
})

export const postV1CartsMineCheckoutFieldsHandler = defineHandler({
  json: {
    '~standard': type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() })[
      '~standard'
    ],
  },
})

export const putV1CartsMineCollectTotalsHandler = defineHandler({
  json: {
    '~standard': type({
      'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
      paymentMethod: QuoteDataPaymentInterfaceSchema,
      'shippingCarrierCode?': type('string').describe('The carrier code.'),
      'shippingMethodCode?': type('string').describe('The shipping method code.'),
    })['~standard'],
  },
  response: { '~standard': QuoteDataTotalsInterfaceSchema['~standard'] },
})

export const putV1CartsMineCollectionPointSearchRequestHandler = defineHandler({
  json: { '~standard': type({ countryId: 'string', postcode: 'string' })['~standard'] },
  response: {
    '~standard': TemandoShippingDataCollectionPointSearchRequestInterfaceSchema['~standard'],
  },
})

export const deleteV1CartsMineCollectionPointSearchRequestHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CartsMineCollectionPointSearchResultHandler = defineHandler({
  response: {
    '~standard': type(
      TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema,
    ).array()['~standard'],
  },
})

export const postV1CartsMineCollectionPointSelectHandler = defineHandler({
  json: { '~standard': type({ entityId: 'number.integer' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CartsMineCouponsHandler = defineHandler({
  response: { '~standard': type('string').describe('The coupon code data.')['~standard'] },
})

export const deleteV1CartsMineCouponsHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1CartsMineCouponsCouponCodeHandler = defineHandler({
  param: { '~standard': type({ couponCode: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1CartsMineDeliveryOptionHandler = defineHandler({
  json: { '~standard': type({ selectedOption: 'string' })['~standard'] },
})

export const postV1CartsMineEstimateShippingMethodsHandler = defineHandler({
  json: { '~standard': type({ address: QuoteDataAddressInterfaceSchema })['~standard'] },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods')['~standard'],
  },
})

export const postV1CartsMineEstimateShippingMethodsByAddressIdHandler = defineHandler({
  json: {
    '~standard': type({ addressId: type('number.integer').describe('The estimate address id') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods.')['~standard'],
  },
})

export const getV1CartsMineGiftMessageHandler = defineHandler({
  response: { '~standard': GiftMessageDataMessageInterfaceSchema['~standard'] },
})

export const postV1CartsMineGiftMessageHandler = defineHandler({
  json: { '~standard': type({ giftMessage: GiftMessageDataMessageInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CartsMineGiftMessageItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GiftMessageDataMessageInterfaceSchema['~standard'] },
})

export const postV1CartsMineGiftMessageItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ giftMessage: GiftMessageDataMessageInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1CartsMineGiftCardsHandler = defineHandler({
  json: {
    '~standard': type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteV1CartsMineGiftCardsGiftCardCodeHandler = defineHandler({
  param: { '~standard': type({ giftCardCode: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CartsMineItemsHandler = defineHandler({
  response: {
    '~standard': type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.')[
      '~standard'
    ],
  },
})

export const postV1CartsMineItemsHandler = defineHandler({
  json: { '~standard': type({ cartItem: QuoteDataCartItemInterfaceSchema })['~standard'] },
  response: { '~standard': QuoteDataCartItemInterfaceSchema['~standard'] },
})

export const putV1CartsMineItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string' })['~standard'] },
  json: { '~standard': type({ cartItem: QuoteDataCartItemInterfaceSchema })['~standard'] },
  response: { '~standard': QuoteDataCartItemInterfaceSchema['~standard'] },
})

export const deleteV1CartsMineItemsItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1CartsMineOrderHandler = defineHandler({
  json: { '~standard': type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })['~standard'] },
  response: { '~standard': type('number.integer').describe('Order ID.')['~standard'] },
})

export const getV1CartsMinePaymentInformationHandler = defineHandler({
  response: { '~standard': CheckoutDataPaymentDetailsInterfaceSchema['~standard'] },
})

export const postV1CartsMinePaymentInformationHandler = defineHandler({
  json: {
    '~standard': type({
      'billingAddress?': QuoteDataAddressInterfaceSchema,
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer').describe('Order ID.')['~standard'] },
})

export const getV1CartsMinePaymentMethodsHandler = defineHandler({
  response: {
    '~standard': type(QuoteDataPaymentMethodInterfaceSchema)
      .array()
      .describe('Array of payment methods.')['~standard'],
  },
})

export const getV1CartsMineSelectedPaymentMethodHandler = defineHandler({
  response: { '~standard': QuoteDataPaymentInterfaceSchema['~standard'] },
})

export const putV1CartsMineSelectedPaymentMethodHandler = defineHandler({
  json: { '~standard': type({ method: QuoteDataPaymentInterfaceSchema })['~standard'] },
  response: { '~standard': type('string').describe('redirect url or error message.')['~standard'] },
})

export const postV1CartsMineSetPaymentInformationHandler = defineHandler({
  json: {
    '~standard': type({
      'billingAddress?': QuoteDataAddressInterfaceSchema,
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer').describe('Order ID.')['~standard'] },
})

export const postV1CartsMineShippingInformationHandler = defineHandler({
  json: {
    '~standard': type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': CheckoutDataPaymentDetailsInterfaceSchema['~standard'] },
})

export const getV1CartsMineShippingMethodsHandler = defineHandler({
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods.')['~standard'],
  },
})

export const getV1CartsMineTotalsHandler = defineHandler({
  response: { '~standard': QuoteDataTotalsInterfaceSchema['~standard'] },
})

export const postV1CartsMineTotalsInformationHandler = defineHandler({
  json: {
    '~standard': type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': QuoteDataTotalsInterfaceSchema['~standard'] },
})

export const getV1CartsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QuoteDataCartSearchResultsInterfaceSchema['~standard'] },
})

export const getV1CartsCartIdHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QuoteDataCartInterfaceSchema['~standard'] },
})

export const putV1CartsCartIdHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      customerId: type('number.integer').describe('The customer ID.'),
      storeId: 'number.integer',
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CartsCartIdBillingAddressHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QuoteDataAddressInterfaceSchema['~standard'] },
})

export const postV1CartsCartIdBillingAddressHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' })[
      '~standard'
    ],
  },
  response: { '~standard': type('number.integer').describe('Address ID.')['~standard'] },
})

export const getV1CartsCartIdCouponsHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string').describe('The coupon code data.')['~standard'] },
})

export const deleteV1CartsCartIdCouponsHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1CartsCartIdCouponsCouponCodeHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      couponCode: 'string',
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1CartsCartIdEstimateShippingMethodsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: { '~standard': type({ address: QuoteDataAddressInterfaceSchema })['~standard'] },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods')['~standard'],
  },
})

export const postV1CartsCartIdEstimateShippingMethodsByAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ addressId: type('number.integer').describe('The estimate address id') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods.')['~standard'],
  },
})

export const getV1CartsCartIdGiftMessageHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GiftMessageDataMessageInterfaceSchema['~standard'] },
})

export const postV1CartsCartIdGiftMessageHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ giftMessage: GiftMessageDataMessageInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GiftMessageDataMessageInterfaceSchema['~standard'] },
})

export const postV1CartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ giftMessage: GiftMessageDataMessageInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1CartsCartIdGiftCardsHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteV1CartsCartIdGiftCardsGiftCardCodeHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      giftCardCode: 'string',
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CartsCartIdItemsHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.')[
      '~standard'
    ],
  },
})

export const putV1CartsCartIdItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string', itemId: 'string' })['~standard'] },
  json: { '~standard': type({ cartItem: QuoteDataCartItemInterfaceSchema })['~standard'] },
  response: { '~standard': QuoteDataCartItemInterfaceSchema['~standard'] },
})

export const deleteV1CartsCartIdItemsItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1CartsCartIdOrderHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })['~standard'] },
  response: { '~standard': type('number.integer').describe('Order ID.')['~standard'] },
})

export const getV1CartsCartIdPaymentMethodsHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(QuoteDataPaymentMethodInterfaceSchema)
      .array()
      .describe('Array of payment methods.')['~standard'],
  },
})

export const getV1CartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QuoteDataPaymentInterfaceSchema['~standard'] },
})

export const putV1CartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ method: QuoteDataPaymentInterfaceSchema })['~standard'] },
  response: { '~standard': type('string').describe('redirect url or error message.')['~standard'] },
})

export const postV1CartsCartIdShippingInformationHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': CheckoutDataPaymentDetailsInterfaceSchema['~standard'] },
})

export const getV1CartsCartIdShippingMethodsHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods.')['~standard'],
  },
})

export const getV1CartsCartIdTotalsHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QuoteDataTotalsInterfaceSchema['~standard'] },
})

export const postV1CartsCartIdTotalsInformationHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': QuoteDataTotalsInterfaceSchema['~standard'] },
})

export const getV1CartsQuoteIdGiftCardsHandler = defineHandler({
  param: {
    '~standard': type({
      quoteId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GiftCardAccountDataGiftCardAccountInterfaceSchema['~standard'] },
})

export const postV1CartsQuoteIdItemsHandler = defineHandler({
  param: { '~standard': type({ quoteId: 'string' })['~standard'] },
  json: { '~standard': type({ cartItem: QuoteDataCartItemInterfaceSchema })['~standard'] },
  response: { '~standard': QuoteDataCartItemInterfaceSchema['~standard'] },
})

export const getV1CategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'rootCategoryId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'depth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CatalogDataCategoryTreeInterfaceSchema['~standard'] },
})

export const postV1CategoriesHandler = defineHandler({
  json: { '~standard': type({ category: CatalogDataCategoryInterfaceSchema })['~standard'] },
  response: { '~standard': CatalogDataCategoryInterfaceSchema['~standard'] },
})

export const getV1CategoriesAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CatalogDataCategoryAttributeSearchResultsInterfaceSchema['~standard'] },
})

export const getV1CategoriesAttributesAttributeCodeHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string' })['~standard'] },
  response: { '~standard': CatalogDataCategoryAttributeInterfaceSchema['~standard'] },
})

export const getV1CategoriesAttributesAttributeCodeOptionsHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string' })['~standard'] },
  response: { '~standard': type(EavDataAttributeOptionInterfaceSchema).array()['~standard'] },
})

export const getV1CategoriesListHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CatalogDataCategorySearchResultsInterfaceSchema['~standard'] },
})

export const getV1CategoriesCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      categoryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'storeId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CatalogDataCategoryInterfaceSchema['~standard'] },
})

export const deleteV1CategoriesCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      categoryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('Will returned True if deleted')['~standard'] },
})

export const putV1CategoriesCategoryIdMoveHandler = defineHandler({
  param: {
    '~standard': type({
      categoryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'afterId?': 'number.integer', parentId: 'number.integer' })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CategoriesCategoryIdProductsHandler = defineHandler({
  param: {
    '~standard': type({
      categoryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(CatalogDataCategoryProductLinkInterfaceSchema).array()['~standard'],
  },
})

export const putV1CategoriesCategoryIdProductsHandler = defineHandler({
  param: { '~standard': type({ categoryId: 'string' })['~standard'] },
  json: {
    '~standard': type({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })['~standard'],
  },
  response: {
    '~standard': type('boolean').describe('will returned True if assigned')['~standard'],
  },
})

export const postV1CategoriesCategoryIdProductsHandler = defineHandler({
  param: { '~standard': type({ categoryId: 'string' })['~standard'] },
  json: {
    '~standard': type({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })['~standard'],
  },
  response: {
    '~standard': type('boolean').describe('will returned True if assigned')['~standard'],
  },
})

export const deleteV1CategoriesCategoryIdProductsSkuHandler = defineHandler({
  param: { '~standard': type({ categoryId: 'string', sku: 'string' })['~standard'] },
  response: {
    '~standard': type('boolean').describe('will returned True if products successfully deleted')[
      '~standard'
    ],
  },
})

export const putV1CategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ category: CatalogDataCategoryInterfaceSchema })['~standard'] },
  response: { '~standard': CatalogDataCategoryInterfaceSchema['~standard'] },
})

export const postV1CmsBlockHandler = defineHandler({
  json: { '~standard': type({ block: CmsDataBlockInterfaceSchema })['~standard'] },
  response: { '~standard': CmsDataBlockInterfaceSchema['~standard'] },
})

export const getV1CmsBlockSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CmsDataBlockSearchResultsInterfaceSchema['~standard'] },
})

export const getV1CmsBlockBlockIdHandler = defineHandler({
  param: {
    '~standard': type({
      blockId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CmsDataBlockInterfaceSchema['~standard'] },
})

export const deleteV1CmsBlockBlockIdHandler = defineHandler({
  param: {
    '~standard': type({
      blockId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const putV1CmsBlockIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ block: CmsDataBlockInterfaceSchema })['~standard'] },
  response: { '~standard': CmsDataBlockInterfaceSchema['~standard'] },
})

export const postV1CmsPageHandler = defineHandler({
  json: { '~standard': type({ page: CmsDataPageInterfaceSchema })['~standard'] },
  response: { '~standard': CmsDataPageInterfaceSchema['~standard'] },
})

export const getV1CmsPageSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CmsDataPageSearchResultsInterfaceSchema['~standard'] },
})

export const putV1CmsPageIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ page: CmsDataPageInterfaceSchema })['~standard'] },
  response: { '~standard': CmsDataPageInterfaceSchema['~standard'] },
})

export const getV1CmsPagePageIdHandler = defineHandler({
  param: {
    '~standard': type({
      pageId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CmsDataPageInterfaceSchema['~standard'] },
})

export const deleteV1CmsPagePageIdHandler = defineHandler({
  param: {
    '~standard': type({
      pageId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const getV1CompanyIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CompanyDataCompanySearchResultsInterfaceSchema['~standard'] },
})

export const postV1CompanyIndexHandler = defineHandler({
  json: { '~standard': type({ company: CompanyDataCompanyInterfaceSchema })['~standard'] },
  response: { '~standard': CompanyDataCompanyInterfaceSchema['~standard'] },
})

export const putV1CompanyAssignRolesHandler = defineHandler({
  json: {
    '~standard': type({
      roles: type(CompanyDataRoleInterfaceSchema).array(),
      userId: 'number.integer',
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CompanyRoleIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CompanyDataRoleSearchResultsInterfaceSchema['~standard'] },
})

export const postV1CompanyRoleIndexHandler = defineHandler({
  json: { '~standard': type({ role: CompanyDataRoleInterfaceSchema })['~standard'] },
  response: { '~standard': CompanyDataRoleInterfaceSchema['~standard'] },
})

export const putV1CompanyRoleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ role: CompanyDataRoleInterfaceSchema })['~standard'] },
  response: { '~standard': CompanyDataRoleInterfaceSchema['~standard'] },
})

export const getV1CompanyRoleRoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      roleId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CompanyDataRoleInterfaceSchema['~standard'] },
})

export const deleteV1CompanyRoleRoleIdHandler = defineHandler({
  param: {
    '~standard': type({
      roleId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CompanyRoleRoleIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      roleId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(CustomerDataCustomerInterfaceSchema).array()['~standard'] },
})

export const getV1CompanyCompanyIdHandler = defineHandler({
  param: {
    '~standard': type({
      companyId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CompanyDataCompanyInterfaceSchema['~standard'] },
})

export const putV1CompanyCompanyIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': type({ company: CompanyDataCompanyInterfaceSchema })['~standard'] },
  response: { '~standard': CompanyDataCompanyInterfaceSchema['~standard'] },
})

export const deleteV1CompanyCompanyIdHandler = defineHandler({
  param: {
    '~standard': type({
      companyId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CompanyCreditsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CompanyCreditDataCreditLimitSearchResultsInterfaceSchema['~standard'] },
})

export const getV1CompanyCreditsCompanyCompanyIdHandler = defineHandler({
  param: {
    '~standard': type({
      companyId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CompanyCreditDataCreditLimitInterfaceSchema['~standard'] },
})

export const getV1CompanyCreditsHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CompanyCreditDataHistorySearchResultsInterfaceSchema['~standard'] },
})

export const putV1CompanyCreditsHistoryHistoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      historyId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'comment?': type('string').describe('[optional]'),
      'purchaseOrder?': type('string').describe('[optional]'),
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const getV1CompanyCreditsCreditIdHandler = defineHandler({
  param: {
    '~standard': type({
      creditId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CompanyCreditDataCreditLimitInterfaceSchema['~standard'] },
})

export const postV1CompanyCreditsCreditIdDecreaseBalanceHandler = defineHandler({
  param: {
    '~standard': type({
      creditId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'comment?': type('string').describe('[optional]'),
      currency: 'string',
      operationType: 'number.integer',
      'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
      value: 'number',
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const postV1CompanyCreditsCreditIdIncreaseBalanceHandler = defineHandler({
  param: {
    '~standard': type({
      creditId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'comment?': type('string').describe('[optional]'),
      currency: 'string',
      operationType: 'number.integer',
      'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
      value: 'number',
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const putV1CompanyCreditsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({ creditLimit: CompanyCreditDataCreditLimitInterfaceSchema })['~standard'],
  },
  response: { '~standard': CompanyCreditDataCreditLimitInterfaceSchema['~standard'] },
})

export const putV1ConfigurableProductsVariationHandler = defineHandler({
  json: {
    '~standard': type({
      options: type(ConfigurableProductDataOptionInterfaceSchema).array(),
      product: CatalogDataProductInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type(CatalogDataProductInterfaceSchema).array()['~standard'] },
})

export const postV1ConfigurableProductsSkuChildHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  json: { '~standard': type({ childSku: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ConfigurableProductsSkuChildrenHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  response: { '~standard': type(CatalogDataProductInterfaceSchema).array()['~standard'] },
})

export const deleteV1ConfigurableProductsSkuChildrenChildSkuHandler = defineHandler({
  param: { '~standard': type({ sku: 'string', childSku: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1ConfigurableProductsSkuOptionsHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  json: {
    '~standard': type({ option: ConfigurableProductDataOptionInterfaceSchema })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1ConfigurableProductsSkuOptionsAllHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  response: {
    '~standard': type(ConfigurableProductDataOptionInterfaceSchema).array()['~standard'],
  },
})

export const getV1ConfigurableProductsSkuOptionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConfigurableProductDataOptionInterfaceSchema['~standard'] },
})

export const putV1ConfigurableProductsSkuOptionsIdHandler = defineHandler({
  param: { '~standard': type({ sku: 'string', id: 'string' })['~standard'] },
  json: {
    '~standard': type({ option: ConfigurableProductDataOptionInterfaceSchema })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const deleteV1ConfigurableProductsSkuOptionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1CouponsHandler = defineHandler({
  json: { '~standard': type({ coupon: SalesRuleDataCouponInterfaceSchema })['~standard'] },
  response: { '~standard': SalesRuleDataCouponInterfaceSchema['~standard'] },
})

export const postV1CouponsDeleteByCodesHandler = defineHandler({
  json: {
    '~standard': type({ codes: 'string[]', 'ignoreInvalidCoupons?': 'boolean' })['~standard'],
  },
  response: { '~standard': SalesRuleDataCouponMassDeleteResultInterfaceSchema['~standard'] },
})

export const postV1CouponsDeleteByIdsHandler = defineHandler({
  json: {
    '~standard': type({ ids: 'number.integer[]', 'ignoreInvalidCoupons?': 'boolean' })['~standard'],
  },
  response: { '~standard': SalesRuleDataCouponMassDeleteResultInterfaceSchema['~standard'] },
})

export const postV1CouponsGenerateHandler = defineHandler({
  json: {
    '~standard': type({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getV1CouponsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesRuleDataCouponSearchResultInterfaceSchema['~standard'] },
})

export const getV1CouponsCouponIdHandler = defineHandler({
  param: {
    '~standard': type({
      couponId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesRuleDataCouponInterfaceSchema['~standard'] },
})

export const putV1CouponsCouponIdHandler = defineHandler({
  param: { '~standard': type({ couponId: 'string' })['~standard'] },
  json: { '~standard': type({ coupon: SalesRuleDataCouponInterfaceSchema })['~standard'] },
  response: { '~standard': SalesRuleDataCouponInterfaceSchema['~standard'] },
})

export const deleteV1CouponsCouponIdHandler = defineHandler({
  param: {
    '~standard': type({
      couponId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const postV1CreditmemoHandler = defineHandler({
  json: { '~standard': type({ entity: SalesDataCreditmemoInterfaceSchema })['~standard'] },
  response: { '~standard': SalesDataCreditmemoInterfaceSchema['~standard'] },
})

export const postV1CreditmemoRefundHandler = defineHandler({
  json: {
    '~standard': type({
      creditmemo: SalesDataCreditmemoInterfaceSchema,
      'offlineRequested?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': SalesDataCreditmemoInterfaceSchema['~standard'] },
})

export const getV1CreditmemoIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataCreditmemoInterfaceSchema['~standard'] },
})

export const putV1CreditmemoIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CreditmemoIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataCreditmemoCommentSearchResultInterfaceSchema['~standard'] },
})

export const postV1CreditmemoIdCommentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ entity: SalesDataCreditmemoCommentInterfaceSchema })['~standard'] },
  response: { '~standard': SalesDataCreditmemoCommentInterfaceSchema['~standard'] },
})

export const postV1CreditmemoIdEmailsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CreditmemosHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataCreditmemoSearchResultInterfaceSchema['~standard'] },
})

export const postV1CustomerGroupsHandler = defineHandler({
  json: { '~standard': type({ group: CustomerDataGroupInterfaceSchema })['~standard'] },
  response: { '~standard': CustomerDataGroupInterfaceSchema['~standard'] },
})

export const getV1CustomerGroupsDefaultHandler = defineHandler({
  query: {
    '~standard': type({
      'storeId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomerDataGroupInterfaceSchema['~standard'] },
})

export const putV1CustomerGroupsDefaultIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1CustomerGroupsDefaultStoreIdHandler = defineHandler({
  param: {
    '~standard': type({
      storeId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomerDataGroupInterfaceSchema['~standard'] },
})

export const getV1CustomerGroupsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomerDataGroupSearchResultsInterfaceSchema['~standard'] },
})

export const getV1CustomerGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomerDataGroupInterfaceSchema['~standard'] },
})

export const putV1CustomerGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ group: CustomerDataGroupInterfaceSchema })['~standard'] },
  response: { '~standard': CustomerDataGroupInterfaceSchema['~standard'] },
})

export const deleteV1CustomerGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const getV1CustomerGroupsIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1CustomersHandler = defineHandler({
  json: {
    '~standard': type({
      customer: CustomerDataCustomerInterfaceSchema,
      'password?': 'string',
      'redirectUrl?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerDataCustomerInterfaceSchema['~standard'] },
})

export const getV1CustomersAddressesAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      addressId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomerDataAddressInterfaceSchema['~standard'] },
})

export const postV1CustomersConfirmHandler = defineHandler({
  json: {
    '~standard': type({ email: 'string', 'redirectUrl?': 'string', websiteId: 'number.integer' })[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const postV1CustomersIsEmailAvailableHandler = defineHandler({
  json: {
    '~standard': type({
      customerEmail: 'string',
      'websiteId?': type('number.integer').describe('If not set, will use the current websiteId'),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CustomersMeHandler = defineHandler({
  response: { '~standard': CustomerDataCustomerInterfaceSchema['~standard'] },
})

export const putV1CustomersMeHandler = defineHandler({
  json: {
    '~standard': type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': CustomerDataCustomerInterfaceSchema['~standard'] },
})

export const putV1CustomersMeActivateHandler = defineHandler({
  json: { '~standard': type({ confirmationKey: 'string' })['~standard'] },
  response: { '~standard': CustomerDataCustomerInterfaceSchema['~standard'] },
})

export const getV1CustomersMeBillingAddressHandler = defineHandler({
  response: { '~standard': CustomerDataAddressInterfaceSchema['~standard'] },
})

export const putV1CustomersMePasswordHandler = defineHandler({
  json: { '~standard': type({ currentPassword: 'string', newPassword: 'string' })['~standard'] },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const getV1CustomersMeShippingAddressHandler = defineHandler({
  response: { '~standard': CustomerDataAddressInterfaceSchema['~standard'] },
})

export const putV1CustomersPasswordHandler = defineHandler({
  json: {
    '~standard': type({ email: 'string', template: 'string', 'websiteId?': 'number.integer' })[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const postV1CustomersResetPasswordHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string').describe(
        'If empty value given then the customer will be matched by the RP token.',
      ),
      newPassword: 'string',
      resetToken: 'string',
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const getV1CustomersSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomerDataCustomerSearchResultsInterfaceSchema['~standard'] },
})

export const putV1CustomersValidateHandler = defineHandler({
  json: { '~standard': type({ customer: CustomerDataCustomerInterfaceSchema })['~standard'] },
  response: { '~standard': CustomerDataValidationResultsInterfaceSchema['~standard'] },
})

export const getV1CustomersCustomerIdHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomerDataCustomerInterfaceSchema['~standard'] },
})

export const putV1CustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
  json: {
    '~standard': type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': CustomerDataCustomerInterfaceSchema['~standard'] },
})

export const deleteV1CustomersCustomerIdHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const getV1CustomersCustomerIdBillingAddressHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomerDataAddressInterfaceSchema['~standard'] },
})

export const postV1CustomersCustomerIdCartsHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer').describe(
      'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
    )['~standard'],
  },
})

export const getV1CustomersCustomerIdConfirmHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkTokenHandler =
  defineHandler({
    param: {
      '~standard': type({
        customerId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        resetPasswordLinkToken: 'string',
      })['~standard'],
    },
    response: { '~standard': type('boolean').describe('True if the token is valid')['~standard'] },
  })

export const getV1CustomersCustomerIdPermissionsReadonlyHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1CustomersCustomerIdShippingAddressHandler = defineHandler({
  param: {
    '~standard': type({
      customerId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomerDataAddressInterfaceSchema['~standard'] },
})

export const putV1CustomersEmailActivateHandler = defineHandler({
  param: { '~standard': type({ email: 'string' })['~standard'] },
  json: { '~standard': type({ confirmationKey: 'string' })['~standard'] },
  response: { '~standard': CustomerDataCustomerInterfaceSchema['~standard'] },
})

export const getV1DirectoryCountriesHandler = defineHandler({
  response: {
    '~standard': type(DirectoryDataCountryInformationInterfaceSchema).array()['~standard'],
  },
})

export const getV1DirectoryCountriesCountryIdHandler = defineHandler({
  param: { '~standard': type({ countryId: 'string' })['~standard'] },
  response: { '~standard': DirectoryDataCountryInformationInterfaceSchema['~standard'] },
})

export const getV1DirectoryCurrencyHandler = defineHandler({
  response: { '~standard': DirectoryDataCurrencyInformationInterfaceSchema['~standard'] },
})

export const postV1EavAttributeSetsHandler = defineHandler({
  json: {
    '~standard': type({
      attributeSet: EavDataAttributeSetInterfaceSchema,
      entityTypeCode: 'string',
      skeletonId: 'number.integer',
    })['~standard'],
  },
  response: { '~standard': EavDataAttributeSetInterfaceSchema['~standard'] },
})

export const getV1EavAttributeSetsListHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EavDataAttributeSetSearchResultsInterfaceSchema['~standard'] },
})

export const getV1EavAttributeSetsAttributeSetIdHandler = defineHandler({
  param: {
    '~standard': type({
      attributeSetId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EavDataAttributeSetInterfaceSchema['~standard'] },
})

export const putV1EavAttributeSetsAttributeSetIdHandler = defineHandler({
  param: { '~standard': type({ attributeSetId: 'string' })['~standard'] },
  json: { '~standard': type({ attributeSet: EavDataAttributeSetInterfaceSchema })['~standard'] },
  response: { '~standard': EavDataAttributeSetInterfaceSchema['~standard'] },
})

export const deleteV1EavAttributeSetsAttributeSetIdHandler = defineHandler({
  param: {
    '~standard': type({
      attributeSetId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1GiftWrappingsHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GiftWrappingDataWrappingSearchResultsInterfaceSchema['~standard'] },
})

export const postV1GiftWrappingsHandler = defineHandler({
  json: {
    '~standard': type({
      data: GiftWrappingDataWrappingInterfaceSchema,
      'storeId?': 'number.integer',
    })['~standard'],
  },
  response: { '~standard': GiftWrappingDataWrappingInterfaceSchema['~standard'] },
})

export const getV1GiftWrappingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'storeId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GiftWrappingDataWrappingInterfaceSchema['~standard'] },
})

export const deleteV1GiftWrappingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1GiftWrappingsWrappingIdHandler = defineHandler({
  param: { '~standard': type({ wrappingId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      data: GiftWrappingDataWrappingInterfaceSchema,
      'storeId?': 'number.integer',
    })['~standard'],
  },
  response: { '~standard': GiftWrappingDataWrappingInterfaceSchema['~standard'] },
})

export const postV1GiftregistryMineEstimateShippingMethodsHandler = defineHandler({
  json: {
    '~standard': type({ registryId: type('number.integer').describe('The estimate registry id') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods.')['~standard'],
  },
})

export const postV1GuestCartsHandler = defineHandler({
  response: { '~standard': type('string').describe('Cart ID.')['~standard'] },
})

export const getV1GuestCartsCartIdHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: { '~standard': QuoteDataCartInterfaceSchema['~standard'] },
})

export const putV1GuestCartsCartIdHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      customerId: type('number.integer').describe('The customer ID.'),
      storeId: 'number.integer',
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1GuestCartsCartIdBillingAddressHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: { '~standard': QuoteDataAddressInterfaceSchema['~standard'] },
})

export const postV1GuestCartsCartIdBillingAddressHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' })[
      '~standard'
    ],
  },
  response: { '~standard': type('number.integer').describe('Address ID.')['~standard'] },
})

export const postV1GuestCartsCartIdCheckoutFieldsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() })[
      '~standard'
    ],
  },
})

export const putV1GuestCartsCartIdCollectTotalsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
      paymentMethod: QuoteDataPaymentInterfaceSchema,
      'shippingCarrierCode?': type('string').describe('The carrier code.'),
      'shippingMethodCode?': type('string').describe('The shipping method code.'),
    })['~standard'],
  },
  response: { '~standard': QuoteDataTotalsInterfaceSchema['~standard'] },
})

export const putV1GuestCartsCartIdCollectionPointSearchRequestHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: { '~standard': type({ countryId: 'string', postcode: 'string' })['~standard'] },
  response: {
    '~standard': TemandoShippingDataCollectionPointSearchRequestInterfaceSchema['~standard'],
  },
})

export const deleteV1GuestCartsCartIdCollectionPointSearchRequestHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1GuestCartsCartIdCollectionPointSearchResultHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema,
    ).array()['~standard'],
  },
})

export const postV1GuestCartsCartIdCollectionPointSelectHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: { '~standard': type({ entityId: 'number.integer' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1GuestCartsCartIdCouponsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: { '~standard': type('string').describe('The coupon code data.')['~standard'] },
})

export const deleteV1GuestCartsCartIdCouponsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1GuestCartsCartIdCouponsCouponCodeHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string', couponCode: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1GuestCartsCartIdDeliveryOptionHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: { '~standard': type({ selectedOption: 'string' })['~standard'] },
})

export const postV1GuestCartsCartIdEstimateShippingMethodsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: { '~standard': type({ address: QuoteDataAddressInterfaceSchema })['~standard'] },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods')['~standard'],
  },
})

export const getV1GuestCartsCartIdGiftMessageHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: { '~standard': GiftMessageDataMessageInterfaceSchema['~standard'] },
})

export const postV1GuestCartsCartIdGiftMessageHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: { '~standard': type({ giftMessage: GiftMessageDataMessageInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1GuestCartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: 'string',
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GiftMessageDataMessageInterfaceSchema['~standard'] },
})

export const postV1GuestCartsCartIdGiftMessageItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: 'string',
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ giftMessage: GiftMessageDataMessageInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1GuestCartsCartIdItemsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: {
    '~standard': type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.')[
      '~standard'
    ],
  },
})

export const postV1GuestCartsCartIdItemsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: { '~standard': type({ cartItem: QuoteDataCartItemInterfaceSchema })['~standard'] },
  response: { '~standard': QuoteDataCartItemInterfaceSchema['~standard'] },
})

export const putV1GuestCartsCartIdItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string', itemId: 'string' })['~standard'] },
  json: { '~standard': type({ cartItem: QuoteDataCartItemInterfaceSchema })['~standard'] },
  response: { '~standard': QuoteDataCartItemInterfaceSchema['~standard'] },
})

export const deleteV1GuestCartsCartIdItemsItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: 'string',
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1GuestCartsCartIdOrderHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: { '~standard': type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })['~standard'] },
  response: { '~standard': type('number.integer').describe('Order ID.')['~standard'] },
})

export const getV1GuestCartsCartIdPaymentInformationHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: { '~standard': CheckoutDataPaymentDetailsInterfaceSchema['~standard'] },
})

export const postV1GuestCartsCartIdPaymentInformationHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'billingAddress?': QuoteDataAddressInterfaceSchema,
      email: 'string',
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer').describe('Order ID.')['~standard'] },
})

export const getV1GuestCartsCartIdPaymentMethodsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: {
    '~standard': type(QuoteDataPaymentMethodInterfaceSchema)
      .array()
      .describe('Array of payment methods.')['~standard'],
  },
})

export const getV1GuestCartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: { '~standard': QuoteDataPaymentInterfaceSchema['~standard'] },
})

export const putV1GuestCartsCartIdSelectedPaymentMethodHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: { '~standard': type({ method: QuoteDataPaymentInterfaceSchema })['~standard'] },
  response: { '~standard': type('number.integer').describe('Payment method ID.')['~standard'] },
})

export const postV1GuestCartsCartIdSetPaymentInformationHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'billingAddress?': QuoteDataAddressInterfaceSchema,
      email: 'string',
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer').describe('Order ID.')['~standard'] },
})

export const postV1GuestCartsCartIdShippingInformationHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': CheckoutDataPaymentDetailsInterfaceSchema['~standard'] },
})

export const getV1GuestCartsCartIdShippingMethodsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods.')['~standard'],
  },
})

export const getV1GuestCartsCartIdTotalsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  response: { '~standard': QuoteDataTotalsInterfaceSchema['~standard'] },
})

export const postV1GuestCartsCartIdTotalsInformationHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': QuoteDataTotalsInterfaceSchema['~standard'] },
})

export const postV1GuestGiftregistryCartIdEstimateShippingMethodsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({ registryId: type('number.integer').describe('The estimate registry id') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods.')['~standard'],
  },
})

export const putV1HierarchyMoveIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ newParentId: 'number.integer' })['~standard'] },
})

export const getV1HierarchyIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(CompanyDataHierarchyInterfaceSchema).array()['~standard'] },
})

export const postV1IntegrationAdminTokenHandler = defineHandler({
  json: { '~standard': type({ password: 'string', username: 'string' })['~standard'] },
  response: { '~standard': type('string').describe('Token created')['~standard'] },
})

export const postV1IntegrationCustomerTokenHandler = defineHandler({
  json: { '~standard': type({ password: 'string', username: 'string' })['~standard'] },
  response: { '~standard': type('string').describe('Token created')['~standard'] },
})

export const postV1InvoiceInvoiceIdRefundHandler = defineHandler({
  param: {
    '~standard': type({
      invoiceId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'appendComment?': 'boolean',
      'arguments?': SalesDataCreditmemoCreationArgumentsInterfaceSchema,
      'comment?': SalesDataCreditmemoCommentCreationInterfaceSchema,
      'isOnline?': 'boolean',
      'items?': type(SalesDataCreditmemoItemCreationInterfaceSchema).array(),
      'notify?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1InvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataInvoiceSearchResultInterfaceSchema['~standard'] },
})

export const postV1InvoicesIndexHandler = defineHandler({
  json: { '~standard': type({ entity: SalesDataInvoiceInterfaceSchema })['~standard'] },
  response: { '~standard': SalesDataInvoiceInterfaceSchema['~standard'] },
})

export const postV1InvoicesCommentsHandler = defineHandler({
  json: { '~standard': type({ entity: SalesDataInvoiceCommentInterfaceSchema })['~standard'] },
  response: { '~standard': SalesDataInvoiceCommentInterfaceSchema['~standard'] },
})

export const getV1InvoicesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataInvoiceInterfaceSchema['~standard'] },
})

export const postV1InvoicesIdCaptureHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getV1InvoicesIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataInvoiceCommentSearchResultInterfaceSchema['~standard'] },
})

export const postV1InvoicesIdEmailsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1InvoicesIdVoidHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ModulesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getV1NegotiableCartsCartIdBillingAddressHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QuoteDataAddressInterfaceSchema['~standard'] },
})

export const postV1NegotiableCartsCartIdBillingAddressHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' })[
      '~standard'
    ],
  },
  response: { '~standard': type('number.integer').describe('Address ID.')['~standard'] },
})

export const deleteV1NegotiableCartsCartIdCouponsHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1NegotiableCartsCartIdCouponsCouponCodeHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      couponCode: 'string',
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1NegotiableCartsCartIdEstimateShippingMethodsHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: { '~standard': type({ address: QuoteDataAddressInterfaceSchema })['~standard'] },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods')['~standard'],
  },
})

export const postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ addressId: type('number.integer').describe('The estimate address id') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(QuoteDataShippingMethodInterfaceSchema)
      .array()
      .describe('An array of shipping methods.')['~standard'],
  },
})

export const postV1NegotiableCartsCartIdGiftCardsHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteV1NegotiableCartsCartIdGiftCardsGiftCardCodeHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      giftCardCode: 'string',
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1NegotiableCartsCartIdPaymentInformationHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CheckoutDataPaymentDetailsInterfaceSchema['~standard'] },
})

export const postV1NegotiableCartsCartIdPaymentInformationHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'billingAddress?': QuoteDataAddressInterfaceSchema,
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer').describe('Order ID.')['~standard'] },
})

export const postV1NegotiableCartsCartIdSetPaymentInformationHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'billingAddress?': QuoteDataAddressInterfaceSchema,
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer').describe('Order ID.')['~standard'] },
})

export const postV1NegotiableCartsCartIdShippingInformationHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': CheckoutDataPaymentDetailsInterfaceSchema['~standard'] },
})

export const getV1NegotiableCartsCartIdTotalsHandler = defineHandler({
  param: {
    '~standard': type({
      cartId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QuoteDataTotalsInterfaceSchema['~standard'] },
})

export const getV1NegotiableQuoteAttachmentContentHandler = defineHandler({
  query: {
    '~standard': type({
      attachmentIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array()['~standard'],
  },
})

export const postV1NegotiableQuoteDeclineHandler = defineHandler({
  json: { '~standard': type({ quoteId: 'number.integer', reason: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1NegotiableQuotePricesUpdatedHandler = defineHandler({
  json: { '~standard': type({ quoteIds: 'number.integer[]' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1NegotiableQuoteRequestHandler = defineHandler({
  json: {
    '~standard': type({
      'comment?': 'string',
      'files?': type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array(),
      quoteId: 'number.integer',
      quoteName: 'string',
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1NegotiableQuoteSubmitToCustomerHandler = defineHandler({
  json: {
    '~standard': type({
      'comment?': 'string',
      'files?': type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array(),
      quoteId: 'number.integer',
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1NegotiableQuoteQuoteIdHandler = defineHandler({
  param: { '~standard': type({ quoteId: 'string' })['~standard'] },
  json: { '~standard': type({ quote: QuoteDataCartInterfaceSchema })['~standard'] },
})

export const getV1NegotiableQuoteQuoteIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      quoteId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(NegotiableQuoteDataCommentInterfaceSchema)
      .array()
      .describe('An array of quote comments.')['~standard'],
  },
})

export const putV1NegotiableQuoteQuoteIdShippingMethodHandler = defineHandler({
  param: {
    '~standard': type({
      quoteId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ shippingMethod: type('string').describe('The shipping method code.') })[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1OrderOrderIdInvoiceHandler = defineHandler({
  param: {
    '~standard': type({
      orderId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'appendComment?': 'boolean',
      'arguments?': SalesDataInvoiceCreationArgumentsInterfaceSchema,
      'capture?': 'boolean',
      'comment?': SalesDataInvoiceCommentCreationInterfaceSchema,
      'items?': type(SalesDataInvoiceItemCreationInterfaceSchema).array(),
      'notify?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const postV1OrderOrderIdRefundHandler = defineHandler({
  param: {
    '~standard': type({
      orderId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'appendComment?': 'boolean',
      'arguments?': SalesDataCreditmemoCreationArgumentsInterfaceSchema,
      'comment?': SalesDataCreditmemoCommentCreationInterfaceSchema,
      'items?': type(SalesDataCreditmemoItemCreationInterfaceSchema).array(),
      'notify?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const postV1OrderOrderIdShipHandler = defineHandler({
  param: {
    '~standard': type({
      orderId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'appendComment?': 'boolean',
      'arguments?': SalesDataShipmentCreationArgumentsInterfaceSchema,
      'comment?': SalesDataShipmentCommentCreationInterfaceSchema,
      'items?': type(SalesDataShipmentItemCreationInterfaceSchema).array(),
      'notify?': 'boolean',
      'packages?': type(SalesDataShipmentPackageCreationInterfaceSchema).array(),
      'tracks?': type(SalesDataShipmentTrackCreationInterfaceSchema).array(),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer').describe('Id of created Shipment.')['~standard'],
  },
})

export const getV1OrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataOrderSearchResultInterfaceSchema['~standard'] },
})

export const postV1OrdersIndexHandler = defineHandler({
  json: { '~standard': type({ entity: SalesDataOrderInterfaceSchema })['~standard'] },
  response: { '~standard': SalesDataOrderInterfaceSchema['~standard'] },
})

export const putV1OrdersCreateHandler = defineHandler({
  json: { '~standard': type({ entity: SalesDataOrderInterfaceSchema })['~standard'] },
  response: { '~standard': SalesDataOrderInterfaceSchema['~standard'] },
})

export const getV1OrdersItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataOrderItemSearchResultInterfaceSchema['~standard'] },
})

export const getV1OrdersItemsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataOrderItemInterfaceSchema['~standard'] },
})

export const getV1OrdersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataOrderInterfaceSchema['~standard'] },
})

export const postV1OrdersIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1OrdersIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataOrderStatusHistorySearchResultInterfaceSchema['~standard'] },
})

export const postV1OrdersIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ statusHistory: SalesDataOrderStatusHistoryInterfaceSchema })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1OrdersIdEmailsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1OrdersIdHoldHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1OrdersIdStatusesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string').describe('Order status.')['~standard'] },
})

export const postV1OrdersIdUnholdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1OrdersParentIdHandler = defineHandler({
  param: { '~standard': type({ parent_id: 'string' })['~standard'] },
  json: { '~standard': type({ entity: SalesDataOrderAddressInterfaceSchema })['~standard'] },
  response: { '~standard': SalesDataOrderAddressInterfaceSchema['~standard'] },
})

export const getV1ProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CatalogDataProductSearchResultsInterfaceSchema['~standard'] },
})

export const postV1ProductsHandler = defineHandler({
  json: {
    '~standard': type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' })[
      '~standard'
    ],
  },
  response: { '~standard': CatalogDataProductInterfaceSchema['~standard'] },
})

export const getV1ProductsRenderInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      storeId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      currencyCode: 'string',
    })['~standard'],
  },
  response: { '~standard': CatalogDataProductRenderSearchResultsInterfaceSchema['~standard'] },
})

export const postV1ProductsAttributeSetsHandler = defineHandler({
  json: {
    '~standard': type({
      attributeSet: EavDataAttributeSetInterfaceSchema,
      skeletonId: 'number.integer',
    })['~standard'],
  },
  response: { '~standard': EavDataAttributeSetInterfaceSchema['~standard'] },
})

export const postV1ProductsAttributeSetsAttributesHandler = defineHandler({
  json: {
    '~standard': type({
      attributeCode: 'string',
      attributeGroupId: 'number.integer',
      attributeSetId: 'number.integer',
      sortOrder: 'number.integer',
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const postV1ProductsAttributeSetsGroupsHandler = defineHandler({
  json: { '~standard': type({ group: EavDataAttributeGroupInterfaceSchema })['~standard'] },
  response: { '~standard': EavDataAttributeGroupInterfaceSchema['~standard'] },
})

export const getV1ProductsAttributeSetsGroupsListHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EavDataAttributeGroupSearchResultsInterfaceSchema['~standard'] },
})

export const deleteV1ProductsAttributeSetsGroupsGroupIdHandler = defineHandler({
  param: {
    '~standard': type({
      groupId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ProductsAttributeSetsSetsListHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EavDataAttributeSetSearchResultsInterfaceSchema['~standard'] },
})

export const getV1ProductsAttributeSetsAttributeSetIdHandler = defineHandler({
  param: {
    '~standard': type({
      attributeSetId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EavDataAttributeSetInterfaceSchema['~standard'] },
})

export const putV1ProductsAttributeSetsAttributeSetIdHandler = defineHandler({
  param: { '~standard': type({ attributeSetId: 'string' })['~standard'] },
  json: { '~standard': type({ attributeSet: EavDataAttributeSetInterfaceSchema })['~standard'] },
  response: { '~standard': EavDataAttributeSetInterfaceSchema['~standard'] },
})

export const deleteV1ProductsAttributeSetsAttributeSetIdHandler = defineHandler({
  param: {
    '~standard': type({
      attributeSetId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ProductsAttributeSetsAttributeSetIdAttributesHandler = defineHandler({
  param: { '~standard': type({ attributeSetId: 'string' })['~standard'] },
  response: { '~standard': type(CatalogDataProductAttributeInterfaceSchema).array()['~standard'] },
})

export const deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCodeHandler =
  defineHandler({
    param: {
      '~standard': type({ attributeSetId: 'string', attributeCode: 'string' })['~standard'],
    },
    response: { '~standard': type('boolean')['~standard'] },
  })

export const putV1ProductsAttributeSetsAttributeSetIdGroupsHandler = defineHandler({
  param: { '~standard': type({ attributeSetId: 'string' })['~standard'] },
  json: { '~standard': type({ group: EavDataAttributeGroupInterfaceSchema })['~standard'] },
  response: { '~standard': EavDataAttributeGroupInterfaceSchema['~standard'] },
})

export const getV1ProductsAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CatalogDataProductAttributeSearchResultsInterfaceSchema['~standard'] },
})

export const postV1ProductsAttributesHandler = defineHandler({
  json: {
    '~standard': type({ attribute: CatalogDataProductAttributeInterfaceSchema })['~standard'],
  },
  response: { '~standard': CatalogDataProductAttributeInterfaceSchema['~standard'] },
})

export const getV1ProductsAttributesTypesHandler = defineHandler({
  response: {
    '~standard': type(CatalogDataProductAttributeTypeInterfaceSchema).array()['~standard'],
  },
})

export const getV1ProductsAttributesAttributeCodeHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string' })['~standard'] },
  response: { '~standard': CatalogDataProductAttributeInterfaceSchema['~standard'] },
})

export const putV1ProductsAttributesAttributeCodeHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string' })['~standard'] },
  json: {
    '~standard': type({ attribute: CatalogDataProductAttributeInterfaceSchema })['~standard'],
  },
  response: { '~standard': CatalogDataProductAttributeInterfaceSchema['~standard'] },
})

export const deleteV1ProductsAttributesAttributeCodeHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ProductsAttributesAttributeCodeOptionsHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string' })['~standard'] },
  response: { '~standard': type(EavDataAttributeOptionInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsAttributesAttributeCodeOptionsHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string' })['~standard'] },
  json: { '~standard': type({ option: EavDataAttributeOptionInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteV1ProductsAttributesAttributeCodeOptionsOptionIdHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string', optionId: 'string' })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1ProductsBasePricesHandler = defineHandler({
  json: {
    '~standard': type({ prices: type(CatalogDataBasePriceInterfaceSchema).array() })['~standard'],
  },
  response: { '~standard': type(CatalogDataPriceUpdateResultInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsBasePricesInformationHandler = defineHandler({
  json: { '~standard': type({ skus: 'string[]' })['~standard'] },
  response: { '~standard': type(CatalogDataBasePriceInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsCostHandler = defineHandler({
  json: {
    '~standard': type({ prices: type(CatalogDataCostInterfaceSchema).array() })['~standard'],
  },
  response: { '~standard': type(CatalogDataPriceUpdateResultInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsCostDeleteHandler = defineHandler({
  json: { '~standard': type({ skus: 'string[]' })['~standard'] },
  response: { '~standard': type('boolean').describe('Will return True if deleted.')['~standard'] },
})

export const postV1ProductsCostInformationHandler = defineHandler({
  json: { '~standard': type({ skus: 'string[]' })['~standard'] },
  response: { '~standard': type(CatalogDataCostInterfaceSchema).array()['~standard'] },
})

export const deleteV1ProductsDownloadableLinksSamplesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteV1ProductsDownloadableLinksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ProductsLinksTypesHandler = defineHandler({
  response: { '~standard': type(CatalogDataProductLinkTypeInterfaceSchema).array()['~standard'] },
})

export const getV1ProductsLinksTypeAttributesHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  response: {
    '~standard': type(CatalogDataProductLinkAttributeInterfaceSchema).array()['~standard'],
  },
})

export const getV1ProductsMediaTypesAttributeSetNameHandler = defineHandler({
  param: { '~standard': type({ attributeSetName: 'string' })['~standard'] },
  response: {
    '~standard': type(CatalogDataProductAttributeInterfaceSchema)
      .array()
      .describe('list of media attributes')['~standard'],
  },
})

export const postV1ProductsOptionsHandler = defineHandler({
  json: {
    '~standard': type({ option: CatalogDataProductCustomOptionInterfaceSchema })['~standard'],
  },
  response: { '~standard': CatalogDataProductCustomOptionInterfaceSchema['~standard'] },
})

export const getV1ProductsOptionsTypesHandler = defineHandler({
  response: {
    '~standard': type(CatalogDataProductCustomOptionTypeInterfaceSchema).array()['~standard'],
  },
})

export const putV1ProductsOptionsOptionIdHandler = defineHandler({
  param: { '~standard': type({ optionId: 'string' })['~standard'] },
  json: {
    '~standard': type({ option: CatalogDataProductCustomOptionInterfaceSchema })['~standard'],
  },
  response: { '~standard': CatalogDataProductCustomOptionInterfaceSchema['~standard'] },
})

export const postV1ProductsSpecialPriceHandler = defineHandler({
  json: {
    '~standard': type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() })[
      '~standard'
    ],
  },
  response: { '~standard': type(CatalogDataPriceUpdateResultInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsSpecialPriceDeleteHandler = defineHandler({
  json: {
    '~standard': type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() })[
      '~standard'
    ],
  },
  response: { '~standard': type(CatalogDataPriceUpdateResultInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsSpecialPriceInformationHandler = defineHandler({
  json: { '~standard': type({ skus: 'string[]' })['~standard'] },
  response: { '~standard': type(CatalogDataSpecialPriceInterfaceSchema).array()['~standard'] },
})

export const putV1ProductsTierPricesHandler = defineHandler({
  json: {
    '~standard': type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })['~standard'],
  },
  response: { '~standard': type(CatalogDataPriceUpdateResultInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsTierPricesHandler = defineHandler({
  json: {
    '~standard': type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })['~standard'],
  },
  response: { '~standard': type(CatalogDataPriceUpdateResultInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsTierPricesDeleteHandler = defineHandler({
  json: {
    '~standard': type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })['~standard'],
  },
  response: { '~standard': type(CatalogDataPriceUpdateResultInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsTierPricesInformationHandler = defineHandler({
  json: { '~standard': type({ skus: 'string[]' })['~standard'] },
  response: { '~standard': type(CatalogDataTierPriceInterfaceSchema).array()['~standard'] },
})

export const getV1ProductsTypesHandler = defineHandler({
  response: { '~standard': type(CatalogDataProductTypeInterfaceSchema).array()['~standard'] },
})

export const putV1ProductsProductSkuStockItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ productSku: 'string', itemId: 'string' })['~standard'] },
  json: {
    '~standard': type({ stockItem: CatalogInventoryDataStockItemInterfaceSchema })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1ProductsSkuHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'editMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'storeId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'forceReload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CatalogDataProductInterfaceSchema['~standard'] },
})

export const putV1ProductsSkuHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  json: {
    '~standard': type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' })[
      '~standard'
    ],
  },
  response: { '~standard': CatalogDataProductInterfaceSchema['~standard'] },
})

export const deleteV1ProductsSkuHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  response: { '~standard': type('boolean').describe('Will returned True if deleted')['~standard'] },
})

export const getV1ProductsSkuDownloadableLinksHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  response: { '~standard': type(DownloadableDataLinkInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsSkuDownloadableLinksHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'isGlobalScopeContent?': 'boolean',
      link: DownloadableDataLinkInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1ProductsSkuDownloadableLinksSamplesHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  response: { '~standard': type(DownloadableDataSampleInterfaceSchema).array()['~standard'] },
})

export const postV1ProductsSkuDownloadableLinksSamplesHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'isGlobalScopeContent?': 'boolean',
      sample: DownloadableDataSampleInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const putV1ProductsSkuDownloadableLinksSamplesIdHandler = defineHandler({
  param: { '~standard': type({ sku: 'string', id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'isGlobalScopeContent?': 'boolean',
      sample: DownloadableDataSampleInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const putV1ProductsSkuDownloadableLinksIdHandler = defineHandler({
  param: { '~standard': type({ sku: 'string', id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'isGlobalScopeContent?': 'boolean',
      link: DownloadableDataLinkInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1ProductsSkuGroupPricesCustomerGroupIdTiersHandler = defineHandler({
  param: { '~standard': type({ sku: 'string', customerGroupId: 'string' })['~standard'] },
  response: { '~standard': type(CatalogDataProductTierPriceInterfaceSchema).array()['~standard'] },
})

export const deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      customerGroupId: 'string',
      qty: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePriceHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      customerGroupId: 'string',
      price: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      qty: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1ProductsSkuLinksHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  json: { '~standard': type({ entity: CatalogDataProductLinkInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1ProductsSkuLinksHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  json: {
    '~standard': type({ items: type(CatalogDataProductLinkInterfaceSchema).array() })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ProductsSkuLinksTypeHandler = defineHandler({
  param: { '~standard': type({ sku: 'string', type: 'string' })['~standard'] },
  response: { '~standard': type(CatalogDataProductLinkInterfaceSchema).array()['~standard'] },
})

export const deleteV1ProductsSkuLinksTypeLinkedProductSkuHandler = defineHandler({
  param: {
    '~standard': type({ sku: 'string', type: 'string', linkedProductSku: 'string' })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ProductsSkuMediaHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  response: {
    '~standard': type(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema).array()[
      '~standard'
    ],
  },
})

export const postV1ProductsSkuMediaHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  json: {
    '~standard': type({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type('number.integer').describe('gallery entry ID')['~standard'] },
})

export const getV1ProductsSkuMediaEntryIdHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      entryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema['~standard'],
  },
})

export const putV1ProductsSkuMediaEntryIdHandler = defineHandler({
  param: { '~standard': type({ sku: 'string', entryId: 'string' })['~standard'] },
  json: {
    '~standard': type({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteV1ProductsSkuMediaEntryIdHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      entryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ProductsSkuOptionsHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  response: {
    '~standard': type(CatalogDataProductCustomOptionInterfaceSchema).array()['~standard'],
  },
})

export const getV1ProductsSkuOptionsOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      optionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CatalogDataProductCustomOptionInterfaceSchema['~standard'] },
})

export const deleteV1ProductsSkuOptionsOptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      optionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1ProductsSkuWebsitesHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  json: {
    '~standard': type({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema })[
      '~standard'
    ],
  },
  response: {
    '~standard': type('boolean').describe(
      'will returned True if website successfully assigned to product',
    )['~standard'],
  },
})

export const postV1ProductsSkuWebsitesHandler = defineHandler({
  param: { '~standard': type({ sku: 'string' })['~standard'] },
  json: {
    '~standard': type({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema })[
      '~standard'
    ],
  },
  response: {
    '~standard': type('boolean').describe(
      'will returned True if website successfully assigned to product',
    )['~standard'],
  },
})

export const deleteV1ProductsSkuWebsitesWebsiteIdHandler = defineHandler({
  param: {
    '~standard': type({
      sku: 'string',
      websiteId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type('boolean').describe(
      'will returned True if website successfully unassigned from product',
    )['~standard'],
  },
})

export const postV1RequisitionListsHandler = defineHandler({
  json: {
    '~standard': type({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': RequisitionListDataRequisitionListInterfaceSchema['~standard'] },
})

export const getV1ReturnsHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RmaDataRmaSearchResultInterfaceSchema['~standard'] },
})

export const postV1ReturnsHandler = defineHandler({
  json: { '~standard': type({ rmaDataObject: RmaDataRmaInterfaceSchema })['~standard'] },
  response: { '~standard': RmaDataRmaInterfaceSchema['~standard'] },
})

export const getV1ReturnsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RmaDataRmaInterfaceSchema['~standard'] },
})

export const putV1ReturnsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ rmaDataObject: RmaDataRmaInterfaceSchema })['~standard'] },
  response: { '~standard': RmaDataRmaInterfaceSchema['~standard'] },
})

export const deleteV1ReturnsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ rmaDataObject: RmaDataRmaInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ReturnsIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RmaDataCommentSearchResultInterfaceSchema['~standard'] },
})

export const postV1ReturnsIdCommentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ data: RmaDataCommentInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ReturnsIdLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getV1ReturnsIdTrackingNumbersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RmaDataTrackSearchResultInterfaceSchema['~standard'] },
})

export const postV1ReturnsIdTrackingNumbersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ track: RmaDataTrackInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteV1ReturnsIdTrackingNumbersTrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      trackId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ReturnsAttributeMetadataHandler = defineHandler({
  response: {
    '~standard': type(CustomerDataAttributeMetadataInterfaceSchema).array()['~standard'],
  },
})

export const getV1ReturnsAttributeMetadataCustomHandler = defineHandler({
  query: { '~standard': type({ 'dataObjectClassName?': 'string' })['~standard'] },
  response: { '~standard': type(FrameworkMetadataObjectInterfaceSchema).array()['~standard'] },
})

export const getV1ReturnsAttributeMetadataFormFormCodeHandler = defineHandler({
  param: { '~standard': type({ formCode: 'string' })['~standard'] },
  response: {
    '~standard': type(CustomerDataAttributeMetadataInterfaceSchema).array()['~standard'],
  },
})

export const getV1ReturnsAttributeMetadataAttributeCodeHandler = defineHandler({
  param: { '~standard': type({ attributeCode: 'string' })['~standard'] },
  response: { '~standard': CustomerDataAttributeMetadataInterfaceSchema['~standard'] },
})

export const postV1RewardMineUseRewardHandler = defineHandler({
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1SalesRulesHandler = defineHandler({
  json: { '~standard': type({ rule: SalesRuleDataRuleInterfaceSchema })['~standard'] },
  response: { '~standard': SalesRuleDataRuleInterfaceSchema['~standard'] },
})

export const getV1SalesRulesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesRuleDataRuleSearchResultInterfaceSchema['~standard'] },
})

export const getV1SalesRulesRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      ruleId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesRuleDataRuleInterfaceSchema['~standard'] },
})

export const putV1SalesRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ ruleId: 'string' })['~standard'] },
  json: { '~standard': type({ rule: SalesRuleDataRuleInterfaceSchema })['~standard'] },
  response: { '~standard': SalesRuleDataRuleInterfaceSchema['~standard'] },
})

export const deleteV1SalesRulesRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      ruleId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const getV1SearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[requestName]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FrameworkSearchSearchResultInterfaceSchema['~standard'] },
})

export const postV1SharedCatalogHandler = defineHandler({
  json: {
    '~standard': type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getV1SharedCatalogIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SharedCatalogDataSearchResultsInterfaceSchema['~standard'] },
})

export const putV1SharedCatalogIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })[
      '~standard'
    ],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const postV1SharedCatalogIdAssignCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ categories: type(CatalogDataCategoryInterfaceSchema).array() })[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const postV1SharedCatalogIdAssignProductsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ products: type(CatalogDataProductInterfaceSchema).array() })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const getV1SharedCatalogIdCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('number.integer[]')['~standard'] },
})

export const getV1SharedCatalogIdProductsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const postV1SharedCatalogIdUnassignCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ categories: type(CatalogDataCategoryInterfaceSchema).array() })[
      '~standard'
    ],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const postV1SharedCatalogIdUnassignProductsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ products: type(CatalogDataProductInterfaceSchema).array() })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const getV1SharedCatalogSharedCatalogIdHandler = defineHandler({
  param: {
    '~standard': type({
      sharedCatalogId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SharedCatalogDataSharedCatalogInterfaceSchema['~standard'] },
})

export const deleteV1SharedCatalogSharedCatalogIdHandler = defineHandler({
  param: {
    '~standard': type({
      sharedCatalogId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean').describe('true on success')['~standard'] },
})

export const postV1SharedCatalogSharedCatalogIdAssignCompaniesHandler = defineHandler({
  param: {
    '~standard': type({
      sharedCatalogId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ companies: type(CompanyDataCompanyInterfaceSchema).array() })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1SharedCatalogSharedCatalogIdCompaniesHandler = defineHandler({
  param: {
    '~standard': type({
      sharedCatalogId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postV1SharedCatalogSharedCatalogIdUnassignCompaniesHandler = defineHandler({
  param: {
    '~standard': type({
      sharedCatalogId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ companies: type(CompanyDataCompanyInterfaceSchema).array() })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postV1ShipmentIndexHandler = defineHandler({
  json: { '~standard': type({ entity: SalesDataShipmentInterfaceSchema })['~standard'] },
  response: { '~standard': SalesDataShipmentInterfaceSchema['~standard'] },
})

export const postV1ShipmentTrackHandler = defineHandler({
  json: { '~standard': type({ entity: SalesDataShipmentTrackInterfaceSchema })['~standard'] },
  response: { '~standard': SalesDataShipmentTrackInterfaceSchema['~standard'] },
})

export const deleteV1ShipmentTrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ShipmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataShipmentInterfaceSchema['~standard'] },
})

export const getV1ShipmentIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataShipmentCommentSearchResultInterfaceSchema['~standard'] },
})

export const postV1ShipmentIdCommentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ entity: SalesDataShipmentCommentInterfaceSchema })['~standard'] },
  response: { '~standard': SalesDataShipmentCommentInterfaceSchema['~standard'] },
})

export const postV1ShipmentIdEmailsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1ShipmentIdLabelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string').describe('Shipment label.')['~standard'] },
})

export const getV1ShipmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataShipmentSearchResultInterfaceSchema['~standard'] },
})

export const getV1StockItemsLowStockIndexHandler = defineHandler({
  query: {
    '~standard': type({
      scopeId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      qty: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CatalogInventoryDataStockItemCollectionInterfaceSchema['~standard'] },
})

export const getV1StockItemsProductSkuHandler = defineHandler({
  param: { '~standard': type({ productSku: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'scopeId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CatalogInventoryDataStockItemInterfaceSchema['~standard'] },
})

export const getV1StockStatusesProductSkuHandler = defineHandler({
  param: { '~standard': type({ productSku: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'scopeId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CatalogInventoryDataStockStatusInterfaceSchema['~standard'] },
})

export const getV1StoreStoreConfigsHandler = defineHandler({
  query: {
    '~standard': type({
      'storeCodes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(StoreDataStoreConfigInterfaceSchema).array()['~standard'] },
})

export const getV1StoreStoreGroupsHandler = defineHandler({
  response: { '~standard': type(StoreDataGroupInterfaceSchema).array()['~standard'] },
})

export const getV1StoreStoreViewsHandler = defineHandler({
  response: { '~standard': type(StoreDataStoreInterfaceSchema).array()['~standard'] },
})

export const getV1StoreWebsitesHandler = defineHandler({
  response: { '~standard': type(StoreDataWebsiteInterfaceSchema).array()['~standard'] },
})

export const postV1TaxClassesHandler = defineHandler({
  json: { '~standard': type({ taxClass: TaxDataTaxClassInterfaceSchema })['~standard'] },
  response: {
    '~standard': type('string').describe('id for the newly created Tax class')['~standard'],
  },
})

export const getV1TaxClassesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TaxDataTaxClassSearchResultsInterfaceSchema['~standard'] },
})

export const putV1TaxClassesClassIdHandler = defineHandler({
  param: { '~standard': type({ classId: 'string' })['~standard'] },
  json: { '~standard': type({ taxClass: TaxDataTaxClassInterfaceSchema })['~standard'] },
  response: {
    '~standard': type('string').describe('id for the newly created Tax class')['~standard'],
  },
})

export const getV1TaxClassesTaxClassIdHandler = defineHandler({
  param: {
    '~standard': type({
      taxClassId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TaxDataTaxClassInterfaceSchema['~standard'] },
})

export const deleteV1TaxClassesTaxClassIdHandler = defineHandler({
  param: {
    '~standard': type({
      taxClassId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type('boolean').describe('True if the tax class was deleted, false otherwise')[
      '~standard'
    ],
  },
})

export const putV1TaxRatesHandler = defineHandler({
  json: { '~standard': type({ taxRate: TaxDataTaxRateInterfaceSchema })['~standard'] },
  response: { '~standard': TaxDataTaxRateInterfaceSchema['~standard'] },
})

export const postV1TaxRatesHandler = defineHandler({
  json: { '~standard': type({ taxRate: TaxDataTaxRateInterfaceSchema })['~standard'] },
  response: { '~standard': TaxDataTaxRateInterfaceSchema['~standard'] },
})

export const getV1TaxRatesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TaxDataTaxRateSearchResultsInterfaceSchema['~standard'] },
})

export const getV1TaxRatesRateIdHandler = defineHandler({
  param: {
    '~standard': type({
      rateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TaxDataTaxRateInterfaceSchema['~standard'] },
})

export const deleteV1TaxRatesRateIdHandler = defineHandler({
  param: {
    '~standard': type({
      rateId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const putV1TaxRulesHandler = defineHandler({
  json: { '~standard': type({ rule: TaxDataTaxRuleInterfaceSchema })['~standard'] },
  response: { '~standard': TaxDataTaxRuleInterfaceSchema['~standard'] },
})

export const postV1TaxRulesHandler = defineHandler({
  json: { '~standard': type({ rule: TaxDataTaxRuleInterfaceSchema })['~standard'] },
  response: { '~standard': TaxDataTaxRuleInterfaceSchema['~standard'] },
})

export const getV1TaxRulesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TaxDataTaxRuleSearchResultsInterfaceSchema['~standard'] },
})

export const getV1TaxRulesRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      ruleId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TaxDataTaxRuleInterfaceSchema['~standard'] },
})

export const deleteV1TaxRulesRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      ruleId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getV1TeamIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CompanyDataTeamSearchResultsInterfaceSchema['~standard'] },
})

export const postV1TeamCompanyIdHandler = defineHandler({
  param: {
    '~standard': type({
      companyId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ team: CompanyDataTeamInterfaceSchema })['~standard'] },
})

export const getV1TeamTeamIdHandler = defineHandler({
  param: {
    '~standard': type({
      teamId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CompanyDataTeamInterfaceSchema['~standard'] },
})

export const putV1TeamTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': type({ team: CompanyDataTeamInterfaceSchema })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const deleteV1TeamTeamIdHandler = defineHandler({
  param: {
    '~standard': type({
      teamId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const putV1TemandoRmaRmaIdShipmentsHandler = defineHandler({
  param: {
    '~standard': type({
      rmaId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ returnShipmentIds: 'string[]' })['~standard'] },
  response: {
    '~standard': type('number.integer').describe('Number of successfully assigned shipment IDs.')[
      '~standard'
    ],
  },
})

export const getV1TransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
      'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
      'searchCriteria[sortOrders][0][field]?': 'string',
      'searchCriteria[sortOrders][0][direction]?': 'string',
      'searchCriteria[pageSize]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchCriteria[currentPage]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataTransactionSearchResultInterfaceSchema['~standard'] },
})

export const getV1TransactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SalesDataTransactionInterfaceSchema['~standard'] },
})

export const postV1WorldpayGuestCartsCartIdPaymentInformationHandler = defineHandler({
  param: { '~standard': type({ cartId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'billingAddress?': QuoteDataAddressInterfaceSchema,
      email: 'string',
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    })['~standard'],
  },
  response: { '~standard': type('number.integer').describe('Order ID.')['~standard'] },
})
