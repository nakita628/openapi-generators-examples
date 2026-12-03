import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AnalyticsDataLinkInterfaceSchema = type({
  initialization_vector: 'string',
  url: 'string',
})
  .describe(
    'Interface LinkInterface Represents link with collected data and initialized vector for decryption.',
  )
  .configure({ ref: 'analytics-data-link-interface' })

export type AnalyticsDataLinkInterface = typeof AnalyticsDataLinkInterfaceSchema.infer

export const AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\BulkSummaryInterface',
  )
  .configure({ ref: 'asynchronous-operations-data-bulk-summary-extension-interface' })

export type AsynchronousOperationsDataBulkSummaryExtensionInterface =
  typeof AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema.infer

export const AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema = type({
  error_code: type('number.integer').describe('Error code'),
  id: type('number.integer').describe('Id'),
  result_message: type('string').describe('Result message'),
  status: type('number.integer').describe('Operation status'),
})
  .describe(
    "Getter Class OperationsStatusInterface Instead of OperationInterface this class don't provide all operation data and not responsive to set any data, just to get operation data without serialized_data and result_serialized_data",
  )
  .configure({ ref: 'asynchronous-operations-data-summary-operation-status-interface' })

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
})
  .describe(
    'Interface BulkStatusInterface Bulk summary data with list of operations items summary data.',
  )
  .configure({ ref: 'asynchronous-operations-data-bulk-operations-status-interface' })

export type AsynchronousOperationsDataBulkOperationsStatusInterface =
  typeof AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema.infer

export const AsynchronousOperationsDataOperationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\OperationInterface',
  )
  .configure({ ref: 'asynchronous-operations-data-operation-extension-interface' })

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
})
  .describe('')
  .configure({ ref: 'asynchronous-operations-data-detailed-operation-status-interface' })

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
})
  .describe(
    'Interface BulkStatusInterface Bulk summary data with list of operations items full data.',
  )
  .configure({ ref: 'asynchronous-operations-data-detailed-bulk-operations-status-interface' })

export type AsynchronousOperationsDataDetailedBulkOperationsStatusInterface =
  typeof AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema.infer

export const BundleDataBundleOptionExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\BundleOptionInterface')
  .configure({ ref: 'bundle-data-bundle-option-extension-interface' })

export type BundleDataBundleOptionExtensionInterface =
  typeof BundleDataBundleOptionExtensionInterfaceSchema.infer

export const BundleDataBundleOptionInterfaceSchema = type({
  'extension_attributes?': BundleDataBundleOptionExtensionInterfaceSchema,
  option_id: type('number.integer').describe('Bundle option id.'),
  option_qty: type('number.integer').describe('Bundle option quantity.'),
  option_selections: type('number.integer[]').describe('Bundle option selection ids.'),
})
  .describe('Interface BundleOptionInterface')
  .configure({ ref: 'bundle-data-bundle-option-interface' })

export type BundleDataBundleOptionInterface = typeof BundleDataBundleOptionInterfaceSchema.infer

export const BundleDataLinkExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\LinkInterface')
  .configure({ ref: 'bundle-data-link-extension-interface' })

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
})
  .describe('Interface LinkInterface')
  .configure({ ref: 'bundle-data-link-interface' })

export type BundleDataLinkInterface = typeof BundleDataLinkInterfaceSchema.infer

export const BundleDataOptionExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionInterface')
  .configure({ ref: 'bundle-data-option-extension-interface' })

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
})
  .describe('Interface OptionInterface')
  .configure({ ref: 'bundle-data-option-interface' })

export type BundleDataOptionInterface = typeof BundleDataOptionInterfaceSchema.infer

export const BundleDataOptionTypeExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionTypeInterface')
  .configure({ ref: 'bundle-data-option-type-extension-interface' })

export type BundleDataOptionTypeExtensionInterface =
  typeof BundleDataOptionTypeExtensionInterfaceSchema.infer

export const BundleDataOptionTypeInterfaceSchema = type({
  code: type('string').describe('Type code'),
  'extension_attributes?': BundleDataOptionTypeExtensionInterfaceSchema,
  label: type('string').describe('Type label'),
})
  .describe('Interface OptionTypeInterface')
  .configure({ ref: 'bundle-data-option-type-interface' })

export type BundleDataOptionTypeInterface = typeof BundleDataOptionTypeInterfaceSchema.infer

export const CatalogDataBasePriceExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\BasePriceInterface')
  .configure({ ref: 'catalog-data-base-price-extension-interface' })

export type CatalogDataBasePriceExtensionInterface =
  typeof CatalogDataBasePriceExtensionInterfaceSchema.infer

export const CatalogDataBasePriceInterfaceSchema = type({
  'extension_attributes?': CatalogDataBasePriceExtensionInterfaceSchema,
  price: type('number').describe('Price.'),
  sku: type('string').describe('SKU.'),
  store_id: type('number.integer').describe('Store id.'),
})
  .describe('Price interface.')
  .configure({ ref: 'catalog-data-base-price-interface' })

export type CatalogDataBasePriceInterface = typeof CatalogDataBasePriceInterfaceSchema.infer

export const FrameworkAttributeInterfaceSchema = type({
  attribute_code: type('string').describe('Attribute code'),
  value: type('string').describe('Attribute value'),
})
  .describe('Interface for custom attribute value.')
  .configure({ ref: 'framework-attribute-interface' })

export type FrameworkAttributeInterface = typeof FrameworkAttributeInterfaceSchema.infer

export const CatalogDataEavAttributeExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\EavAttributeInterface',
  )
  .configure({ ref: 'catalog-data-eav-attribute-extension-interface' })

export type CatalogDataEavAttributeExtensionInterface =
  typeof CatalogDataEavAttributeExtensionInterfaceSchema.infer

export const EavDataAttributeFrontendLabelInterfaceSchema = type({
  'label?': type('string').describe('Option label'),
  'store_id?': type('number.integer').describe('Store id'),
})
  .describe('Interface AttributeFrontendLabelInterface')
  .configure({ ref: 'eav-data-attribute-frontend-label-interface' })

export type EavDataAttributeFrontendLabelInterface =
  typeof EavDataAttributeFrontendLabelInterfaceSchema.infer

export const EavDataAttributeOptionLabelInterfaceSchema = type({
  'label?': type('string').describe('Option label'),
  'store_id?': type('number.integer').describe('Store id'),
})
  .describe('Interface AttributeOptionLabelInterface')
  .configure({ ref: 'eav-data-attribute-option-label-interface' })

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
})
  .describe('Created from:')
  .configure({ ref: 'eav-data-attribute-option-interface' })

export type EavDataAttributeOptionInterface = typeof EavDataAttributeOptionInterfaceSchema.infer

export const EavDataAttributeValidationRuleInterfaceSchema = type({
  key: type('string').describe('Object key'),
  value: type('string').describe('Object value'),
})
  .describe('Interface AttributeValidationRuleInterface')
  .configure({ ref: 'eav-data-attribute-validation-rule-interface' })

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
})
  .describe('')
  .configure({ ref: 'catalog-data-category-attribute-interface' })

export type CatalogDataCategoryAttributeInterface =
  typeof CatalogDataCategoryAttributeInterfaceSchema.infer

export const FrameworkFilterSchema = type({
  'condition_type?': type('string').describe('Condition type'),
  field: type('string').describe('Field'),
  value: type('string').describe('Value'),
})
  .describe('Filter which can be used by any methods from service layer.')
  .configure({ ref: 'framework-filter' })

export type FrameworkFilter = typeof FrameworkFilterSchema.infer

export const FrameworkSearchFilterGroupSchema = type({
  'filters?': type(FrameworkFilterSchema).array().describe('A list of filters in this group'),
})
  .describe('Groups two or more filters together using a logical OR')
  .configure({ ref: 'framework-search-filter-group' })

export type FrameworkSearchFilterGroup = typeof FrameworkSearchFilterGroupSchema.infer

export const FrameworkSortOrderSchema = type({
  direction: type('string').describe('Sorting direction.'),
  field: type('string').describe('Sorting field.'),
})
  .describe('Data object for sort order.')
  .configure({ ref: 'framework-sort-order' })

export type FrameworkSortOrder = typeof FrameworkSortOrderSchema.infer

export const FrameworkSearchCriteriaInterfaceSchema = type({
  'current_page?': type('number.integer').describe('Current page.'),
  filter_groups: type(FrameworkSearchFilterGroupSchema)
    .array()
    .describe('A list of filter groups.'),
  'page_size?': type('number.integer').describe('Page size.'),
  'sort_orders?': type(FrameworkSortOrderSchema).array().describe('Sort order.'),
})
  .describe('Search criteria interface.')
  .configure({ ref: 'framework-search-criteria-interface' })

export type FrameworkSearchCriteriaInterface = typeof FrameworkSearchCriteriaInterfaceSchema.infer

export const CatalogDataCategoryAttributeSearchResultsInterfaceSchema = type({
  items: type(CatalogDataCategoryAttributeInterfaceSchema).array().describe('Attributes list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('')
  .configure({ ref: 'catalog-data-category-attribute-search-results-interface' })

export type CatalogDataCategoryAttributeSearchResultsInterface =
  typeof CatalogDataCategoryAttributeSearchResultsInterfaceSchema.infer

export const CatalogDataCategoryExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryInterface')
  .configure({ ref: 'catalog-data-category-extension-interface' })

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
})
  .describe('')
  .configure({ ref: 'catalog-data-category-interface' })

export type CatalogDataCategoryInterface = typeof CatalogDataCategoryInterfaceSchema.infer

export const CatalogDataCategoryLinkExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryLinkInterface',
  )
  .configure({ ref: 'catalog-data-category-link-extension-interface' })

export type CatalogDataCategoryLinkExtensionInterface =
  typeof CatalogDataCategoryLinkExtensionInterfaceSchema.infer

export const CatalogDataCategoryLinkInterfaceSchema = type({
  category_id: type('string').describe('Category id'),
  'extension_attributes?': CatalogDataCategoryLinkExtensionInterfaceSchema,
  'position?': 'number.integer',
})
  .describe('')
  .configure({ ref: 'catalog-data-category-link-interface' })

export type CatalogDataCategoryLinkInterface = typeof CatalogDataCategoryLinkInterfaceSchema.infer

export const CatalogDataCategoryProductLinkExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryProductLinkInterface',
  )
  .configure({ ref: 'catalog-data-category-product-link-extension-interface' })

export type CatalogDataCategoryProductLinkExtensionInterface =
  typeof CatalogDataCategoryProductLinkExtensionInterfaceSchema.infer

export const CatalogDataCategoryProductLinkInterfaceSchema = type({
  category_id: type('string').describe('Category id'),
  'extension_attributes?': CatalogDataCategoryProductLinkExtensionInterfaceSchema,
  'position?': 'number.integer',
  'sku?': 'string',
})
  .describe('')
  .configure({ ref: 'catalog-data-category-product-link-interface' })

export type CatalogDataCategoryProductLinkInterface =
  typeof CatalogDataCategoryProductLinkInterfaceSchema.infer

export const CatalogDataCategorySearchResultsInterfaceSchema = type({
  items: type(CatalogDataCategoryInterfaceSchema).array().describe('Categories'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('')
  .configure({ ref: 'catalog-data-category-search-results-interface' })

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
})
  .export()
  .CatalogDataCategoryTreeInterfaceSchema.configure({ ref: 'catalog-data-category-tree-interface' })

export type CatalogDataCategoryTreeInterface = typeof CatalogDataCategoryTreeInterfaceSchema.infer

export const CatalogDataCostExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CostInterface')
  .configure({ ref: 'catalog-data-cost-extension-interface' })

export type CatalogDataCostExtensionInterface = typeof CatalogDataCostExtensionInterfaceSchema.infer

export const CatalogDataCostInterfaceSchema = type({
  cost: type('number').describe('Cost value.'),
  'extension_attributes?': CatalogDataCostExtensionInterfaceSchema,
  sku: type('string').describe('SKU.'),
  store_id: type('number.integer').describe('Store id.'),
})
  .describe('Cost interface.')
  .configure({ ref: 'catalog-data-cost-interface' })

export type CatalogDataCostInterface = typeof CatalogDataCostInterfaceSchema.infer

export const FrameworkDataImageContentInterfaceSchema = type({
  base64_encoded_data: type('string').describe('Media data (base64 encoded content)'),
  name: type('string').describe('Image name'),
  type: type('string').describe('MIME type'),
})
  .describe('Image Content data interface')
  .configure({ ref: 'framework-data-image-content-interface' })

export type FrameworkDataImageContentInterface =
  typeof FrameworkDataImageContentInterfaceSchema.infer

export const CatalogDataCustomOptionExtensionInterfaceSchema = type({
  'file_info?': FrameworkDataImageContentInterfaceSchema,
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CustomOptionInterface',
  )
  .configure({ ref: 'catalog-data-custom-option-extension-interface' })

export type CatalogDataCustomOptionExtensionInterface =
  typeof CatalogDataCustomOptionExtensionInterfaceSchema.infer

export const CatalogDataCustomOptionInterfaceSchema = type({
  'extension_attributes?': CatalogDataCustomOptionExtensionInterfaceSchema,
  option_id: type('string').describe('Option id'),
  option_value: type('string').describe('Option value'),
})
  .describe('Interface CustomOptionInterface')
  .configure({ ref: 'catalog-data-custom-option-interface' })

export type CatalogDataCustomOptionInterface = typeof CatalogDataCustomOptionInterfaceSchema.infer

export const CatalogDataPriceUpdateResultExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface',
  )
  .configure({ ref: 'catalog-data-price-update-result-extension-interface' })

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
})
  .describe('Interface returned in case of incorrect price passed to efficient price API.')
  .configure({ ref: 'catalog-data-price-update-result-interface' })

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
})
  .describe('')
  .configure({ ref: 'catalog-data-product-attribute-interface' })

export type CatalogDataProductAttributeInterface =
  typeof CatalogDataProductAttributeInterfaceSchema.infer

export const FrameworkDataVideoContentInterfaceSchema = type({
  media_type: type('string').describe('MIME type'),
  video_description: type('string').describe('Video Description'),
  video_metadata: type('string').describe('Metadata'),
  video_provider: type('string').describe('Provider'),
  video_title: type('string').describe('Title'),
  video_url: type('string').describe('Video URL'),
})
  .describe('Video Content data interface')
  .configure({ ref: 'framework-data-video-content-interface' })

export type FrameworkDataVideoContentInterface =
  typeof FrameworkDataVideoContentInterfaceSchema.infer

export const CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema = type({
  'video_content?': FrameworkDataVideoContentInterfaceSchema,
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeMediaGalleryEntryInterface',
  )
  .configure({ ref: 'catalog-data-product-attribute-media-gallery-entry-extension-interface' })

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
})
  .describe('')
  .configure({ ref: 'catalog-data-product-attribute-media-gallery-entry-interface' })

export type CatalogDataProductAttributeMediaGalleryEntryInterface =
  typeof CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema.infer

export const CatalogDataProductAttributeSearchResultsInterfaceSchema = type({
  items: type(CatalogDataProductAttributeInterfaceSchema).array().describe('Attributes list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('')
  .configure({ ref: 'catalog-data-product-attribute-search-results-interface' })

export type CatalogDataProductAttributeSearchResultsInterface =
  typeof CatalogDataProductAttributeSearchResultsInterfaceSchema.infer

export const CatalogDataProductAttributeTypeExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeTypeInterface',
  )
  .configure({ ref: 'catalog-data-product-attribute-type-extension-interface' })

export type CatalogDataProductAttributeTypeExtensionInterface =
  typeof CatalogDataProductAttributeTypeExtensionInterfaceSchema.infer

export const CatalogDataProductAttributeTypeInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductAttributeTypeExtensionInterfaceSchema,
  label: type('string').describe('Type label'),
  value: type('string').describe('Value'),
})
  .describe('')
  .configure({ ref: 'catalog-data-product-attribute-type-interface' })

export type CatalogDataProductAttributeTypeInterface =
  typeof CatalogDataProductAttributeTypeInterfaceSchema.infer

export const CatalogDataProductCustomOptionExtensionInterfaceSchema = type({
  'vertex_flex_field?': 'string',
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionInterface',
  )
  .configure({ ref: 'catalog-data-product-custom-option-extension-interface' })

export type CatalogDataProductCustomOptionExtensionInterface =
  typeof CatalogDataProductCustomOptionExtensionInterfaceSchema.infer

export const CatalogDataProductCustomOptionValuesInterfaceSchema = type({
  'option_type_id?': type('number.integer').describe('Option type id'),
  price: type('number').describe('Price'),
  price_type: type('string').describe('Price type'),
  'sku?': type('string').describe('Sku'),
  sort_order: type('number.integer').describe('Sort order'),
  title: type('string').describe('Option title'),
})
  .describe('')
  .configure({ ref: 'catalog-data-product-custom-option-values-interface' })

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
})
  .describe('')
  .configure({ ref: 'catalog-data-product-custom-option-interface' })

export type CatalogDataProductCustomOptionInterface =
  typeof CatalogDataProductCustomOptionInterfaceSchema.infer

export const CatalogDataProductCustomOptionTypeExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionTypeInterface',
  )
  .configure({ ref: 'catalog-data-product-custom-option-type-extension-interface' })

export type CatalogDataProductCustomOptionTypeExtensionInterface =
  typeof CatalogDataProductCustomOptionTypeExtensionInterfaceSchema.infer

export const CatalogDataProductCustomOptionTypeInterfaceSchema = type({
  code: type('string').describe('Option type code'),
  'extension_attributes?': CatalogDataProductCustomOptionTypeExtensionInterfaceSchema,
  group: type('string').describe('Option type group'),
  label: type('string').describe('Option type label'),
})
  .describe('')
  .configure({ ref: 'catalog-data-product-custom-option-type-interface' })

export type CatalogDataProductCustomOptionTypeInterface =
  typeof CatalogDataProductCustomOptionTypeInterfaceSchema.infer

export const ConfigurableProductDataOptionExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionInterface',
  )
  .configure({ ref: 'configurable-product-data-option-extension-interface' })

export type ConfigurableProductDataOptionExtensionInterface =
  typeof ConfigurableProductDataOptionExtensionInterfaceSchema.infer

export const ConfigurableProductDataOptionValueExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionValueInterface',
  )
  .configure({ ref: 'configurable-product-data-option-value-extension-interface' })

export type ConfigurableProductDataOptionValueExtensionInterface =
  typeof ConfigurableProductDataOptionValueExtensionInterfaceSchema.infer

export const ConfigurableProductDataOptionValueInterfaceSchema = type({
  'extension_attributes?': ConfigurableProductDataOptionValueExtensionInterfaceSchema,
  value_index: 'number.integer',
})
  .describe('Interface OptionValueInterface')
  .configure({ ref: 'configurable-product-data-option-value-interface' })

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
})
  .describe('Interface OptionInterface')
  .configure({ ref: 'configurable-product-data-option-interface' })

export type ConfigurableProductDataOptionInterface =
  typeof ConfigurableProductDataOptionInterfaceSchema.infer

export const DownloadableDataLinkExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\LinkInterface')
  .configure({ ref: 'downloadable-data-link-extension-interface' })

export type DownloadableDataLinkExtensionInterface =
  typeof DownloadableDataLinkExtensionInterfaceSchema.infer

export const DownloadableDataFileContentExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\File\\ContentInterface',
  )
  .configure({ ref: 'downloadable-data-file-content-extension-interface' })

export type DownloadableDataFileContentExtensionInterface =
  typeof DownloadableDataFileContentExtensionInterfaceSchema.infer

export const DownloadableDataFileContentInterfaceSchema = type({
  'extension_attributes?': DownloadableDataFileContentExtensionInterfaceSchema,
  file_data: type('string').describe('Data (base64 encoded content)'),
  name: type('string').describe('File name'),
})
  .describe('')
  .configure({ ref: 'downloadable-data-file-content-interface' })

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
})
  .describe('')
  .configure({ ref: 'downloadable-data-link-interface' })

export type DownloadableDataLinkInterface = typeof DownloadableDataLinkInterfaceSchema.infer

export const DownloadableDataSampleExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\SampleInterface')
  .configure({ ref: 'downloadable-data-sample-extension-interface' })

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
})
  .describe('')
  .configure({ ref: 'downloadable-data-sample-interface' })

export type DownloadableDataSampleInterface = typeof DownloadableDataSampleInterfaceSchema.infer

export const GiftCardDataGiftcardAmountExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftcardAmountInterface',
  )
  .configure({ ref: 'gift-card-data-giftcard-amount-extension-interface' })

export type GiftCardDataGiftcardAmountExtensionInterface =
  typeof GiftCardDataGiftcardAmountExtensionInterfaceSchema.infer

export const GiftCardDataGiftcardAmountInterfaceSchema = type({
  attribute_id: 'number.integer',
  'extension_attributes?': GiftCardDataGiftcardAmountExtensionInterfaceSchema,
  value: 'number',
  website_id: 'number.integer',
  website_value: 'number',
})
  .describe(
    'Interface GiftcardAmountInterface: this interface is used to serialize and deserialize EAV attribute giftcard_amounts',
  )
  .configure({ ref: 'gift-card-data-giftcard-amount-interface' })

export type GiftCardDataGiftcardAmountInterface =
  typeof GiftCardDataGiftcardAmountInterfaceSchema.infer

export const CatalogInventoryDataStockItemExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockItemInterface',
  )
  .configure({ ref: 'catalog-inventory-data-stock-item-extension-interface' })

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
})
  .describe('Interface StockItem')
  .configure({ ref: 'catalog-inventory-data-stock-item-interface' })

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
})
  .describe('ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductInterface')
  .configure({ ref: 'catalog-data-product-extension-interface' })

export type CatalogDataProductExtensionInterface =
  typeof CatalogDataProductExtensionInterfaceSchema.infer

export const CatalogDataProductLinkExtensionInterfaceSchema = type({ 'qty?': 'number' })
  .describe('ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkInterface')
  .configure({ ref: 'catalog-data-product-link-extension-interface' })

export type CatalogDataProductLinkExtensionInterface =
  typeof CatalogDataProductLinkExtensionInterfaceSchema.infer

export const CatalogDataProductLinkInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductLinkExtensionInterfaceSchema,
  link_type: type('string').describe('Link type'),
  linked_product_sku: type('string').describe('Linked product sku'),
  linked_product_type: type('string').describe('Linked product type (simple, virtual, etc)'),
  position: type('number.integer').describe('Linked item position'),
  sku: type('string').describe('SKU'),
})
  .describe('')
  .configure({ ref: 'catalog-data-product-link-interface' })

export type CatalogDataProductLinkInterface = typeof CatalogDataProductLinkInterfaceSchema.infer

export const CatalogDataProductTierPriceExtensionInterfaceSchema = type({
  'percentage_value?': 'number',
  'website_id?': 'number.integer',
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTierPriceInterface',
  )
  .configure({ ref: 'catalog-data-product-tier-price-extension-interface' })

export type CatalogDataProductTierPriceExtensionInterface =
  typeof CatalogDataProductTierPriceExtensionInterfaceSchema.infer

export const CatalogDataProductTierPriceInterfaceSchema = type({
  customer_group_id: type('number.integer').describe('Customer group id'),
  'extension_attributes?': CatalogDataProductTierPriceExtensionInterfaceSchema,
  qty: type('number').describe('Tier qty'),
  value: type('number').describe('Price value'),
})
  .describe('')
  .configure({ ref: 'catalog-data-product-tier-price-interface' })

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
})
  .describe('')
  .configure({ ref: 'catalog-data-product-interface' })

export type CatalogDataProductInterface = typeof CatalogDataProductInterfaceSchema.infer

export const CatalogDataProductLinkAttributeExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkAttributeInterface',
  )
  .configure({ ref: 'catalog-data-product-link-attribute-extension-interface' })

export type CatalogDataProductLinkAttributeExtensionInterface =
  typeof CatalogDataProductLinkAttributeExtensionInterfaceSchema.infer

export const CatalogDataProductLinkAttributeInterfaceSchema = type({
  code: type('string').describe('Attribute code'),
  'extension_attributes?': CatalogDataProductLinkAttributeExtensionInterfaceSchema,
  type: type('string').describe('Attribute type'),
})
  .describe('')
  .configure({ ref: 'catalog-data-product-link-attribute-interface' })

export type CatalogDataProductLinkAttributeInterface =
  typeof CatalogDataProductLinkAttributeInterfaceSchema.infer

export const CatalogDataProductLinkTypeExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkTypeInterface',
  )
  .configure({ ref: 'catalog-data-product-link-type-extension-interface' })

export type CatalogDataProductLinkTypeExtensionInterface =
  typeof CatalogDataProductLinkTypeExtensionInterfaceSchema.infer

export const CatalogDataProductLinkTypeInterfaceSchema = type({
  code: type('number.integer').describe('Link type code'),
  'extension_attributes?': CatalogDataProductLinkTypeExtensionInterfaceSchema,
  name: type('string').describe('Link type name'),
})
  .describe('')
  .configure({ ref: 'catalog-data-product-link-type-interface' })

export type CatalogDataProductLinkTypeInterface =
  typeof CatalogDataProductLinkTypeInterfaceSchema.infer

export const ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\ConfigurableItemOptionValueInterface',
  )
  .configure({
    ref: 'configurable-product-data-configurable-item-option-value-extension-interface',
  })

export type ConfigurableProductDataConfigurableItemOptionValueExtensionInterface =
  typeof ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema.infer

export const ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema = type({
  'extension_attributes?':
    ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema,
  option_id: type('string').describe('Option SKU'),
  'option_value?': type('number.integer').describe('Item id'),
})
  .describe('Interface ConfigurableItemOptionValueInterface')
  .configure({ ref: 'configurable-product-data-configurable-item-option-value-interface' })

export type ConfigurableProductDataConfigurableItemOptionValueInterface =
  typeof ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema.infer

export const DownloadableDataDownloadableOptionInterfaceSchema = type({
  downloadable_links: type('number.integer[]').describe('The list of downloadable links'),
})
  .describe('Downloadable Option')
  .configure({ ref: 'downloadable-data-downloadable-option-interface' })

export type DownloadableDataDownloadableOptionInterface =
  typeof DownloadableDataDownloadableOptionInterfaceSchema.infer

export const GiftCardDataGiftCardOptionExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftCardOptionInterface',
  )
  .configure({ ref: 'gift-card-data-gift-card-option-extension-interface' })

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
})
  .describe('Interface GiftCardOptionInterface')
  .configure({ ref: 'gift-card-data-gift-card-option-interface' })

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
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductOptionInterface',
  )
  .configure({ ref: 'catalog-data-product-option-extension-interface' })

export type CatalogDataProductOptionExtensionInterface =
  typeof CatalogDataProductOptionExtensionInterfaceSchema.infer

export const CatalogDataProductOptionInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductOptionExtensionInterfaceSchema,
})
  .describe('Product option interface')
  .configure({ ref: 'catalog-data-product-option-interface' })

export type CatalogDataProductOptionInterface = typeof CatalogDataProductOptionInterfaceSchema.infer

export const CatalogDataProductRenderButtonExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ButtonInterface',
  )
  .configure({ ref: 'catalog-data-product-render-button-extension-interface' })

export type CatalogDataProductRenderButtonExtensionInterface =
  typeof CatalogDataProductRenderButtonExtensionInterfaceSchema.infer

export const CatalogDataProductRenderButtonInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductRenderButtonExtensionInterfaceSchema,
  post_data: type('string').describe('Post data'),
  required_options: type('boolean').describe('Flag whether a product has options or not'),
  url: type('string').describe('Url, needed to add product to cart'),
})
  .describe(
    'Button interface. This interface represents all manner of product buttons: add to cart, add to compare, etc... The buttons describes by this interface should have interaction with backend',
  )
  .configure({ ref: 'catalog-data-product-render-button-interface' })

export type CatalogDataProductRenderButtonInterface =
  typeof CatalogDataProductRenderButtonInterfaceSchema.infer

export const CatalogDataProductRenderExtensionInterfaceSchema = type({
  'review_html?': 'string',
  'wishlist_button?': CatalogDataProductRenderButtonInterfaceSchema,
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRenderInterface',
  )
  .configure({ ref: 'catalog-data-product-render-extension-interface' })

export type CatalogDataProductRenderExtensionInterface =
  typeof CatalogDataProductRenderExtensionInterfaceSchema.infer

export const CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\FormattedPriceInfoInterface',
  )
  .configure({ ref: 'catalog-data-product-render-formatted-price-info-extension-interface' })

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
})
  .describe(
    'Formatted Price interface. Aggregate formatted html with price representations. E.g.: <span class="price">$9.00</span> Consider currency, rounding and html',
  )
  .configure({ ref: 'catalog-data-product-render-formatted-price-info-interface' })

export type CatalogDataProductRenderFormattedPriceInfoInterface =
  typeof CatalogDataProductRenderFormattedPriceInfoInterfaceSchema.infer

export const CatalogDataProductRenderImageExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ImageInterface',
  )
  .configure({ ref: 'catalog-data-product-render-image-extension-interface' })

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
})
  .describe(
    'Product Render image interface. Represents physical characteristics of image, that can be used in product listing or product view',
  )
  .configure({ ref: 'catalog-data-product-render-image-interface' })

export type CatalogDataProductRenderImageInterface =
  typeof CatalogDataProductRenderImageInterfaceSchema.infer

export const MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Msrp\\Api\\Data\\ProductRender\\MsrpPriceInfoInterface',
  )
  .configure({ ref: 'msrp-data-product-render-msrp-price-info-extension-interface' })

export type MsrpDataProductRenderMsrpPriceInfoExtensionInterface =
  typeof MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema.infer

export const MsrpDataProductRenderMsrpPriceInfoInterfaceSchema = type({
  explanation_message: 'string',
  'extension_attributes?': MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema,
  is_applicable: 'string',
  is_shown_price_on_gesture: 'string',
  msrp_message: 'string',
  msrp_price: 'string',
})
  .describe('Price interface.')
  .configure({ ref: 'msrp-data-product-render-msrp-price-info-interface' })

export type MsrpDataProductRenderMsrpPriceInfoInterface =
  typeof MsrpDataProductRenderMsrpPriceInfoInterfaceSchema.infer

export const WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Weee\\Api\\Data\\ProductRender\\WeeeAdjustmentAttributeInterface',
  )
  .configure({ ref: 'weee-data-product-render-weee-adjustment-attribute-extension-interface' })

export type WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterface =
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema.infer

export const WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema = type({
  amount: type('string').describe('Weee attribute amount'),
  amount_excl_tax: type('string').describe('Product amount exclude tax'),
  attribute_code: type('string').describe('Weee attribute code'),
  extension_attributes: WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema,
  tax_amount: type('string').describe('Tax which is calculated to fixed product tax attribute'),
  tax_amount_incl_tax: type('string').describe('Tax amount of weee attribute'),
})
  .describe('List of all weee attributes, their amounts, etc.., that product has')
  .configure({ ref: 'weee-data-product-render-weee-adjustment-attribute-interface' })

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
})
  .export()
  .CatalogDataProductRenderPriceInfoInterfaceSchema.configure({
    ref: 'catalog-data-product-render-price-info-interface',
  })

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
})
  .export()
  .CatalogDataProductRenderPriceInfoExtensionInterfaceSchema.configure({
    ref: 'catalog-data-product-render-price-info-extension-interface',
  })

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
})
  .describe(
    'Represents Data Object which holds enough information to render product This information is put into part as Add To Cart or Add to Compare Data or Price Data',
  )
  .configure({ ref: 'catalog-data-product-render-interface' })

export type CatalogDataProductRenderInterface = typeof CatalogDataProductRenderInterfaceSchema.infer

export const CatalogDataProductRenderSearchResultsInterfaceSchema = type({
  items: type(CatalogDataProductRenderInterfaceSchema)
    .array()
    .describe('List of products rendered information'),
})
  .describe('Dto that holds render information about products')
  .configure({ ref: 'catalog-data-product-render-search-results-interface' })

export type CatalogDataProductRenderSearchResultsInterface =
  typeof CatalogDataProductRenderSearchResultsInterfaceSchema.infer

export const CatalogDataProductSearchResultsInterfaceSchema = type({
  items: type(CatalogDataProductInterfaceSchema).array().describe('Attributes list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('')
  .configure({ ref: 'catalog-data-product-search-results-interface' })

export type CatalogDataProductSearchResultsInterface =
  typeof CatalogDataProductSearchResultsInterfaceSchema.infer

export const CatalogDataProductTypeExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTypeInterface')
  .configure({ ref: 'catalog-data-product-type-extension-interface' })

export type CatalogDataProductTypeExtensionInterface =
  typeof CatalogDataProductTypeExtensionInterfaceSchema.infer

export const CatalogDataProductTypeInterfaceSchema = type({
  'extension_attributes?': CatalogDataProductTypeExtensionInterfaceSchema,
  label: type('string').describe('Product type label'),
  name: type('string').describe('Product type code'),
})
  .describe('Product type details')
  .configure({ ref: 'catalog-data-product-type-interface' })

export type CatalogDataProductTypeInterface = typeof CatalogDataProductTypeInterfaceSchema.infer

export const CatalogDataProductWebsiteLinkInterfaceSchema = type({
  sku: 'string',
  website_id: type('number.integer').describe('Website ids'),
})
  .describe('')
  .configure({ ref: 'catalog-data-product-website-link-interface' })

export type CatalogDataProductWebsiteLinkInterface =
  typeof CatalogDataProductWebsiteLinkInterfaceSchema.infer

export const CatalogDataSpecialPriceExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\SpecialPriceInterface',
  )
  .configure({ ref: 'catalog-data-special-price-extension-interface' })

export type CatalogDataSpecialPriceExtensionInterface =
  typeof CatalogDataSpecialPriceExtensionInterfaceSchema.infer

export const CatalogDataSpecialPriceInterfaceSchema = type({
  'extension_attributes?': CatalogDataSpecialPriceExtensionInterfaceSchema,
  price: type('number').describe('Product special price value.'),
  price_from: type('string').describe('Start date for special price in Y-m-d H:i:s format.'),
  price_to: type('string').describe('End date for special price in Y-m-d H:i:s format.'),
  sku: type('string').describe('SKU of product, that contains special price value.'),
  store_id: type('number.integer').describe('ID of store, that contains special price value.'),
})
  .describe(
    'Product Special Price Interface is used to encapsulate data that can be processed by efficient price API.',
  )
  .configure({ ref: 'catalog-data-special-price-interface' })

export type CatalogDataSpecialPriceInterface = typeof CatalogDataSpecialPriceInterfaceSchema.infer

export const CatalogDataTierPriceExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\TierPriceInterface')
  .configure({ ref: 'catalog-data-tier-price-extension-interface' })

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
})
  .describe('Tier price interface.')
  .configure({ ref: 'catalog-data-tier-price-interface' })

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
})
  .export()
  .FrameworkCriteriaInterfaceSchema.configure({ ref: 'framework-criteria-interface' })

export type FrameworkCriteriaInterface = typeof FrameworkCriteriaInterfaceSchema.infer

export const CatalogInventoryStockItemCriteriaInterfaceSchema = type({
  criteria_list: type(FrameworkCriteriaInterfaceSchema)
    .array()
    .describe('Criteria objects added to current Composite Criteria'),
  filters: type('string[]').describe('List of filters'),
  limit: type('string[]').describe('Limit'),
  mapper_interface_name: type('string').describe('Associated Mapper Interface name'),
  orders: type('string[]').describe('Ordering criteria'),
})
  .describe('Interface StockItemCriteriaInterface')
  .configure({ ref: 'catalog-inventory-stock-item-criteria-interface' })

export type CatalogInventoryStockItemCriteriaInterface =
  typeof CatalogInventoryStockItemCriteriaInterfaceSchema.infer

export const CatalogInventoryDataStockItemCollectionInterfaceSchema = type({
  items: type(CatalogInventoryDataStockItemInterfaceSchema).array().describe('Items'),
  search_criteria: CatalogInventoryStockItemCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface StockItemCollectionInterface')
  .configure({ ref: 'catalog-inventory-data-stock-item-collection-interface' })

export type CatalogInventoryDataStockItemCollectionInterface =
  typeof CatalogInventoryDataStockItemCollectionInterfaceSchema.infer

export const CatalogInventoryDataStockStatusExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockStatusInterface',
  )
  .configure({ ref: 'catalog-inventory-data-stock-status-extension-interface' })

export type CatalogInventoryDataStockStatusExtensionInterface =
  typeof CatalogInventoryDataStockStatusExtensionInterfaceSchema.infer

export const CatalogInventoryDataStockStatusInterfaceSchema = type({
  'extension_attributes?': CatalogInventoryDataStockStatusExtensionInterfaceSchema,
  product_id: 'number.integer',
  qty: 'number.integer',
  stock_id: 'number.integer',
  stock_item: CatalogInventoryDataStockItemInterfaceSchema,
  stock_status: 'number.integer',
})
  .describe('Interface StockStatusInterface')
  .configure({ ref: 'catalog-inventory-data-stock-status-interface' })

export type CatalogInventoryDataStockStatusInterface =
  typeof CatalogInventoryDataStockStatusInterfaceSchema.infer

export const CheckoutAgreementsDataAgreementExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\CheckoutAgreements\\Api\\Data\\AgreementInterface',
  )
  .configure({ ref: 'checkout-agreements-data-agreement-extension-interface' })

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
})
  .describe('Interface AgreementInterface')
  .configure({ ref: 'checkout-agreements-data-agreement-interface' })

export type CheckoutAgreementsDataAgreementInterface =
  typeof CheckoutAgreementsDataAgreementInterfaceSchema.infer

export const CheckoutDataPaymentDetailsExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\PaymentDetailsInterface',
  )
  .configure({ ref: 'checkout-data-payment-details-extension-interface' })

export type CheckoutDataPaymentDetailsExtensionInterface =
  typeof CheckoutDataPaymentDetailsExtensionInterfaceSchema.infer

export const QuoteDataPaymentMethodInterfaceSchema = type({
  code: type('string').describe('Payment method code'),
  title: type('string').describe('Payment method title'),
})
  .describe('Interface PaymentMethodInterface')
  .configure({ ref: 'quote-data-payment-method-interface' })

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
})
  .describe('Extension attribute for quote totals model.')
  .configure({ ref: 'negotiable-quote-data-negotiable-quote-totals-interface' })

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
})
  .describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsInterface')
  .configure({ ref: 'quote-data-totals-extension-interface' })

export type QuoteDataTotalsExtensionInterface = typeof QuoteDataTotalsExtensionInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemTotalsInterface',
  )
  .configure({ ref: 'negotiable-quote-data-negotiable-quote-item-totals-extension-interface' })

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
})
  .describe('Extension attribute for quote item totals model.')
  .configure({ ref: 'negotiable-quote-data-negotiable-quote-item-totals-interface' })

export type NegotiableQuoteDataNegotiableQuoteItemTotalsInterface =
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema.infer

export const QuoteDataTotalsItemExtensionInterfaceSchema = type({
  'negotiable_quote_item_totals?': NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema,
})
  .describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsItemInterface')
  .configure({ ref: 'quote-data-totals-item-extension-interface' })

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
})
  .describe('Interface TotalsItemInterface')
  .configure({ ref: 'quote-data-totals-item-interface' })

export type QuoteDataTotalsItemInterface = typeof QuoteDataTotalsItemInterfaceSchema.infer

export const TaxDataGrandTotalRatesInterfaceSchema = type({
  percent: type('string').describe('Tax percentage value'),
  title: type('string').describe('Rate title'),
})
  .describe('Interface GrandTotalRatesInterface')
  .configure({ ref: 'tax-data-grand-total-rates-interface' })

export type TaxDataGrandTotalRatesInterface = typeof TaxDataGrandTotalRatesInterfaceSchema.infer

export const TaxDataGrandTotalDetailsInterfaceSchema = type({
  amount: type('number').describe('Tax amount value'),
  group_id: type('number.integer').describe('Group identifier'),
  rates: type(TaxDataGrandTotalRatesInterfaceSchema).array().describe('Tax rates info'),
})
  .describe('Interface GrandTotalDetailsInterface')
  .configure({ ref: 'tax-data-grand-total-details-interface' })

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
})
  .describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalSegmentInterface')
  .configure({ ref: 'quote-data-total-segment-extension-interface' })

export type QuoteDataTotalSegmentExtensionInterface =
  typeof QuoteDataTotalSegmentExtensionInterfaceSchema.infer

export const QuoteDataTotalSegmentInterfaceSchema = type({
  'area?': type('string').describe('Display area code.'),
  code: type('string').describe('Code'),
  'extension_attributes?': QuoteDataTotalSegmentExtensionInterfaceSchema,
  'title?': type('string').describe('Total title'),
  value: type('number').describe('Total value'),
})
  .describe('Interface TotalsInterface')
  .configure({ ref: 'quote-data-total-segment-interface' })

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
})
  .describe('Interface TotalsInterface')
  .configure({ ref: 'quote-data-totals-interface' })

export type QuoteDataTotalsInterface = typeof QuoteDataTotalsInterfaceSchema.infer

export const CheckoutDataPaymentDetailsInterfaceSchema = type({
  'extension_attributes?': CheckoutDataPaymentDetailsExtensionInterfaceSchema,
  payment_methods: type(QuoteDataPaymentMethodInterfaceSchema).array(),
  totals: QuoteDataTotalsInterfaceSchema,
})
  .describe('Interface PaymentDetailsInterface')
  .configure({ ref: 'checkout-data-payment-details-interface' })

export type CheckoutDataPaymentDetailsInterface =
  typeof CheckoutDataPaymentDetailsInterfaceSchema.infer

export const CheckoutDataShippingInformationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\ShippingInformationInterface',
  )
  .configure({ ref: 'checkout-data-shipping-information-extension-interface' })

export type CheckoutDataShippingInformationExtensionInterface =
  typeof CheckoutDataShippingInformationExtensionInterfaceSchema.infer

export const QuoteDataAddressExtensionInterfaceSchema = type({
  'checkout_fields?': type(FrameworkAttributeInterfaceSchema).array(),
  'gift_registry_id?': 'number.integer',
})
  .describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\AddressInterface')
  .configure({ ref: 'quote-data-address-extension-interface' })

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
})
  .describe('Interface AddressInterface')
  .configure({ ref: 'quote-data-address-interface' })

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
})
  .describe('Interface ShippingInformationInterface')
  .configure({ ref: 'checkout-data-shipping-information-interface' })

export type CheckoutDataShippingInformationInterface =
  typeof CheckoutDataShippingInformationInterfaceSchema.infer

export const CheckoutDataTotalsInformationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\TotalsInformationInterface',
  )
  .configure({ ref: 'checkout-data-totals-information-extension-interface' })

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
})
  .describe('Interface TotalsInformationInterface')
  .configure({ ref: 'checkout-data-totals-information-interface' })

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
})
  .describe('CMS block interface.')
  .configure({ ref: 'cms-data-block-interface' })

export type CmsDataBlockInterface = typeof CmsDataBlockInterfaceSchema.infer

export const CmsDataBlockSearchResultsInterfaceSchema = type({
  items: type(CmsDataBlockInterfaceSchema).array().describe('Blocks list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for cms block search results.')
  .configure({ ref: 'cms-data-block-search-results-interface' })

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
})
  .describe('CMS page interface.')
  .configure({ ref: 'cms-data-page-interface' })

export type CmsDataPageInterface = typeof CmsDataPageInterfaceSchema.infer

export const CmsDataPageSearchResultsInterfaceSchema = type({
  items: type(CmsDataPageInterfaceSchema).array().describe('Pages list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for cms page search results.')
  .configure({ ref: 'cms-data-page-search-results-interface' })

export type CmsDataPageSearchResultsInterface = typeof CmsDataPageSearchResultsInterfaceSchema.infer

export const CompanyCreditDataCreditBalanceOptionsInterfaceSchema = type({
  currency_base: type('string').describe('Currency base.'),
  currency_display: type('string').describe('Currency display.'),
  order_increment: type('string').describe('Order increment.'),
  purchase_order: type('string').describe('Purchase order number.'),
})
  .describe('Credit balance data transfer object interface.')
  .configure({ ref: 'company-credit-data-credit-balance-options-interface' })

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
})
  .describe('Credit Data interface.')
  .configure({ ref: 'company-credit-data-credit-data-interface' })

export type CompanyCreditDataCreditDataInterface =
  typeof CompanyCreditDataCreditDataInterfaceSchema.infer

export const CompanyCreditDataCreditLimitExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\CompanyCredit\\Api\\Data\\CreditLimitInterface',
  )
  .configure({ ref: 'company-credit-data-credit-limit-extension-interface' })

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
})
  .describe('Credit Limit data transfer object interface.')
  .configure({ ref: 'company-credit-data-credit-limit-interface' })

export type CompanyCreditDataCreditLimitInterface =
  typeof CompanyCreditDataCreditLimitInterfaceSchema.infer

export const CompanyCreditDataCreditLimitSearchResultsInterfaceSchema = type({
  items: type(CompanyCreditDataCreditDataInterfaceSchema).array().describe('Credit Limit list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for Credit Limit search results.')
  .configure({ ref: 'company-credit-data-credit-limit-search-results-interface' })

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
})
  .describe('History data transfer object interface.')
  .configure({ ref: 'company-credit-data-history-data-interface' })

export type CompanyCreditDataHistoryDataInterface =
  typeof CompanyCreditDataHistoryDataInterfaceSchema.infer

export const CompanyCreditDataHistorySearchResultsInterfaceSchema = type({
  items: type(CompanyCreditDataHistoryDataInterfaceSchema).array().describe('History list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for History search results.')
  .configure({ ref: 'company-credit-data-history-search-results-interface' })

export type CompanyCreditDataHistorySearchResultsInterface =
  typeof CompanyCreditDataHistorySearchResultsInterfaceSchema.infer

export const CompanyDataCompanyCustomerExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyCustomerInterface',
  )
  .configure({ ref: 'company-data-company-customer-extension-interface' })

export type CompanyDataCompanyCustomerExtensionInterface =
  typeof CompanyDataCompanyCustomerExtensionInterfaceSchema.infer

export const CompanyDataCompanyCustomerInterfaceSchema = type({
  'company_id?': type('number.integer').describe('Company ID.'),
  'customer_id?': type('number.integer').describe('Customer ID.'),
  'extension_attributes?': CompanyDataCompanyCustomerExtensionInterfaceSchema,
  'job_title?': type('string').describe('Get job title.'),
  'status?': type('number.integer').describe('Customer status.'),
  'telephone?': type('string').describe('Get telephone.'),
})
  .describe('Extended customer custom attributes interface.')
  .configure({ ref: 'company-data-company-customer-interface' })

export type CompanyDataCompanyCustomerInterface =
  typeof CompanyDataCompanyCustomerInterfaceSchema.infer

export const NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CompanyQuoteConfigInterface',
  )
  .configure({ ref: 'negotiable-quote-data-company-quote-config-extension-interface' })

export type NegotiableQuoteDataCompanyQuoteConfigExtensionInterface =
  typeof NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema.infer

export const NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema = type({
  'company_id?': type('string').describe('Company id'),
  'extension_attributes?': NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema,
  is_quote_enabled: type('boolean').describe('Quote enabled for company'),
})
  .describe('Interface CompanyQuoteConfigInterface')
  .configure({ ref: 'negotiable-quote-data-company-quote-config-interface' })

export type NegotiableQuoteDataCompanyQuoteConfigInterface =
  typeof NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema.infer

export const CompanyDataCompanyExtensionInterfaceSchema = type({
  'applicable_payment_method?': 'number.integer',
  'available_payment_methods?': 'string',
  'quote_config?': NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema,
  'use_config_settings?': 'number.integer',
})
  .describe('ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyInterface')
  .configure({ ref: 'company-data-company-extension-interface' })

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
})
  .describe('Interface for Company entity.')
  .configure({ ref: 'company-data-company-interface' })

export type CompanyDataCompanyInterface = typeof CompanyDataCompanyInterfaceSchema.infer

export const CompanyDataCompanyOrderExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyOrderInterface',
  )
  .configure({ ref: 'company-data-company-order-extension-interface' })

export type CompanyDataCompanyOrderExtensionInterface =
  typeof CompanyDataCompanyOrderExtensionInterfaceSchema.infer

export const CompanyDataCompanyOrderInterfaceSchema = type({
  'company_id?': type('number.integer').describe('Company ID.'),
  'company_name?': type('string').describe('Company name.'),
  'extension_attributes?': CompanyDataCompanyOrderExtensionInterfaceSchema,
  'order_id?': type('number.integer').describe('Order ID.'),
})
  .describe('Order company extension attributes interface. Adds new company attributes to orders.')
  .configure({ ref: 'company-data-company-order-interface' })

export type CompanyDataCompanyOrderInterface = typeof CompanyDataCompanyOrderInterfaceSchema.infer

export const CompanyDataCompanySearchResultsInterfaceSchema = type({
  items: type(CompanyDataCompanyInterfaceSchema).array().describe('Companies list'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for company search results')
  .configure({ ref: 'company-data-company-search-results-interface' })

export type CompanyDataCompanySearchResultsInterface =
  typeof CompanyDataCompanySearchResultsInterfaceSchema.infer

export const CompanyDataHierarchyExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\HierarchyInterface')
  .configure({ ref: 'company-data-hierarchy-extension-interface' })

export type CompanyDataHierarchyExtensionInterface =
  typeof CompanyDataHierarchyExtensionInterfaceSchema.infer

export const CompanyDataHierarchyInterfaceSchema = type({
  'entity_id?': type('number.integer').describe('Entity ID.'),
  'entity_type?': type('string').describe('Entity type.'),
  'extension_attributes?': CompanyDataHierarchyExtensionInterfaceSchema,
  'structure_id?': type('number.integer').describe('Structure ID.'),
  'structure_parent_id?': type('number.integer').describe('Structure parent ID.'),
})
  .describe('Company hierarchy DTO interface for WebAPI.')
  .configure({ ref: 'company-data-hierarchy-interface' })

export type CompanyDataHierarchyInterface = typeof CompanyDataHierarchyInterfaceSchema.infer

export const CompanyDataPermissionInterfaceSchema = type({
  'id?': type('number.integer').describe('Id.'),
  permission: type('string').describe('Permission.'),
  resource_id: type('string').describe('Resource id.'),
  'role_id?': type('number.integer').describe('Role id.'),
})
  .describe('Permission interface.')
  .configure({ ref: 'company-data-permission-interface' })

export type CompanyDataPermissionInterface = typeof CompanyDataPermissionInterfaceSchema.infer

export const CompanyDataRoleExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\RoleInterface')
  .configure({ ref: 'company-data-role-extension-interface' })

export type CompanyDataRoleExtensionInterface = typeof CompanyDataRoleExtensionInterfaceSchema.infer

export const CompanyDataRoleInterfaceSchema = type({
  'company_id?': type('number.integer').describe('Company id.'),
  'extension_attributes?': CompanyDataRoleExtensionInterfaceSchema,
  'id?': type('number.integer').describe('Role id.'),
  permissions: type(CompanyDataPermissionInterfaceSchema).array().describe('Permissions.'),
  'role_name?': type('string').describe('Role name.'),
})
  .describe('Role data transfer object interface.')
  .configure({ ref: 'company-data-role-interface' })

export type CompanyDataRoleInterface = typeof CompanyDataRoleInterfaceSchema.infer

export const CompanyDataRoleSearchResultsInterfaceSchema = type({
  items: type(CompanyDataRoleInterfaceSchema).array().describe('Roles list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for role search results.')
  .configure({ ref: 'company-data-role-search-results-interface' })

export type CompanyDataRoleSearchResultsInterface =
  typeof CompanyDataRoleSearchResultsInterfaceSchema.infer

export const CompanyDataTeamExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\TeamInterface')
  .configure({ ref: 'company-data-team-extension-interface' })

export type CompanyDataTeamExtensionInterface = typeof CompanyDataTeamExtensionInterfaceSchema.infer

export const CompanyDataTeamInterfaceSchema = type({
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'description?': type('string').describe('Description'),
  'extension_attributes?': CompanyDataTeamExtensionInterfaceSchema,
  'id?': type('number.integer').describe('ID'),
  'name?': type('string').describe('Name'),
})
  .describe('Team interface')
  .configure({ ref: 'company-data-team-interface' })

export type CompanyDataTeamInterface = typeof CompanyDataTeamInterfaceSchema.infer

export const CompanyDataTeamSearchResultsInterfaceSchema = type({
  items: type(CompanyDataTeamInterfaceSchema).array().describe('Teams list'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for company team search results')
  .configure({ ref: 'company-data-team-search-results-interface' })

export type CompanyDataTeamSearchResultsInterface =
  typeof CompanyDataTeamSearchResultsInterfaceSchema.infer

export const CustomerDataAddressExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\AddressInterface')
  .configure({ ref: 'customer-data-address-extension-interface' })

export type CustomerDataAddressExtensionInterface =
  typeof CustomerDataAddressExtensionInterfaceSchema.infer

export const CustomerDataRegionExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\RegionInterface')
  .configure({ ref: 'customer-data-region-extension-interface' })

export type CustomerDataRegionExtensionInterface =
  typeof CustomerDataRegionExtensionInterfaceSchema.infer

export const CustomerDataRegionInterfaceSchema = type({
  'extension_attributes?': CustomerDataRegionExtensionInterfaceSchema,
  region: type('string').describe('Region'),
  region_code: type('string').describe('Region code'),
  region_id: type('number.integer').describe('Region id'),
})
  .describe('Customer address region interface.')
  .configure({ ref: 'customer-data-region-interface' })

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
})
  .describe('Customer address interface.')
  .configure({ ref: 'customer-data-address-interface' })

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
})
  .export()
  .CustomerDataOptionInterfaceSchema.configure({ ref: 'customer-data-option-interface' })

export type CustomerDataOptionInterface = typeof CustomerDataOptionInterfaceSchema.infer

export const CustomerDataValidationRuleInterfaceSchema = type({
  name: type('string').describe('Validation rule name'),
  value: type('string').describe('Validation rule value'),
})
  .describe('Validation rule interface.')
  .configure({ ref: 'customer-data-validation-rule-interface' })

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
})
  .describe('Customer attribute metadata interface.')
  .configure({ ref: 'customer-data-attribute-metadata-interface' })

export type CustomerDataAttributeMetadataInterface =
  typeof CustomerDataAttributeMetadataInterfaceSchema.infer

export const CustomerDataCustomerExtensionInterfaceSchema = type({
  'amazon_id?': 'string',
  'company_attributes?': CompanyDataCompanyCustomerInterfaceSchema,
  'is_subscribed?': 'boolean',
  'vertex_customer_code?': 'string',
})
  .describe('ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\CustomerInterface')
  .configure({ ref: 'customer-data-customer-extension-interface' })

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
})
  .describe('Customer interface.')
  .configure({ ref: 'customer-data-customer-interface' })

export type CustomerDataCustomerInterface = typeof CustomerDataCustomerInterfaceSchema.infer

export const CustomerDataCustomerSearchResultsInterfaceSchema = type({
  items: type(CustomerDataCustomerInterfaceSchema).array().describe('Customers list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for customer search results.')
  .configure({ ref: 'customer-data-customer-search-results-interface' })

export type CustomerDataCustomerSearchResultsInterface =
  typeof CustomerDataCustomerSearchResultsInterfaceSchema.infer

export const CustomerDataGroupExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\GroupInterface')
  .configure({ ref: 'customer-data-group-extension-interface' })

export type CustomerDataGroupExtensionInterface =
  typeof CustomerDataGroupExtensionInterfaceSchema.infer

export const CustomerDataGroupInterfaceSchema = type({
  code: type('string').describe('Code'),
  'extension_attributes?': CustomerDataGroupExtensionInterfaceSchema,
  'id?': type('number.integer').describe('Id'),
  tax_class_id: type('number.integer').describe('Tax class id'),
  'tax_class_name?': type('string').describe('Tax class name'),
})
  .describe('Customer group interface.')
  .configure({ ref: 'customer-data-group-interface' })

export type CustomerDataGroupInterface = typeof CustomerDataGroupInterfaceSchema.infer

export const CustomerDataGroupSearchResultsInterfaceSchema = type({
  items: type(CustomerDataGroupInterfaceSchema).array().describe('Customer groups list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for customer groups search results.')
  .configure({ ref: 'customer-data-group-search-results-interface' })

export type CustomerDataGroupSearchResultsInterface =
  typeof CustomerDataGroupSearchResultsInterfaceSchema.infer

export const CustomerDataValidationResultsInterfaceSchema = type({
  messages: type('string[]').describe(
    'Error messages as array in case of validation failure, else return empty array.',
  ),
  valid: type('boolean').describe('If the provided data is valid.'),
})
  .describe('Validation results interface.')
  .configure({ ref: 'customer-data-validation-results-interface' })

export type CustomerDataValidationResultsInterface =
  typeof CustomerDataValidationResultsInterfaceSchema.infer

export const DirectoryDataCountryInformationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CountryInformationInterface',
  )
  .configure({ ref: 'directory-data-country-information-extension-interface' })

export type DirectoryDataCountryInformationExtensionInterface =
  typeof DirectoryDataCountryInformationExtensionInterfaceSchema.infer

export const DirectoryDataRegionInformationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\RegionInformationInterface',
  )
  .configure({ ref: 'directory-data-region-information-extension-interface' })

export type DirectoryDataRegionInformationExtensionInterface =
  typeof DirectoryDataRegionInformationExtensionInterfaceSchema.infer

export const DirectoryDataRegionInformationInterfaceSchema = type({
  code: type('string').describe('Region code'),
  'extension_attributes?': DirectoryDataRegionInformationExtensionInterfaceSchema,
  id: type('string').describe('Region id'),
  name: type('string').describe('Region name'),
})
  .describe('Region Information interface.')
  .configure({ ref: 'directory-data-region-information-interface' })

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
})
  .describe('Country Information interface.')
  .configure({ ref: 'directory-data-country-information-interface' })

export type DirectoryDataCountryInformationInterface =
  typeof DirectoryDataCountryInformationInterfaceSchema.infer

export const DirectoryDataCurrencyInformationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CurrencyInformationInterface',
  )
  .configure({ ref: 'directory-data-currency-information-extension-interface' })

export type DirectoryDataCurrencyInformationExtensionInterface =
  typeof DirectoryDataCurrencyInformationExtensionInterfaceSchema.infer

export const DirectoryDataExchangeRateExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\ExchangeRateInterface',
  )
  .configure({ ref: 'directory-data-exchange-rate-extension-interface' })

export type DirectoryDataExchangeRateExtensionInterface =
  typeof DirectoryDataExchangeRateExtensionInterfaceSchema.infer

export const DirectoryDataExchangeRateInterfaceSchema = type({
  currency_to: type('string').describe('The currency code associated with the exchange rate.'),
  'extension_attributes?': DirectoryDataExchangeRateExtensionInterfaceSchema,
  rate: type('number').describe(
    "The exchange rate for the associated currency and the store's base currency.",
  ),
})
  .describe('Exchange Rate interface.')
  .configure({ ref: 'directory-data-exchange-rate-interface' })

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
})
  .describe('Currency Information interface.')
  .configure({ ref: 'directory-data-currency-information-interface' })

export type DirectoryDataCurrencyInformationInterface =
  typeof DirectoryDataCurrencyInformationInterfaceSchema.infer

export const EavDataAttributeGroupExtensionInterfaceSchema = type({
  'attribute_group_code?': 'string',
  'sort_order?': 'string',
})
  .describe('ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeGroupInterface')
  .configure({ ref: 'eav-data-attribute-group-extension-interface' })

export type EavDataAttributeGroupExtensionInterface =
  typeof EavDataAttributeGroupExtensionInterfaceSchema.infer

export const EavDataAttributeGroupInterfaceSchema = type({
  'attribute_group_id?': type('string').describe('Id'),
  'attribute_group_name?': type('string').describe('Name'),
  'attribute_set_id?': type('number.integer').describe('Attribute set id'),
  'extension_attributes?': EavDataAttributeGroupExtensionInterfaceSchema,
})
  .describe('Interface AttributeGroupInterface')
  .configure({ ref: 'eav-data-attribute-group-interface' })

export type EavDataAttributeGroupInterface = typeof EavDataAttributeGroupInterfaceSchema.infer

export const EavDataAttributeGroupSearchResultsInterfaceSchema = type({
  items: type(EavDataAttributeGroupInterfaceSchema).array().describe('Attribute sets list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface AttributeGroupSearchResultsInterface')
  .configure({ ref: 'eav-data-attribute-group-search-results-interface' })

export type EavDataAttributeGroupSearchResultsInterface =
  typeof EavDataAttributeGroupSearchResultsInterfaceSchema.infer

export const EavDataAttributeSetExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeSetInterface')
  .configure({ ref: 'eav-data-attribute-set-extension-interface' })

export type EavDataAttributeSetExtensionInterface =
  typeof EavDataAttributeSetExtensionInterfaceSchema.infer

export const EavDataAttributeSetInterfaceSchema = type({
  'attribute_set_id?': type('number.integer').describe('Attribute set ID'),
  attribute_set_name: type('string').describe('Attribute set name'),
  'entity_type_id?': type('number.integer').describe('Attribute set entity type id'),
  'extension_attributes?': EavDataAttributeSetExtensionInterfaceSchema,
  sort_order: type('number.integer').describe('Attribute set sort order index'),
})
  .describe('Interface AttributeSetInterface')
  .configure({ ref: 'eav-data-attribute-set-interface' })

export type EavDataAttributeSetInterface = typeof EavDataAttributeSetInterfaceSchema.infer

export const EavDataAttributeSetSearchResultsInterfaceSchema = type({
  items: type(EavDataAttributeSetInterfaceSchema).array().describe('Attribute sets list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface AttributeSetSearchResultsInterface')
  .configure({ ref: 'eav-data-attribute-set-search-results-interface' })

export type EavDataAttributeSetSearchResultsInterface =
  typeof EavDataAttributeSetSearchResultsInterfaceSchema.infer

export const ErrorParametersItemSchema = type({
  'fieldName?': type('string').describe('Missing or invalid field name'),
  'fieldValue?': type('string').describe('Incorrect field value'),
  'resources?': type('string').describe('ACL resource'),
})
  .describe('Error parameters item')
  .configure({ ref: 'error-parameters-item' })

export type ErrorParametersItem = typeof ErrorParametersItemSchema.infer

export const ErrorParametersSchema = type(ErrorParametersItemSchema)
  .array()
  .describe('Error parameters list')
  .configure({ ref: 'error-parameters' })

export type ErrorParameters = typeof ErrorParametersSchema.infer

export const ErrorErrorsItemSchema = type({
  'message?': type('string').describe('Error message'),
  'parameters?': ErrorParametersSchema,
})
  .describe('Error details')
  .configure({ ref: 'error-errors-item' })

export type ErrorErrorsItem = typeof ErrorErrorsItemSchema.infer

export const ErrorErrorsSchema = type(ErrorErrorsItemSchema)
  .array()
  .describe('Errors list')
  .configure({ ref: 'error-errors' })

export type ErrorErrors = typeof ErrorErrorsSchema.infer

export const ErrorResponseSchema = type({
  'code?': type('number.integer').describe('Error code'),
  'errors?': ErrorErrorsSchema,
  message: type('string').describe('Error message'),
  'parameters?': ErrorParametersSchema,
  'trace?': type('string').describe('Stack trace'),
}).configure({ ref: 'error-response' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const FrameworkMetadataObjectInterfaceSchema = type({
  attribute_code: type('string').describe('Code of the attribute.'),
})
  .describe('Provides metadata about an attribute.')
  .configure({ ref: 'framework-metadata-object-interface' })

export type FrameworkMetadataObjectInterface = typeof FrameworkMetadataObjectInterfaceSchema.infer

export const FrameworkSearchAggregationValueInterfaceSchema = type({
  metrics: type('string[]').describe('Metrics'),
  value: type('string').describe('Aggregation'),
})
  .describe('Interface \\Magento\\Framework\\Api\\Search\\AggregationValueInterface')
  .configure({ ref: 'framework-search-aggregation-value-interface' })

export type FrameworkSearchAggregationValueInterface =
  typeof FrameworkSearchAggregationValueInterfaceSchema.infer

export const FrameworkSearchBucketInterfaceSchema = type({
  name: type('string').describe('Field name'),
  values: type(FrameworkSearchAggregationValueInterfaceSchema).array().describe('Field values'),
})
  .describe('Facet Bucket')
  .configure({ ref: 'framework-search-bucket-interface' })

export type FrameworkSearchBucketInterface = typeof FrameworkSearchBucketInterfaceSchema.infer

export const FrameworkSearchAggregationInterfaceSchema = type({
  bucket_names: type('string[]').describe('Document field names'),
  buckets: type(FrameworkSearchBucketInterfaceSchema).array().describe('All Document fields'),
})
  .describe('Faceted data')
  .configure({ ref: 'framework-search-aggregation-interface' })

export type FrameworkSearchAggregationInterface =
  typeof FrameworkSearchAggregationInterfaceSchema.infer

export const FrameworkSearchDocumentInterfaceSchema = type({
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  id: 'number.integer',
})
  .describe('Interface \\Magento\\Framework\\Api\\Search\\DocumentInterface')
  .configure({ ref: 'framework-search-document-interface' })

export type FrameworkSearchDocumentInterface = typeof FrameworkSearchDocumentInterfaceSchema.infer

export const FrameworkSearchSearchCriteriaInterfaceSchema = type({
  'current_page?': type('number.integer').describe('Current page.'),
  filter_groups: type(FrameworkSearchFilterGroupSchema)
    .array()
    .describe('A list of filter groups.'),
  'page_size?': type('number.integer').describe('Page size.'),
  request_name: 'string',
  'sort_orders?': type(FrameworkSortOrderSchema).array().describe('Sort order.'),
})
  .describe('Interface SearchCriteriaInterface')
  .configure({ ref: 'framework-search-search-criteria-interface' })

export type FrameworkSearchSearchCriteriaInterface =
  typeof FrameworkSearchSearchCriteriaInterfaceSchema.infer

export const FrameworkSearchSearchResultInterfaceSchema = type({
  aggregations: FrameworkSearchAggregationInterfaceSchema,
  items: type(FrameworkSearchDocumentInterfaceSchema).array(),
  search_criteria: FrameworkSearchSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface SearchResultInterface')
  .configure({ ref: 'framework-search-search-result-interface' })

export type FrameworkSearchSearchResultInterface =
  typeof FrameworkSearchSearchResultInterfaceSchema.infer

export const GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\GiftCardAccount\\Api\\Data\\GiftCardAccountInterface',
  )
  .configure({ ref: 'gift-card-account-data-gift-card-account-extension-interface' })

export type GiftCardAccountDataGiftCardAccountExtensionInterface =
  typeof GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema.infer

export const GiftCardAccountDataGiftCardAccountInterfaceSchema = type({
  base_gift_cards_amount: type('number').describe('Cards amount in base currency'),
  base_gift_cards_amount_used: type('number').describe('Cards amount used in base currency'),
  'extension_attributes?': GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema,
  gift_cards: type('string[]').describe('Cards codes'),
  gift_cards_amount: type('number').describe('Cards amount in quote currency'),
  gift_cards_amount_used: type('number').describe('Cards amount used in quote currency'),
})
  .describe('Gift Card Account data')
  .configure({ ref: 'gift-card-account-data-gift-card-account-interface' })

export type GiftCardAccountDataGiftCardAccountInterface =
  typeof GiftCardAccountDataGiftCardAccountInterfaceSchema.infer

export const GiftCardAccountDataGiftCardInterfaceSchema = type({
  amount: type('number').describe('Amount'),
  base_amount: type('number').describe('Base Amount'),
  code: type('string').describe('Code'),
  id: type('number.integer').describe('Id'),
})
  .describe('Gift Card data')
  .configure({ ref: 'gift-card-account-data-gift-card-interface' })

export type GiftCardAccountDataGiftCardInterface =
  typeof GiftCardAccountDataGiftCardInterfaceSchema.infer

export const GiftMessageDataMessageExtensionInterfaceSchema = type({
  'entity_id?': 'string',
  'entity_type?': 'string',
  'wrapping_add_printed_card?': 'boolean',
  'wrapping_allow_gift_receipt?': 'boolean',
  'wrapping_id?': 'number.integer',
})
  .describe('ExtensionInterface class for @see \\Magento\\GiftMessage\\Api\\Data\\MessageInterface')
  .configure({ ref: 'gift-message-data-message-extension-interface' })

export type GiftMessageDataMessageExtensionInterface =
  typeof GiftMessageDataMessageExtensionInterfaceSchema.infer

export const GiftMessageDataMessageInterfaceSchema = type({
  'customer_id?': type('number.integer').describe('Customer ID. Otherwise, null.'),
  'extension_attributes?': GiftMessageDataMessageExtensionInterfaceSchema,
  'gift_message_id?': type('number.integer').describe('Gift message ID. Otherwise, null.'),
  message: type('string').describe('Message text.'),
  recipient: type('string').describe('Recipient name.'),
  sender: type('string').describe('Sender name.'),
})
  .describe('Interface MessageInterface')
  .configure({ ref: 'gift-message-data-message-interface' })

export type GiftMessageDataMessageInterface = typeof GiftMessageDataMessageInterfaceSchema.infer

export const GiftWrappingDataWrappingExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\GiftWrapping\\Api\\Data\\WrappingInterface',
  )
  .configure({ ref: 'gift-wrapping-data-wrapping-extension-interface' })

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
})
  .describe('Interface WrappingInterface')
  .configure({ ref: 'gift-wrapping-data-wrapping-interface' })

export type GiftWrappingDataWrappingInterface = typeof GiftWrappingDataWrappingInterfaceSchema.infer

export const GiftWrappingDataWrappingSearchResultsInterfaceSchema = type({
  items: type(GiftWrappingDataWrappingInterfaceSchema).array().describe('Items'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface WrappingSearchResultsInterface')
  .configure({ ref: 'gift-wrapping-data-wrapping-search-results-interface' })

export type GiftWrappingDataWrappingSearchResultsInterface =
  typeof GiftWrappingDataWrappingSearchResultsInterfaceSchema.infer

export const NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\AttachmentContentInterface',
  )
  .configure({ ref: 'negotiable-quote-data-attachment-content-extension-interface' })

export type NegotiableQuoteDataAttachmentContentExtensionInterface =
  typeof NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema.infer

export const NegotiableQuoteDataAttachmentContentInterfaceSchema = type({
  base64_encoded_data: type('string').describe('Media data (base64 encoded content).'),
  'extension_attributes?': NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema,
  name: type('string').describe('File name.'),
  type: type('string').describe('MIME type.'),
})
  .describe('Attachment files content interface.')
  .configure({ ref: 'negotiable-quote-data-attachment-content-interface' })

export type NegotiableQuoteDataAttachmentContentInterface =
  typeof NegotiableQuoteDataAttachmentContentInterfaceSchema.infer

export const NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentAttachmentInterface',
  )
  .configure({ ref: 'negotiable-quote-data-comment-attachment-extension-interface' })

export type NegotiableQuoteDataCommentAttachmentExtensionInterface =
  typeof NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema.infer

export const NegotiableQuoteDataCommentAttachmentInterfaceSchema = type({
  attachment_id: type('number.integer').describe('Attachment ID.'),
  comment_id: type('number.integer').describe('Comment ID.'),
  'extension_attributes?': NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema,
  file_name: type('string').describe('File name.'),
  file_path: type('string').describe('File path.'),
  file_type: type('string').describe('File type.'),
})
  .describe('Interface for quote comment attachment.')
  .configure({ ref: 'negotiable-quote-data-comment-attachment-interface' })

export type NegotiableQuoteDataCommentAttachmentInterface =
  typeof NegotiableQuoteDataCommentAttachmentInterfaceSchema.infer

export const NegotiableQuoteDataCommentExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentInterface',
  )
  .configure({ ref: 'negotiable-quote-data-comment-extension-interface' })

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
})
  .describe('Interface CommentInterface')
  .configure({ ref: 'negotiable-quote-data-comment-interface' })

export type NegotiableQuoteDataCommentInterface =
  typeof NegotiableQuoteDataCommentInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteInterface',
  )
  .configure({ ref: 'negotiable-quote-data-negotiable-quote-extension-interface' })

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
})
  .describe('Interface NegotiableQuoteInterface')
  .configure({ ref: 'negotiable-quote-data-negotiable-quote-interface' })

export type NegotiableQuoteDataNegotiableQuoteInterface =
  typeof NegotiableQuoteDataNegotiableQuoteInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemInterface',
  )
  .configure({ ref: 'negotiable-quote-data-negotiable-quote-item-extension-interface' })

export type NegotiableQuoteDataNegotiableQuoteItemExtensionInterface =
  typeof NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema.infer

export const NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema = type({
  'extension_attributes?': NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema,
  item_id: type('number.integer').describe('Quote item id'),
  original_discount_amount: type('number').describe('Quote item original discount amount'),
  original_price: type('number').describe('Quote item original price'),
  original_tax_amount: type('number').describe('Quote item original tax amount'),
})
  .describe('Interface CompanyQuoteConfigInterface')
  .configure({ ref: 'negotiable-quote-data-negotiable-quote-item-interface' })

export type NegotiableQuoteDataNegotiableQuoteItemInterface =
  typeof NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema.infer

export const PaymentDataPaymentAdditionalInfoInterfaceSchema = type({
  key: type('string').describe('Object key'),
  value: type('string').describe('Object value'),
})
  .describe('Payment additional info interface.')
  .configure({ ref: 'payment-data-payment-additional-info-interface' })

export type PaymentDataPaymentAdditionalInfoInterface =
  typeof PaymentDataPaymentAdditionalInfoInterfaceSchema.infer

export const QuoteDataShippingAssignmentExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingAssignmentInterface',
  )
  .configure({ ref: 'quote-data-shipping-assignment-extension-interface' })

export type QuoteDataShippingAssignmentExtensionInterface =
  typeof QuoteDataShippingAssignmentExtensionInterfaceSchema.infer

export const QuoteDataCartItemExtensionInterfaceSchema = type({
  'negotiable_quote_item?': NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema,
})
  .describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartItemInterface')
  .configure({ ref: 'quote-data-cart-item-extension-interface' })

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
})
  .describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ProductOptionInterface')
  .configure({ ref: 'quote-data-product-option-extension-interface' })

export type QuoteDataProductOptionExtensionInterface =
  typeof QuoteDataProductOptionExtensionInterfaceSchema.infer

export const QuoteDataProductOptionInterfaceSchema = type({
  'extension_attributes?': QuoteDataProductOptionExtensionInterfaceSchema,
})
  .describe('Product option interface')
  .configure({ ref: 'quote-data-product-option-interface' })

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
})
  .describe('Interface CartItemInterface')
  .configure({ ref: 'quote-data-cart-item-interface' })

export type QuoteDataCartItemInterface = typeof QuoteDataCartItemInterfaceSchema.infer

export const QuoteDataShippingExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingInterface')
  .configure({ ref: 'quote-data-shipping-extension-interface' })

export type QuoteDataShippingExtensionInterface =
  typeof QuoteDataShippingExtensionInterfaceSchema.infer

export const QuoteDataShippingInterfaceSchema = type({
  address: QuoteDataAddressInterfaceSchema,
  'extension_attributes?': QuoteDataShippingExtensionInterfaceSchema,
  method: type('string').describe('Shipping method'),
})
  .describe('Interface ShippingInterface')
  .configure({ ref: 'quote-data-shipping-interface' })

export type QuoteDataShippingInterface = typeof QuoteDataShippingInterfaceSchema.infer

export const QuoteDataShippingAssignmentInterfaceSchema = type({
  'extension_attributes?': QuoteDataShippingAssignmentExtensionInterfaceSchema,
  items: type(QuoteDataCartItemInterfaceSchema).array(),
  shipping: QuoteDataShippingInterfaceSchema,
})
  .describe('Interface ShippingAssignmentInterface')
  .configure({ ref: 'quote-data-shipping-assignment-interface' })

export type QuoteDataShippingAssignmentInterface =
  typeof QuoteDataShippingAssignmentInterfaceSchema.infer

export const QuoteDataCartExtensionInterfaceSchema = type({
  'amazon_order_reference_id?': 'string',
  'negotiable_quote?': NegotiableQuoteDataNegotiableQuoteInterfaceSchema,
  'shipping_assignments?': type(QuoteDataShippingAssignmentInterfaceSchema).array(),
})
  .describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartInterface')
  .configure({ ref: 'quote-data-cart-extension-interface' })

export type QuoteDataCartExtensionInterface = typeof QuoteDataCartExtensionInterfaceSchema.infer

export const QuoteDataCurrencyExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CurrencyInterface')
  .configure({ ref: 'quote-data-currency-extension-interface' })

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
})
  .describe('Interface CurrencyInterface')
  .configure({ ref: 'quote-data-currency-interface' })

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
})
  .describe('Interface CartInterface')
  .configure({ ref: 'quote-data-cart-interface' })

export type QuoteDataCartInterface = typeof QuoteDataCartInterfaceSchema.infer

export const QuoteDataCartSearchResultsInterfaceSchema = type({
  items: type(QuoteDataCartInterfaceSchema).array().describe('Carts list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface CartSearchResultsInterface')
  .configure({ ref: 'quote-data-cart-search-results-interface' })

export type QuoteDataCartSearchResultsInterface =
  typeof QuoteDataCartSearchResultsInterfaceSchema.infer

export const QuoteDataPaymentExtensionInterfaceSchema = type({ 'agreement_ids?': 'string[]' })
  .describe('ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\PaymentInterface')
  .configure({ ref: 'quote-data-payment-extension-interface' })

export type QuoteDataPaymentExtensionInterface =
  typeof QuoteDataPaymentExtensionInterfaceSchema.infer

export const QuoteDataPaymentInterfaceSchema = type({
  'additional_data?': type('string[]').describe('Payment additional details'),
  'extension_attributes?': QuoteDataPaymentExtensionInterfaceSchema,
  method: type('string').describe('Payment method code'),
  'po_number?': type('string').describe('Purchase order number'),
})
  .describe('Interface PaymentInterface')
  .configure({ ref: 'quote-data-payment-interface' })

export type QuoteDataPaymentInterface = typeof QuoteDataPaymentInterfaceSchema.infer

export const QuoteDataShippingMethodExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingMethodInterface',
  )
  .configure({ ref: 'quote-data-shipping-method-extension-interface' })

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
})
  .describe('Interface ShippingMethodInterface')
  .configure({ ref: 'quote-data-shipping-method-interface' })

export type QuoteDataShippingMethodInterface = typeof QuoteDataShippingMethodInterfaceSchema.infer

export const QuoteDataTotalsAdditionalDataExtensionInterfaceSchema = type({
  'gift_messages?': type(GiftMessageDataMessageInterfaceSchema).array(),
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsAdditionalDataInterface',
  )
  .configure({ ref: 'quote-data-totals-additional-data-extension-interface' })

export type QuoteDataTotalsAdditionalDataExtensionInterface =
  typeof QuoteDataTotalsAdditionalDataExtensionInterfaceSchema.infer

export const QuoteDataTotalsAdditionalDataInterfaceSchema = type({
  'custom_attributes?': type(FrameworkAttributeInterfaceSchema)
    .array()
    .describe('Custom attributes values.'),
  'extension_attributes?': QuoteDataTotalsAdditionalDataExtensionInterfaceSchema,
})
  .describe('Additional data for totals collection.')
  .configure({ ref: 'quote-data-totals-additional-data-interface' })

export type QuoteDataTotalsAdditionalDataInterface =
  typeof QuoteDataTotalsAdditionalDataInterfaceSchema.infer

export const RequisitionListDataRequisitionListExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListInterface',
  )
  .configure({ ref: 'requisition-list-data-requisition-list-extension-interface' })

export type RequisitionListDataRequisitionListExtensionInterface =
  typeof RequisitionListDataRequisitionListExtensionInterfaceSchema.infer

export const RequisitionListDataRequisitionListItemExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListItemInterface',
  )
  .configure({ ref: 'requisition-list-data-requisition-list-item-extension-interface' })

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
})
  .describe('Interface RequisitionListItemInterface')
  .configure({ ref: 'requisition-list-data-requisition-list-item-interface' })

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
})
  .describe('Interface RequisitionListInterface')
  .configure({ ref: 'requisition-list-data-requisition-list-interface' })

export type RequisitionListDataRequisitionListInterface =
  typeof RequisitionListDataRequisitionListInterfaceSchema.infer

export const RmaDataCommentExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\CommentInterface')
  .configure({ ref: 'rma-data-comment-extension-interface' })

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
})
  .describe('Interface CommentInterface')
  .configure({ ref: 'rma-data-comment-interface' })

export type RmaDataCommentInterface = typeof RmaDataCommentInterfaceSchema.infer

export const RmaDataCommentSearchResultInterfaceSchema = type({
  items: type(RmaDataCommentInterfaceSchema).array().describe('Rma Status History list'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface CommentSearchResultInterface')
  .configure({ ref: 'rma-data-comment-search-result-interface' })

export type RmaDataCommentSearchResultInterface =
  typeof RmaDataCommentSearchResultInterfaceSchema.infer

export const RmaDataItemExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\ItemInterface')
  .configure({ ref: 'rma-data-item-extension-interface' })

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
})
  .describe('Interface CategoryInterface')
  .configure({ ref: 'rma-data-item-interface' })

export type RmaDataItemInterface = typeof RmaDataItemInterfaceSchema.infer

export const RmaDataRmaExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\RmaInterface')
  .configure({ ref: 'rma-data-rma-extension-interface' })

export type RmaDataRmaExtensionInterface = typeof RmaDataRmaExtensionInterfaceSchema.infer

export const RmaDataTrackExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\TrackInterface')
  .configure({ ref: 'rma-data-track-extension-interface' })

export type RmaDataTrackExtensionInterface = typeof RmaDataTrackExtensionInterfaceSchema.infer

export const RmaDataTrackInterfaceSchema = type({
  carrier_code: type('string').describe('Carrier code'),
  carrier_title: type('string').describe('Carrier title'),
  entity_id: type('number.integer').describe('Entity id'),
  'extension_attributes?': RmaDataTrackExtensionInterfaceSchema,
  rma_entity_id: type('number.integer').describe('Rma entity id'),
  track_number: type('string').describe('Track number'),
})
  .describe('Interface TrackInterface')
  .configure({ ref: 'rma-data-track-interface' })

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
})
  .describe('Interface RmaInterface')
  .configure({ ref: 'rma-data-rma-interface' })

export type RmaDataRmaInterface = typeof RmaDataRmaInterfaceSchema.infer

export const RmaDataRmaSearchResultInterfaceSchema = type({
  items: type(RmaDataRmaInterfaceSchema).array().describe('Rma list'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface RmaSearchResultInterface')
  .configure({ ref: 'rma-data-rma-search-result-interface' })

export type RmaDataRmaSearchResultInterface = typeof RmaDataRmaSearchResultInterfaceSchema.infer

export const RmaDataTrackSearchResultInterfaceSchema = type({
  items: type(RmaDataTrackInterfaceSchema).array().describe('Rma list'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface TrackSearchResultInterface')
  .configure({ ref: 'rma-data-track-search-result-interface' })

export type RmaDataTrackSearchResultInterface = typeof RmaDataTrackSearchResultInterfaceSchema.infer

export const SalesDataCreditmemoCommentCreationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentCreationInterface',
  )
  .configure({ ref: 'sales-data-creditmemo-comment-creation-extension-interface' })

export type SalesDataCreditmemoCommentCreationExtensionInterface =
  typeof SalesDataCreditmemoCommentCreationExtensionInterfaceSchema.infer

export const SalesDataCreditmemoCommentCreationInterfaceSchema = type({
  comment: type('string').describe('Comment.'),
  'extension_attributes?': SalesDataCreditmemoCommentCreationExtensionInterfaceSchema,
  is_visible_on_front: type('number.integer').describe('Is-visible-on-storefront flag value.'),
})
  .describe('Interface CreditmemoCommentCreationInterface')
  .configure({ ref: 'sales-data-creditmemo-comment-creation-interface' })

export type SalesDataCreditmemoCommentCreationInterface =
  typeof SalesDataCreditmemoCommentCreationInterfaceSchema.infer

export const SalesDataCreditmemoCommentExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentInterface',
  )
  .configure({ ref: 'sales-data-creditmemo-comment-extension-interface' })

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
})
  .describe(
    'Credit memo comment interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  )
  .configure({ ref: 'sales-data-creditmemo-comment-interface' })

export type SalesDataCreditmemoCommentInterface =
  typeof SalesDataCreditmemoCommentInterfaceSchema.infer

export const SalesDataCreditmemoCommentSearchResultInterfaceSchema = type({
  items: type(SalesDataCreditmemoCommentInterfaceSchema)
    .array()
    .describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe(
    'Credit memo comment search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  )
  .configure({ ref: 'sales-data-creditmemo-comment-search-result-interface' })

export type SalesDataCreditmemoCommentSearchResultInterface =
  typeof SalesDataCreditmemoCommentSearchResultInterfaceSchema.infer

export const SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema = type({
  'return_to_stock_items?': 'number.integer[]',
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCreationArgumentsInterface',
  )
  .configure({ ref: 'sales-data-creditmemo-creation-arguments-extension-interface' })

export type SalesDataCreditmemoCreationArgumentsExtensionInterface =
  typeof SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema.infer

export const SalesDataCreditmemoCreationArgumentsInterfaceSchema = type({
  'adjustment_negative?': type('number').describe('Credit memo negative adjustment.'),
  'adjustment_positive?': type('number').describe('Credit memo positive adjustment.'),
  'extension_attributes?': SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema,
  'shipping_amount?': type('number').describe('Credit memo shipping amount.'),
})
  .describe('Interface CreditmemoCreationArgumentsInterface')
  .configure({ ref: 'sales-data-creditmemo-creation-arguments-interface' })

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
})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoInterface')
  .configure({ ref: 'sales-data-creditmemo-extension-interface' })

export type SalesDataCreditmemoExtensionInterface =
  typeof SalesDataCreditmemoExtensionInterfaceSchema.infer

export const SalesDataCreditmemoItemExtensionInterfaceSchema = type({
  'invoice_text_codes?': 'string[]',
  'tax_codes?': 'string[]',
  'vertex_tax_codes?': 'string[]',
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemInterface',
  )
  .configure({ ref: 'sales-data-creditmemo-item-extension-interface' })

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
})
  .describe(
    'Credit memo item interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo item is an invoiced item for which a merchant creates a credit memo.',
  )
  .configure({ ref: 'sales-data-creditmemo-item-interface' })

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
})
  .describe(
    'Credit memo interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  )
  .configure({ ref: 'sales-data-creditmemo-interface' })

export type SalesDataCreditmemoInterface = typeof SalesDataCreditmemoInterfaceSchema.infer

export const SalesDataCreditmemoItemCreationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemCreationInterface',
  )
  .configure({ ref: 'sales-data-creditmemo-item-creation-extension-interface' })

export type SalesDataCreditmemoItemCreationExtensionInterface =
  typeof SalesDataCreditmemoItemCreationExtensionInterfaceSchema.infer

export const SalesDataCreditmemoItemCreationInterfaceSchema = type({
  'extension_attributes?': SalesDataCreditmemoItemCreationExtensionInterfaceSchema,
  order_item_id: type('number.integer').describe('Order item ID.'),
  qty: type('number').describe('Quantity.'),
})
  .describe('Interface CreditmemoItemCreationInterface')
  .configure({ ref: 'sales-data-creditmemo-item-creation-interface' })

export type SalesDataCreditmemoItemCreationInterface =
  typeof SalesDataCreditmemoItemCreationInterfaceSchema.infer

export const SalesDataCreditmemoSearchResultInterfaceSchema = type({
  items: type(SalesDataCreditmemoInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe(
    'Credit memo search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  )
  .configure({ ref: 'sales-data-creditmemo-search-result-interface' })

export type SalesDataCreditmemoSearchResultInterface =
  typeof SalesDataCreditmemoSearchResultInterfaceSchema.infer

export const SalesDataInvoiceCommentCreationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentCreationInterface',
  )
  .configure({ ref: 'sales-data-invoice-comment-creation-extension-interface' })

export type SalesDataInvoiceCommentCreationExtensionInterface =
  typeof SalesDataInvoiceCommentCreationExtensionInterfaceSchema.infer

export const SalesDataInvoiceCommentCreationInterfaceSchema = type({
  comment: type('string').describe('Comment.'),
  'extension_attributes?': SalesDataInvoiceCommentCreationExtensionInterfaceSchema,
  is_visible_on_front: type('number.integer').describe('Is-visible-on-storefront flag value.'),
})
  .describe('Interface InvoiceCommentCreationInterface')
  .configure({ ref: 'sales-data-invoice-comment-creation-interface' })

export type SalesDataInvoiceCommentCreationInterface =
  typeof SalesDataInvoiceCommentCreationInterfaceSchema.infer

export const SalesDataInvoiceCommentExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentInterface',
  )
  .configure({ ref: 'sales-data-invoice-comment-extension-interface' })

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
})
  .describe(
    'Invoice comment interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  )
  .configure({ ref: 'sales-data-invoice-comment-interface' })

export type SalesDataInvoiceCommentInterface = typeof SalesDataInvoiceCommentInterfaceSchema.infer

export const SalesDataInvoiceCommentSearchResultInterfaceSchema = type({
  items: type(SalesDataInvoiceCommentInterfaceSchema)
    .array()
    .describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe(
    'Invoice comment search result interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  )
  .configure({ ref: 'sales-data-invoice-comment-search-result-interface' })

export type SalesDataInvoiceCommentSearchResultInterface =
  typeof SalesDataInvoiceCommentSearchResultInterfaceSchema.infer

export const SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCreationArgumentsInterface',
  )
  .configure({ ref: 'sales-data-invoice-creation-arguments-extension-interface' })

export type SalesDataInvoiceCreationArgumentsExtensionInterface =
  typeof SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema.infer

export const SalesDataInvoiceCreationArgumentsInterfaceSchema = type({
  'extension_attributes?': SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema,
})
  .describe('Interface for creation arguments for Invoice.')
  .configure({ ref: 'sales-data-invoice-creation-arguments-interface' })

export type SalesDataInvoiceCreationArgumentsInterface =
  typeof SalesDataInvoiceCreationArgumentsInterfaceSchema.infer

export const SalesDataOrderAddressExtensionInterfaceSchema = type({
  'checkout_fields?': type(FrameworkAttributeInterfaceSchema).array(),
})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderAddressInterface')
  .configure({ ref: 'sales-data-order-address-extension-interface' })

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
})
  .describe(
    'Order address interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  )
  .configure({ ref: 'sales-data-order-address-interface' })

export type SalesDataOrderAddressInterface = typeof SalesDataOrderAddressInterfaceSchema.infer

export const TaxDataAppliedTaxRateExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\AppliedTaxRateInterface')
  .configure({ ref: 'tax-data-applied-tax-rate-extension-interface' })

export type TaxDataAppliedTaxRateExtensionInterface =
  typeof TaxDataAppliedTaxRateExtensionInterfaceSchema.infer

export const TaxDataAppliedTaxRateInterfaceSchema = type({
  'code?': type('string').describe('Code'),
  'extension_attributes?': TaxDataAppliedTaxRateExtensionInterfaceSchema,
  'percent?': type('number').describe('Tax Percent'),
  'title?': type('string').describe('Title'),
})
  .describe('Applied tax rate interface.')
  .configure({ ref: 'tax-data-applied-tax-rate-interface' })

export type TaxDataAppliedTaxRateInterface = typeof TaxDataAppliedTaxRateInterfaceSchema.infer

export const TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema = type({
  'rates?': type(TaxDataAppliedTaxRateInterfaceSchema).array(),
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsAppliedTaxInterface',
  )
  .configure({ ref: 'tax-data-order-tax-details-applied-tax-extension-interface' })

export type TaxDataOrderTaxDetailsAppliedTaxExtensionInterface =
  typeof TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema.infer

export const TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema = type({
  amount: type('number').describe('Tax amount'),
  base_amount: type('number').describe('Tax amount in base currency'),
  'code?': type('string').describe('Code'),
  'extension_attributes?': TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema,
  'percent?': type('number').describe('Tax Percent'),
  'title?': type('string').describe('Title'),
})
  .describe('Interface OrderTaxDetailsAppliedTaxInterface')
  .configure({ ref: 'tax-data-order-tax-details-applied-tax-interface' })

export type TaxDataOrderTaxDetailsAppliedTaxInterface =
  typeof TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema.infer

export const TaxDataOrderTaxDetailsItemExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsItemInterface',
  )
  .configure({ ref: 'tax-data-order-tax-details-item-extension-interface' })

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
})
  .describe('Interface OrderTaxDetailsItemInterface')
  .configure({ ref: 'tax-data-order-tax-details-item-interface' })

export type TaxDataOrderTaxDetailsItemInterface =
  typeof TaxDataOrderTaxDetailsItemInterfaceSchema.infer

export const SalesDataShippingAssignmentExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingAssignmentInterface',
  )
  .configure({ ref: 'sales-data-shipping-assignment-extension-interface' })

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
})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderItemInterface')
  .configure({ ref: 'sales-data-order-item-extension-interface' })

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
})
  .export()
  .SalesDataOrderItemInterfaceSchema.configure({ ref: 'sales-data-order-item-interface' })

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
})
  .describe('Temando Order Collection Point Interface – Order Details/Fulfillment')
  .configure({ ref: 'temando-shipping-data-collection-point-order-collection-point-interface' })

export type TemandoShippingDataCollectionPointOrderCollectionPointInterface =
  typeof TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema.infer

export const TemandoShippingDataOrderShippingExperienceInterfaceSchema = type({
  code: 'string',
  cost: 'number',
  label: 'string',
})
  .describe(
    'Temando Shipping Experience Interface Local representation of a shipping rate in checkout. A set of shipping experiences is the result of creating an order at the Temando platform. (!) Needs to reside in Api namespace because selected shipping experience is exposed to public as a ShippingInterface extension attribute.',
  )
  .configure({ ref: 'temando-shipping-data-order-shipping-experience-interface' })

export type TemandoShippingDataOrderShippingExperienceInterface =
  typeof TemandoShippingDataOrderShippingExperienceInterfaceSchema.infer

export const SalesDataShippingExtensionInterfaceSchema = type({
  'collection_point?': TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema,
  'ext_order_id?': 'string',
  'shipping_experience?': TemandoShippingDataOrderShippingExperienceInterfaceSchema,
})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingInterface')
  .configure({ ref: 'sales-data-shipping-extension-interface' })

export type SalesDataShippingExtensionInterface =
  typeof SalesDataShippingExtensionInterfaceSchema.infer

export const SalesDataTotalExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TotalInterface')
  .configure({ ref: 'sales-data-total-extension-interface' })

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
})
  .describe('Interface TotalInterface')
  .configure({ ref: 'sales-data-total-interface' })

export type SalesDataTotalInterface = typeof SalesDataTotalInterfaceSchema.infer

export const SalesDataShippingInterfaceSchema = type({
  'address?': SalesDataOrderAddressInterfaceSchema,
  'extension_attributes?': SalesDataShippingExtensionInterfaceSchema,
  'method?': type('string').describe('Shipping method'),
  'total?': SalesDataTotalInterfaceSchema,
})
  .describe('Interface ShippingInterface')
  .configure({ ref: 'sales-data-shipping-interface' })

export type SalesDataShippingInterface = typeof SalesDataShippingInterfaceSchema.infer

export const SalesDataShippingAssignmentInterfaceSchema = type({
  'extension_attributes?': SalesDataShippingAssignmentExtensionInterfaceSchema,
  items: type(SalesDataOrderItemInterfaceSchema)
    .array()
    .describe('Order items of shipping assignment'),
  shipping: SalesDataShippingInterfaceSchema,
  'stock_id?': type('number.integer').describe('Stock id'),
})
  .describe('Interface ShippingAssignmentInterface')
  .configure({ ref: 'sales-data-shipping-assignment-interface' })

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
})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderInterface')
  .configure({ ref: 'sales-data-order-extension-interface' })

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
})
  .describe('Gateway vault payment token interface.')
  .configure({ ref: 'vault-data-payment-token-interface' })

export type VaultDataPaymentTokenInterface = typeof VaultDataPaymentTokenInterfaceSchema.infer

export const SalesDataOrderPaymentExtensionInterfaceSchema = type({
  'vault_payment_token?': VaultDataPaymentTokenInterfaceSchema,
})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderPaymentInterface')
  .configure({ ref: 'sales-data-order-payment-extension-interface' })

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
})
  .describe(
    'Order payment interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  )
  .configure({ ref: 'sales-data-order-payment-interface' })

export type SalesDataOrderPaymentInterface = typeof SalesDataOrderPaymentInterfaceSchema.infer

export const SalesDataOrderStatusHistoryExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderStatusHistoryInterface',
  )
  .configure({ ref: 'sales-data-order-status-history-extension-interface' })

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
})
  .describe(
    'Order status history interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  )
  .configure({ ref: 'sales-data-order-status-history-interface' })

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
})
  .describe(
    'Order interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  )
  .configure({ ref: 'sales-data-order-interface' })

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
})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceInterface')
  .configure({ ref: 'sales-data-invoice-extension-interface' })

export type SalesDataInvoiceExtensionInterface =
  typeof SalesDataInvoiceExtensionInterfaceSchema.infer

export const SalesDataInvoiceItemExtensionInterfaceSchema = type({
  'invoice_text_codes?': 'string[]',
  'tax_codes?': 'string[]',
  'vertex_tax_codes?': 'string[]',
})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemInterface')
  .configure({ ref: 'sales-data-invoice-item-extension-interface' })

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
})
  .describe(
    'Invoice item interface. An invoice is a record of the receipt of payment for an order. An invoice item is a purchased item in an invoice.',
  )
  .configure({ ref: 'sales-data-invoice-item-interface' })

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
})
  .describe('Invoice interface. An invoice is a record of the receipt of payment for an order.')
  .configure({ ref: 'sales-data-invoice-interface' })

export type SalesDataInvoiceInterface = typeof SalesDataInvoiceInterfaceSchema.infer

export const SalesDataInvoiceItemCreationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemCreationInterface',
  )
  .configure({ ref: 'sales-data-invoice-item-creation-extension-interface' })

export type SalesDataInvoiceItemCreationExtensionInterface =
  typeof SalesDataInvoiceItemCreationExtensionInterfaceSchema.infer

export const SalesDataInvoiceItemCreationInterfaceSchema = type({
  'extension_attributes?': SalesDataInvoiceItemCreationExtensionInterfaceSchema,
  order_item_id: type('number.integer').describe('Order item ID.'),
  qty: type('number').describe('Quantity.'),
})
  .describe('Input argument for invoice creation Interface InvoiceItemCreationInterface')
  .configure({ ref: 'sales-data-invoice-item-creation-interface' })

export type SalesDataInvoiceItemCreationInterface =
  typeof SalesDataInvoiceItemCreationInterfaceSchema.infer

export const SalesDataInvoiceSearchResultInterfaceSchema = type({
  items: type(SalesDataInvoiceInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe(
    'Invoice search result interface. An invoice is a record of the receipt of payment for an order.',
  )
  .configure({ ref: 'sales-data-invoice-search-result-interface' })

export type SalesDataInvoiceSearchResultInterface =
  typeof SalesDataInvoiceSearchResultInterfaceSchema.infer

export const SalesDataOrderItemSearchResultInterfaceSchema = type({
  items: type(SalesDataOrderItemInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe(
    'Order item search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  )
  .configure({ ref: 'sales-data-order-item-search-result-interface' })

export type SalesDataOrderItemSearchResultInterface =
  typeof SalesDataOrderItemSearchResultInterfaceSchema.infer

export const SalesDataOrderSearchResultInterfaceSchema = type({
  items: type(SalesDataOrderInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe(
    'Order search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  )
  .configure({ ref: 'sales-data-order-search-result-interface' })

export type SalesDataOrderSearchResultInterface =
  typeof SalesDataOrderSearchResultInterfaceSchema.infer

export const SalesDataOrderStatusHistorySearchResultInterfaceSchema = type({
  items: type(SalesDataOrderStatusHistoryInterfaceSchema)
    .array()
    .describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe(
    'Order status history search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  )
  .configure({ ref: 'sales-data-order-status-history-search-result-interface' })

export type SalesDataOrderStatusHistorySearchResultInterface =
  typeof SalesDataOrderStatusHistorySearchResultInterfaceSchema.infer

export const SalesDataShipmentCommentCreationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentCreationInterface',
  )
  .configure({ ref: 'sales-data-shipment-comment-creation-extension-interface' })

export type SalesDataShipmentCommentCreationExtensionInterface =
  typeof SalesDataShipmentCommentCreationExtensionInterfaceSchema.infer

export const SalesDataShipmentCommentCreationInterfaceSchema = type({
  comment: type('string').describe('Comment.'),
  'extension_attributes?': SalesDataShipmentCommentCreationExtensionInterfaceSchema,
  is_visible_on_front: type('number.integer').describe('Is-visible-on-storefront flag value.'),
})
  .describe('Interface ShipmentCommentCreationInterface')
  .configure({ ref: 'sales-data-shipment-comment-creation-interface' })

export type SalesDataShipmentCommentCreationInterface =
  typeof SalesDataShipmentCommentCreationInterfaceSchema.infer

export const SalesDataShipmentCommentExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentInterface',
  )
  .configure({ ref: 'sales-data-shipment-comment-extension-interface' })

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
})
  .describe(
    'Shipment comment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  )
  .configure({ ref: 'sales-data-shipment-comment-interface' })

export type SalesDataShipmentCommentInterface = typeof SalesDataShipmentCommentInterfaceSchema.infer

export const SalesDataShipmentCommentSearchResultInterfaceSchema = type({
  items: type(SalesDataShipmentCommentInterfaceSchema)
    .array()
    .describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe(
    'Shipment comment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  )
  .configure({ ref: 'sales-data-shipment-comment-search-result-interface' })

export type SalesDataShipmentCommentSearchResultInterface =
  typeof SalesDataShipmentCommentSearchResultInterfaceSchema.infer

export const SalesDataShipmentCreationArgumentsExtensionInterfaceSchema = type({
  'ext_location_id?': 'string',
  'ext_return_shipment_id?': 'string',
  'ext_shipment_id?': 'string',
  'ext_tracking_reference?': 'string',
  'ext_tracking_url?': 'string',
  'shipping_label?': 'string',
})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCreationArgumentsInterface',
  )
  .configure({ ref: 'sales-data-shipment-creation-arguments-extension-interface' })

export type SalesDataShipmentCreationArgumentsExtensionInterface =
  typeof SalesDataShipmentCreationArgumentsExtensionInterfaceSchema.infer

export const SalesDataShipmentCreationArgumentsInterfaceSchema = type({
  'extension_attributes?': SalesDataShipmentCreationArgumentsExtensionInterfaceSchema,
})
  .describe('Interface for creation arguments for Shipment.')
  .configure({ ref: 'sales-data-shipment-creation-arguments-interface' })

export type SalesDataShipmentCreationArgumentsInterface =
  typeof SalesDataShipmentCreationArgumentsInterfaceSchema.infer

export const SalesDataShipmentExtensionInterfaceSchema = type({
  'ext_location_id?': 'string',
  'ext_return_shipment_id?': 'string',
  'ext_shipment_id?': 'string',
  'ext_tracking_reference?': 'string',
  'ext_tracking_url?': 'string',
})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentInterface')
  .configure({ ref: 'sales-data-shipment-extension-interface' })

export type SalesDataShipmentExtensionInterface =
  typeof SalesDataShipmentExtensionInterfaceSchema.infer

export const SalesDataShipmentItemExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemInterface')
  .configure({ ref: 'sales-data-shipment-item-extension-interface' })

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
})
  .describe(
    'Shipment item interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A product is an item in a shipment.',
  )
  .configure({ ref: 'sales-data-shipment-item-interface' })

export type SalesDataShipmentItemInterface = typeof SalesDataShipmentItemInterfaceSchema.infer

export const SalesDataShipmentPackageExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageInterface',
  )
  .configure({ ref: 'sales-data-shipment-package-extension-interface' })

export type SalesDataShipmentPackageExtensionInterface =
  typeof SalesDataShipmentPackageExtensionInterfaceSchema.infer

export const SalesDataShipmentPackageInterfaceSchema = type({
  'extension_attributes?': SalesDataShipmentPackageExtensionInterfaceSchema,
})
  .describe(
    'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  )
  .configure({ ref: 'sales-data-shipment-package-interface' })

export type SalesDataShipmentPackageInterface = typeof SalesDataShipmentPackageInterfaceSchema.infer

export const SalesDataShipmentTrackExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackInterface')
  .configure({ ref: 'sales-data-shipment-track-extension-interface' })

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
})
  .describe(
    'Shipment track interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. Merchants and customers can track shipments.',
  )
  .configure({ ref: 'sales-data-shipment-track-interface' })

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
})
  .describe(
    'Shipment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  )
  .configure({ ref: 'sales-data-shipment-interface' })

export type SalesDataShipmentInterface = typeof SalesDataShipmentInterfaceSchema.infer

export const SalesDataShipmentItemCreationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemCreationInterface',
  )
  .configure({ ref: 'sales-data-shipment-item-creation-extension-interface' })

export type SalesDataShipmentItemCreationExtensionInterface =
  typeof SalesDataShipmentItemCreationExtensionInterfaceSchema.infer

export const SalesDataShipmentItemCreationInterfaceSchema = type({
  'extension_attributes?': SalesDataShipmentItemCreationExtensionInterfaceSchema,
  order_item_id: type('number.integer').describe('Order item ID.'),
  qty: type('number').describe('Quantity.'),
})
  .describe('Input argument for shipment item creation Interface ShipmentItemCreationInterface')
  .configure({ ref: 'sales-data-shipment-item-creation-interface' })

export type SalesDataShipmentItemCreationInterface =
  typeof SalesDataShipmentItemCreationInterfaceSchema.infer

export const SalesDataShipmentPackageCreationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageCreationInterface',
  )
  .configure({ ref: 'sales-data-shipment-package-creation-extension-interface' })

export type SalesDataShipmentPackageCreationExtensionInterface =
  typeof SalesDataShipmentPackageCreationExtensionInterfaceSchema.infer

export const SalesDataShipmentPackageCreationInterfaceSchema = type({
  'extension_attributes?': SalesDataShipmentPackageCreationExtensionInterfaceSchema,
})
  .describe(
    'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  )
  .configure({ ref: 'sales-data-shipment-package-creation-interface' })

export type SalesDataShipmentPackageCreationInterface =
  typeof SalesDataShipmentPackageCreationInterfaceSchema.infer

export const SalesDataShipmentSearchResultInterfaceSchema = type({
  items: type(SalesDataShipmentInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe(
    'Shipment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  )
  .configure({ ref: 'sales-data-shipment-search-result-interface' })

export type SalesDataShipmentSearchResultInterface =
  typeof SalesDataShipmentSearchResultInterfaceSchema.infer

export const SalesDataShipmentTrackCreationExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackCreationInterface',
  )
  .configure({ ref: 'sales-data-shipment-track-creation-extension-interface' })

export type SalesDataShipmentTrackCreationExtensionInterface =
  typeof SalesDataShipmentTrackCreationExtensionInterfaceSchema.infer

export const SalesDataShipmentTrackCreationInterfaceSchema = type({
  carrier_code: type('string').describe('Carrier code.'),
  'extension_attributes?': SalesDataShipmentTrackCreationExtensionInterfaceSchema,
  title: type('string').describe('Title.'),
  track_number: type('string').describe('Track number.'),
})
  .describe('Shipment Track Creation interface.')
  .configure({ ref: 'sales-data-shipment-track-creation-interface' })

export type SalesDataShipmentTrackCreationInterface =
  typeof SalesDataShipmentTrackCreationInterfaceSchema.infer

export const SalesDataTransactionExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TransactionInterface')
  .configure({ ref: 'sales-data-transaction-extension-interface' })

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
})
  .export()
  .SalesDataTransactionInterfaceSchema.configure({ ref: 'sales-data-transaction-interface' })

export type SalesDataTransactionInterface = typeof SalesDataTransactionInterfaceSchema.infer

export const SalesDataTransactionSearchResultInterfaceSchema = type({
  items: type(SalesDataTransactionInterfaceSchema).array().describe('Array of collection items.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe(
    'Transaction search result interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
  )
  .configure({ ref: 'sales-data-transaction-search-result-interface' })

export type SalesDataTransactionSearchResultInterface =
  typeof SalesDataTransactionSearchResultInterfaceSchema.infer

export const SalesRuleDataConditionExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\ConditionInterface')
  .configure({ ref: 'sales-rule-data-condition-extension-interface' })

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
})
  .export()
  .SalesRuleDataConditionInterfaceSchema.configure({ ref: 'sales-rule-data-condition-interface' })

export type SalesRuleDataConditionInterface = typeof SalesRuleDataConditionInterfaceSchema.infer

export const SalesRuleDataCouponExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponInterface')
  .configure({ ref: 'sales-rule-data-coupon-extension-interface' })

export type SalesRuleDataCouponExtensionInterface =
  typeof SalesRuleDataCouponExtensionInterfaceSchema.infer

export const SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema = type({})
  .describe(
    'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponGenerationSpecInterface',
  )
  .configure({ ref: 'sales-rule-data-coupon-generation-spec-extension-interface' })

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
})
  .describe('CouponGenerationSpecInterface')
  .configure({ ref: 'sales-rule-data-coupon-generation-spec-interface' })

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
})
  .describe('Interface CouponInterface')
  .configure({ ref: 'sales-rule-data-coupon-interface' })

export type SalesRuleDataCouponInterface = typeof SalesRuleDataCouponInterfaceSchema.infer

export const SalesRuleDataCouponMassDeleteResultInterfaceSchema = type({
  failed_items: type('string[]').describe('List of failed items.'),
  missing_items: type('string[]').describe('List of missing items.'),
})
  .describe('Coupon mass delete results interface.')
  .configure({ ref: 'sales-rule-data-coupon-mass-delete-result-interface' })

export type SalesRuleDataCouponMassDeleteResultInterface =
  typeof SalesRuleDataCouponMassDeleteResultInterfaceSchema.infer

export const SalesRuleDataCouponSearchResultInterfaceSchema = type({
  items: type(SalesRuleDataCouponInterfaceSchema).array().describe('Rules.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('')
  .configure({ ref: 'sales-rule-data-coupon-search-result-interface' })

export type SalesRuleDataCouponSearchResultInterface =
  typeof SalesRuleDataCouponSearchResultInterfaceSchema.infer

export const SalesRuleDataRuleExtensionInterfaceSchema = type({
  'reward_points_delta?': 'number.integer',
})
  .describe('ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleInterface')
  .configure({ ref: 'sales-rule-data-rule-extension-interface' })

export type SalesRuleDataRuleExtensionInterface =
  typeof SalesRuleDataRuleExtensionInterfaceSchema.infer

export const SalesRuleDataRuleLabelExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleLabelInterface')
  .configure({ ref: 'sales-rule-data-rule-label-extension-interface' })

export type SalesRuleDataRuleLabelExtensionInterface =
  typeof SalesRuleDataRuleLabelExtensionInterfaceSchema.infer

export const SalesRuleDataRuleLabelInterfaceSchema = type({
  'extension_attributes?': SalesRuleDataRuleLabelExtensionInterfaceSchema,
  store_id: type('number.integer').describe('StoreId'),
  store_label: type('string').describe('The label for the store'),
})
  .describe('Interface RuleLabelInterface')
  .configure({ ref: 'sales-rule-data-rule-label-interface' })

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
})
  .describe('Interface RuleInterface')
  .configure({ ref: 'sales-rule-data-rule-interface' })

export type SalesRuleDataRuleInterface = typeof SalesRuleDataRuleInterfaceSchema.infer

export const SalesRuleDataRuleSearchResultInterfaceSchema = type({
  items: type(SalesRuleDataRuleInterfaceSchema).array().describe('Rules.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('')
  .configure({ ref: 'sales-rule-data-rule-search-result-interface' })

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
})
  .describe('SharedCatalogInterface interface.')
  .configure({ ref: 'shared-catalog-data-shared-catalog-interface' })

export type SharedCatalogDataSharedCatalogInterface =
  typeof SharedCatalogDataSharedCatalogInterfaceSchema.infer

export const SharedCatalogDataSearchResultsInterfaceSchema = type({
  items: type(SharedCatalogDataSharedCatalogInterfaceSchema)
    .array()
    .describe('Shared Catalog list.'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for Shared Catalog search results.')
  .configure({ ref: 'shared-catalog-data-search-results-interface' })

export type SharedCatalogDataSearchResultsInterface =
  typeof SharedCatalogDataSearchResultsInterfaceSchema.infer

export const StoreDataGroupExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\GroupInterface')
  .configure({ ref: 'store-data-group-extension-interface' })

export type StoreDataGroupExtensionInterface = typeof StoreDataGroupExtensionInterfaceSchema.infer

export const StoreDataGroupInterfaceSchema = type({
  code: type('string').describe('Group code.'),
  default_store_id: 'number.integer',
  'extension_attributes?': StoreDataGroupExtensionInterfaceSchema,
  id: 'number.integer',
  name: 'string',
  root_category_id: 'number.integer',
  website_id: 'number.integer',
})
  .describe('Group interface')
  .configure({ ref: 'store-data-group-interface' })

export type StoreDataGroupInterface = typeof StoreDataGroupInterfaceSchema.infer

export const StoreDataStoreConfigExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreConfigInterface')
  .configure({ ref: 'store-data-store-config-extension-interface' })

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
})
  .describe('StoreConfig interface')
  .configure({ ref: 'store-data-store-config-interface' })

export type StoreDataStoreConfigInterface = typeof StoreDataStoreConfigInterfaceSchema.infer

export const StoreDataStoreExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreInterface')
  .configure({ ref: 'store-data-store-extension-interface' })

export type StoreDataStoreExtensionInterface = typeof StoreDataStoreExtensionInterfaceSchema.infer

export const StoreDataStoreInterfaceSchema = type({
  code: 'string',
  'extension_attributes?': StoreDataStoreExtensionInterfaceSchema,
  id: 'number.integer',
  name: type('string').describe('Store name'),
  store_group_id: 'number.integer',
  website_id: 'number.integer',
})
  .describe('Store interface')
  .configure({ ref: 'store-data-store-interface' })

export type StoreDataStoreInterface = typeof StoreDataStoreInterfaceSchema.infer

export const StoreDataWebsiteExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\WebsiteInterface')
  .configure({ ref: 'store-data-website-extension-interface' })

export type StoreDataWebsiteExtensionInterface =
  typeof StoreDataWebsiteExtensionInterfaceSchema.infer

export const StoreDataWebsiteInterfaceSchema = type({
  code: 'string',
  default_group_id: 'number.integer',
  'extension_attributes?': StoreDataWebsiteExtensionInterfaceSchema,
  id: 'number.integer',
  name: type('string').describe('Website name'),
})
  .describe('Website interface')
  .configure({ ref: 'store-data-website-interface' })

export type StoreDataWebsiteInterface = typeof StoreDataWebsiteInterfaceSchema.infer

export const TaxDataTaxClassExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxClassInterface')
  .configure({ ref: 'tax-data-tax-class-extension-interface' })

export type TaxDataTaxClassExtensionInterface = typeof TaxDataTaxClassExtensionInterfaceSchema.infer

export const TaxDataTaxClassInterfaceSchema = type({
  'class_id?': type('number.integer').describe('Tax class ID.'),
  class_name: type('string').describe('Tax class name.'),
  class_type: type('string').describe('Tax class type.'),
  'extension_attributes?': TaxDataTaxClassExtensionInterfaceSchema,
})
  .describe('Tax class interface.')
  .configure({ ref: 'tax-data-tax-class-interface' })

export type TaxDataTaxClassInterface = typeof TaxDataTaxClassInterfaceSchema.infer

export const TaxDataTaxClassSearchResultsInterfaceSchema = type({
  items: type(TaxDataTaxClassInterfaceSchema).array().describe('Items'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for tax class search results.')
  .configure({ ref: 'tax-data-tax-class-search-results-interface' })

export type TaxDataTaxClassSearchResultsInterface =
  typeof TaxDataTaxClassSearchResultsInterfaceSchema.infer

export const TaxDataTaxRateExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateInterface')
  .configure({ ref: 'tax-data-tax-rate-extension-interface' })

export type TaxDataTaxRateExtensionInterface = typeof TaxDataTaxRateExtensionInterfaceSchema.infer

export const TaxDataTaxRateTitleExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateTitleInterface')
  .configure({ ref: 'tax-data-tax-rate-title-extension-interface' })

export type TaxDataTaxRateTitleExtensionInterface =
  typeof TaxDataTaxRateTitleExtensionInterfaceSchema.infer

export const TaxDataTaxRateTitleInterfaceSchema = type({
  'extension_attributes?': TaxDataTaxRateTitleExtensionInterfaceSchema,
  store_id: type('string').describe('Store id'),
  value: type('string').describe('Title value'),
})
  .describe('Tax rate title interface.')
  .configure({ ref: 'tax-data-tax-rate-title-interface' })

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
})
  .describe('Tax rate interface.')
  .configure({ ref: 'tax-data-tax-rate-interface' })

export type TaxDataTaxRateInterface = typeof TaxDataTaxRateInterfaceSchema.infer

export const TaxDataTaxRateSearchResultsInterfaceSchema = type({
  items: type(TaxDataTaxRateInterfaceSchema).array().describe('Items'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for tax rate search results.')
  .configure({ ref: 'tax-data-tax-rate-search-results-interface' })

export type TaxDataTaxRateSearchResultsInterface =
  typeof TaxDataTaxRateSearchResultsInterfaceSchema.infer

export const TaxDataTaxRuleExtensionInterfaceSchema = type({})
  .describe('ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRuleInterface')
  .configure({ ref: 'tax-data-tax-rule-extension-interface' })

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
})
  .describe('Tax rule interface.')
  .configure({ ref: 'tax-data-tax-rule-interface' })

export type TaxDataTaxRuleInterface = typeof TaxDataTaxRuleInterfaceSchema.infer

export const TaxDataTaxRuleSearchResultsInterfaceSchema = type({
  items: type(TaxDataTaxRuleInterfaceSchema).array().describe('Items'),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: type('number.integer').describe('Total count.'),
})
  .describe('Interface for tax rule search results.')
  .configure({ ref: 'tax-data-tax-rule-search-results-interface' })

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
})
  .describe('Temando Quote Collection Point Interface – Checkout/Quoting')
  .configure({ ref: 'temando-shipping-data-collection-point-quote-collection-point-interface' })

export type TemandoShippingDataCollectionPointQuoteCollectionPointInterface =
  typeof TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema.infer

export const TemandoShippingDataCollectionPointSearchRequestInterfaceSchema = type({
  country_id: 'string',
  pending: 'boolean',
  postcode: 'string',
  shipping_address_id: 'number.integer',
})
  .describe('Temando Collection Point Search Request Interface')
  .configure({ ref: 'temando-shipping-data-collection-point-search-request-interface' })

export type TemandoShippingDataCollectionPointSearchRequestInterface =
  typeof TemandoShippingDataCollectionPointSearchRequestInterfaceSchema.infer

export const AmazonPaymentAddressManagementV1GetBillingAddressPutAmazonpaymentaddressmanagementv1getbillingaddressputbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(type({ addressConsentToken: 'string' })) },
      'application/xml': { schema: resolver(type({ addressConsentToken: 'string' })) },
    },
  }
export const BundleProductLinkManagementV1SaveChildPutBundleproductlinkmanagementv1savechildputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ linkedProduct: BundleDataLinkInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(type({ linkedProduct: BundleDataLinkInterfaceSchema })),
      },
    },
  }
export const BundleProductOptionManagementV1SavePostBundleproductoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(type({ option: BundleDataOptionInterfaceSchema })) },
      'application/xml': { schema: resolver(type({ option: BundleDataOptionInterfaceSchema })) },
    },
  }
export const CatalogBasePriceStorageV1GetPostCatalogbasepricestoragev1getpostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ skus: 'string[]' })) },
    'application/xml': { schema: resolver(type({ skus: 'string[]' })) },
  },
}
export const CatalogCategoryLinkRepositoryV1SavePostCatalogcategorylinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(type({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })),
      },
    },
  }
export const CatalogCategoryRepositoryV1SavePostCatalogcategoryrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ category: CatalogDataCategoryInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(type({ category: CatalogDataCategoryInterfaceSchema })),
      },
    },
  }
export const CatalogProductAttributeGroupRepositoryV1SavePostCatalogproductattributegrouprepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ group: EavDataAttributeGroupInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(type({ group: EavDataAttributeGroupInterfaceSchema })),
      },
    },
  }
export const CatalogProductAttributeMediaGalleryManagementV1CreatePostCatalogproductattributemediagallerymanagementv1createpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
        ),
      },
    },
  }
export const CatalogProductAttributeRepositoryV1SavePostCatalogproductattributerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ attribute: CatalogDataProductAttributeInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(type({ attribute: CatalogDataProductAttributeInterfaceSchema })),
      },
    },
  }
export const CatalogProductCustomOptionRepositoryV1SavePostCatalogproductcustomoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ option: CatalogDataProductCustomOptionInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(type({ option: CatalogDataProductCustomOptionInterfaceSchema })),
      },
    },
  }
export const CatalogProductRepositoryV1SavePostCatalogproductrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' }),
      ),
    },
    'application/xml': {
      schema: resolver(
        type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' }),
      ),
    },
  },
}
export const CatalogProductWebsiteLinkRepositoryV1SavePostCatalogproductwebsitelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
        ),
      },
    },
  }
export const CatalogSpecialPriceStorageV1UpdatePostCatalogspecialpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() })),
      },
      'application/xml': {
        schema: resolver(type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() })),
      },
    },
  }
export const CatalogTierPriceStorageV1UpdatePostCatalogtierpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })),
      },
      'application/xml': {
        schema: resolver(type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() })),
      },
    },
  }
export const CheckoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutguestpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({
            'billingAddress?': QuoteDataAddressInterfaceSchema,
            email: 'string',
            paymentMethod: QuoteDataPaymentInterfaceSchema,
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({
            'billingAddress?': QuoteDataAddressInterfaceSchema,
            email: 'string',
            paymentMethod: QuoteDataPaymentInterfaceSchema,
          }),
        ),
      },
    },
  }
export const CheckoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({
            'billingAddress?': QuoteDataAddressInterfaceSchema,
            paymentMethod: QuoteDataPaymentInterfaceSchema,
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({
            'billingAddress?': QuoteDataAddressInterfaceSchema,
            paymentMethod: QuoteDataPaymentInterfaceSchema,
          }),
        ),
      },
    },
  }
export const CheckoutShippingInformationManagementV1SaveAddressInformationPostCheckoutshippinginformationmanagementv1saveaddressinformationpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
        ),
      },
    },
  }
export const CheckoutTotalsInformationManagementV1CalculatePostCheckouttotalsinformationmanagementv1calculatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
        ),
      },
    },
  }
export const CmsBlockRepositoryV1SavePostCmsblockrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ block: CmsDataBlockInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ block: CmsDataBlockInterfaceSchema })) },
  },
}
export const CmsPageRepositoryV1SavePostCmspagerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ page: CmsDataPageInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ page: CmsDataPageInterfaceSchema })) },
  },
}
export const CompanyCompanyRepositoryV1SavePostCompanycompanyrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ company: CompanyDataCompanyInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ company: CompanyDataCompanyInterfaceSchema })) },
  },
}
export const CompanyCreditCreditBalanceManagementV1DecreasePostCompanycreditcreditbalancemanagementv1decreasepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({
            'comment?': type('string').describe('[optional]'),
            currency: 'string',
            operationType: 'number.integer',
            'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
            value: 'number',
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({
            'comment?': type('string').describe('[optional]'),
            currency: 'string',
            operationType: 'number.integer',
            'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
            value: 'number',
          }),
        ),
      },
    },
  }
export const CompanyRoleRepositoryV1SavePostCompanyrolerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ role: CompanyDataRoleInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ role: CompanyDataRoleInterfaceSchema })) },
  },
}
export const CompanyTeamRepositoryV1CreatePostCompanyteamrepositoryv1createpostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ team: CompanyDataTeamInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ team: CompanyDataTeamInterfaceSchema })) },
  },
}
export const ConfigurableProductOptionRepositoryV1SavePostConfigurableproductoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ option: ConfigurableProductDataOptionInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(type({ option: ConfigurableProductDataOptionInterfaceSchema })),
      },
    },
  }
export const CustomerAccountManagementV1ActivateByIdPutCustomeraccountmanagementv1activatebyidputbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(type({ confirmationKey: 'string' })) },
      'application/xml': { schema: resolver(type({ confirmationKey: 'string' })) },
    },
  }
export const CustomerCustomerRepositoryV1SavePutCustomercustomerrepositoryv1saveputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' }),
        ),
      },
    },
  }
export const CustomerGroupRepositoryV1SavePostCustomergrouprepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ group: CustomerDataGroupInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ group: CustomerDataGroupInterfaceSchema })) },
  },
}
export const DownloadableLinkRepositoryV1SavePostDownloadablelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ 'isGlobalScopeContent?': 'boolean', link: DownloadableDataLinkInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ 'isGlobalScopeContent?': 'boolean', link: DownloadableDataLinkInterfaceSchema }),
        ),
      },
    },
  }
export const DownloadableSampleRepositoryV1SavePostDownloadablesamplerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({
            'isGlobalScopeContent?': 'boolean',
            sample: DownloadableDataSampleInterfaceSchema,
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({
            'isGlobalScopeContent?': 'boolean',
            sample: DownloadableDataSampleInterfaceSchema,
          }),
        ),
      },
    },
  }
export const EavAttributeSetRepositoryV1SavePutEavattributesetrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(type({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    },
    'application/xml': {
      schema: resolver(type({ attributeSet: EavDataAttributeSetInterfaceSchema })),
    },
  },
}
export const GiftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostGiftcardaccountguestgiftcardaccountmanagementv1addgiftcardpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }),
        ),
      },
    },
  }
export const GiftMessageCartRepositoryV1SavePostGiftmessagecartrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(type({ giftMessage: GiftMessageDataMessageInterfaceSchema })),
      },
    },
  }
export const GiftRegistryShippingMethodManagementV1EstimateByRegistryIdPostGiftregistryshippingmethodmanagementv1estimatebyregistryidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ registryId: type('number.integer').describe('The estimate registry id') }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ registryId: type('number.integer').describe('The estimate registry id') }),
        ),
      },
    },
  }
export const GiftWrappingWrappingRepositoryV1SavePostGiftwrappingwrappingrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ data: GiftWrappingDataWrappingInterfaceSchema, 'storeId?': 'number.integer' }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ data: GiftWrappingDataWrappingInterfaceSchema, 'storeId?': 'number.integer' }),
        ),
      },
    },
  }
export const IntegrationAdminTokenServiceV1CreateAdminAccessTokenPostIntegrationadmintokenservicev1createadminaccesstokenpostbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(type({ password: 'string', username: 'string' })) },
      'application/xml': { schema: resolver(type({ password: 'string', username: 'string' })) },
    },
  }
export const QuoteBillingAddressManagementV1AssignPostQuotebillingaddressmanagementv1assignpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }),
        ),
      },
    },
  }
export const QuoteCartItemRepositoryV1SavePostQuotecartitemrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ cartItem: QuoteDataCartItemInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ cartItem: QuoteDataCartItemInterfaceSchema })) },
  },
}
export const QuoteCartManagementV1AssignCustomerPutQuotecartmanagementv1assigncustomerputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({
            customerId: type('number.integer').describe('The customer ID.'),
            storeId: 'number.integer',
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({
            customerId: type('number.integer').describe('The customer ID.'),
            storeId: 'number.integer',
          }),
        ),
      },
    },
  }
export const QuoteCartManagementV1PlaceOrderPutQuotecartmanagementv1placeorderputbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })),
    },
    'application/xml': {
      schema: resolver(type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema })),
    },
  },
}
export const QuoteCartRepositoryV1SavePutQuotecartrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ quote: QuoteDataCartInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ quote: QuoteDataCartInterfaceSchema })) },
  },
}
export const QuoteCartTotalManagementV1CollectTotalsPutQuotecarttotalmanagementv1collecttotalsputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({
            'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
            paymentMethod: QuoteDataPaymentInterfaceSchema,
            'shippingCarrierCode?': type('string').describe('The carrier code.'),
            'shippingMethodCode?': type('string').describe('The shipping method code.'),
          }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({
            'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
            paymentMethod: QuoteDataPaymentInterfaceSchema,
            'shippingCarrierCode?': type('string').describe('The carrier code.'),
            'shippingMethodCode?': type('string').describe('The shipping method code.'),
          }),
        ),
      },
    },
  }
export const QuotePaymentMethodManagementV1SetPutQuotepaymentmethodmanagementv1setputbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(type({ method: QuoteDataPaymentInterfaceSchema })) },
      'application/xml': { schema: resolver(type({ method: QuoteDataPaymentInterfaceSchema })) },
    },
  }
export const QuoteShipmentEstimationV1EstimateByExtendedAddressPostQuoteshipmentestimationv1estimatebyextendedaddresspostbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(type({ address: QuoteDataAddressInterfaceSchema })) },
      'application/xml': { schema: resolver(type({ address: QuoteDataAddressInterfaceSchema })) },
    },
  }
export const QuoteShippingMethodManagementV1EstimateByAddressIdPostQuoteshippingmethodmanagementv1estimatebyaddressidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ addressId: type('number.integer').describe('The estimate address id') }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ addressId: type('number.integer').describe('The estimate address id') }),
        ),
      },
    },
  }
export const RmaRmaManagementV1SaveRmaPostRmarmamanagementv1savermapostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ rmaDataObject: RmaDataRmaInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ rmaDataObject: RmaDataRmaInterfaceSchema })) },
  },
}
export const SalesOrderRepositoryV1SavePostSalesorderrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ entity: SalesDataOrderInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ entity: SalesDataOrderInterfaceSchema })) },
  },
}
export const SalesRuleCouponRepositoryV1SavePostSalesrulecouponrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ coupon: SalesRuleDataCouponInterfaceSchema })),
      },
      'application/xml': { schema: resolver(type({ coupon: SalesRuleDataCouponInterfaceSchema })) },
    },
  }
export const SalesRuleRuleRepositoryV1SavePostSalesrulerulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ rule: SalesRuleDataRuleInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ rule: SalesRuleDataRuleInterfaceSchema })) },
  },
}
export const SharedCatalogCategoryManagementV1AssignCategoriesPostSharedcatalogcategorymanagementv1assigncategoriespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ categories: type(CatalogDataCategoryInterfaceSchema).array() })),
      },
      'application/xml': {
        schema: resolver(type({ categories: type(CatalogDataCategoryInterfaceSchema).array() })),
      },
    },
  }
export const SharedCatalogCompanyManagementV1AssignCompaniesPostSharedcatalogcompanymanagementv1assigncompaniespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ companies: type(CompanyDataCompanyInterfaceSchema).array() })),
      },
      'application/xml': {
        schema: resolver(type({ companies: type(CompanyDataCompanyInterfaceSchema).array() })),
      },
    },
  }
export const SharedCatalogProductManagementV1AssignProductsPostSharedcatalogproductmanagementv1assignproductspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ products: type(CatalogDataProductInterfaceSchema).array() })),
      },
      'application/xml': {
        schema: resolver(type({ products: type(CatalogDataProductInterfaceSchema).array() })),
      },
    },
  }
export const SharedCatalogSharedCatalogRepositoryV1SavePostSharedcatalogsharedcatalogrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })),
      },
      'application/xml': {
        schema: resolver(type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })),
      },
    },
  }
export const TaxTaxClassRepositoryV1SavePostTaxtaxclassrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ taxClass: TaxDataTaxClassInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ taxClass: TaxDataTaxClassInterfaceSchema })) },
  },
}
export const TaxTaxRateRepositoryV1SavePostTaxtaxraterepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ taxRate: TaxDataTaxRateInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ taxRate: TaxDataTaxRateInterfaceSchema })) },
  },
}
export const TaxTaxRuleRepositoryV1SavePostTaxtaxrulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ rule: TaxDataTaxRuleInterfaceSchema })) },
    'application/xml': { schema: resolver(type({ rule: TaxDataTaxRuleInterfaceSchema })) },
  },
}
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SaveSearchRequestPutTemandoshippingcollectionpointcartcollectionpointmanagementv1savesearchrequestputbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(type({ countryId: 'string', postcode: 'string' })) },
      'application/xml': { schema: resolver(type({ countryId: 'string', postcode: 'string' })) },
    },
  }
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPostTemandoshippingcollectionpointcartcollectionpointmanagementv1selectcollectionpointpostbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(type({ entityId: 'number.integer' })) },
      'application/xml': { schema: resolver(type({ entityId: 'number.integer' })) },
    },
  }
export const TemandoShippingQuoteCartCheckoutFieldManagementV1SaveCheckoutFieldsPostTemandoshippingquotecartcheckoutfieldmanagementv1savecheckoutfieldspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() }),
        ),
      },
      'application/xml': {
        schema: resolver(
          type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() }),
        ),
      },
    },
  }
export const TemandoShippingQuoteCartDeliveryOptionManagementV1SavePostTemandoshippingquotecartdeliveryoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': { schema: resolver(type({ selectedOption: 'string' })) },
      'application/xml': { schema: resolver(type({ selectedOption: 'string' })) },
    },
  }
