import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const AnalyticsDataLinkInterfaceSchema = Schema.Struct({
  initialization_vector: Schema.String,
  url: Schema.String,
})
  .annotate({
    description:
      'Interface LinkInterface Represents link with collected data and initialized vector for decryption.',
  })
  .annotate({ identifier: 'analytics-data-link-interface' })

export type AnalyticsDataLinkInterface = Schema.Schema.Type<typeof AnalyticsDataLinkInterfaceSchema>

export const AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\BulkSummaryInterface',
  })
  .annotate({ identifier: 'asynchronous-operations-data-bulk-summary-extension-interface' })

export type AsynchronousOperationsDataBulkSummaryExtensionInterface = Schema.Schema.Type<
  typeof AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema
>

export const AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema = Schema.Struct({
  error_code: Schema.Number.check(Schema.isInt()).annotate({ description: 'Error code' }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' }),
  result_message: Schema.String.annotate({ description: 'Result message' }),
  status: Schema.Number.check(Schema.isInt()).annotate({ description: 'Operation status' }),
})
  .annotate({
    description:
      "Getter Class OperationsStatusInterface Instead of OperationInterface this class don't provide all operation data and not responsive to set any data, just to get operation data without serialized_data and result_serialized_data",
  })
  .annotate({ identifier: 'asynchronous-operations-data-summary-operation-status-interface' })

export type AsynchronousOperationsDataSummaryOperationStatusInterface = Schema.Schema.Type<
  typeof AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema
>

export const AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema = Schema.Struct({
  bulk_id: Schema.String.annotate({ description: 'Bulk uuid' }),
  description: Schema.String.annotate({ description: 'Bulk description' }),
  extension_attributes: Schema.optionalKey(
    AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema,
  ),
  operation_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of operations scheduled in scope of this bulk',
  }),
  operations_list: Schema.Array(
    AsynchronousOperationsDataSummaryOperationStatusInterfaceSchema,
  ).annotate({ description: 'List of operation with statuses (short data).' }),
  start_time: Schema.String.annotate({ description: 'Bulk scheduled time' }),
  user_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'User id' }),
})
  .annotate({
    description:
      'Interface BulkStatusInterface Bulk summary data with list of operations items summary data.',
  })
  .annotate({ identifier: 'asynchronous-operations-data-bulk-operations-status-interface' })

export type AsynchronousOperationsDataBulkOperationsStatusInterface = Schema.Schema.Type<
  typeof AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema
>

export const AsynchronousOperationsDataOperationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\AsynchronousOperations\\Api\\Data\\OperationInterface',
  })
  .annotate({ identifier: 'asynchronous-operations-data-operation-extension-interface' })

export type AsynchronousOperationsDataOperationExtensionInterface = Schema.Schema.Type<
  typeof AsynchronousOperationsDataOperationExtensionInterfaceSchema
>

export const AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema = Schema.Struct({
  bulk_uuid: Schema.String.annotate({ description: 'Bulk uuid' }),
  error_code: Schema.Number.check(Schema.isInt()).annotate({ description: 'Error code' }),
  extension_attributes: Schema.optionalKey(
    AsynchronousOperationsDataOperationExtensionInterfaceSchema,
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' }),
  result_message: Schema.String.annotate({ description: 'Result message' }),
  result_serialized_data: Schema.String.annotate({ description: 'Serialized Data' }),
  serialized_data: Schema.String.annotate({ description: 'Data' }),
  status: Schema.Number.check(Schema.isInt()).annotate({ description: 'Operation status' }),
  topic_name: Schema.String.annotate({ description: 'Queue Topic' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'asynchronous-operations-data-detailed-operation-status-interface' })

export type AsynchronousOperationsDataDetailedOperationStatusInterface = Schema.Schema.Type<
  typeof AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema
>

export const AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema = Schema.Struct({
  bulk_id: Schema.String.annotate({ description: 'Bulk uuid' }),
  description: Schema.String.annotate({ description: 'Bulk description' }),
  extension_attributes: Schema.optionalKey(
    AsynchronousOperationsDataBulkSummaryExtensionInterfaceSchema,
  ),
  operation_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of operations scheduled in scope of this bulk',
  }),
  operations_list: Schema.Array(
    AsynchronousOperationsDataDetailedOperationStatusInterfaceSchema,
  ).annotate({ description: 'Operations list.' }),
  start_time: Schema.String.annotate({ description: 'Bulk scheduled time' }),
  user_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'User id' }),
})
  .annotate({
    description:
      'Interface BulkStatusInterface Bulk summary data with list of operations items full data.',
  })
  .annotate({
    identifier: 'asynchronous-operations-data-detailed-bulk-operations-status-interface',
  })

export type AsynchronousOperationsDataDetailedBulkOperationsStatusInterface = Schema.Schema.Type<
  typeof AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema
>

export const BundleDataBundleOptionExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\BundleOptionInterface',
  })
  .annotate({ identifier: 'bundle-data-bundle-option-extension-interface' })

export type BundleDataBundleOptionExtensionInterface = Schema.Schema.Type<
  typeof BundleDataBundleOptionExtensionInterfaceSchema
>

export const BundleDataBundleOptionInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(BundleDataBundleOptionExtensionInterfaceSchema),
  option_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Bundle option id.' }),
  option_qty: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Bundle option quantity.',
  }),
  option_selections: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Bundle option selection ids.',
  }),
})
  .annotate({ description: 'Interface BundleOptionInterface' })
  .annotate({ identifier: 'bundle-data-bundle-option-interface' })

export type BundleDataBundleOptionInterface = Schema.Schema.Type<
  typeof BundleDataBundleOptionInterfaceSchema
>

export const BundleDataLinkExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\LinkInterface',
  })
  .annotate({ identifier: 'bundle-data-link-extension-interface' })

export type BundleDataLinkExtensionInterface = Schema.Schema.Type<
  typeof BundleDataLinkExtensionInterfaceSchema
>

export const BundleDataLinkInterfaceSchema = Schema.Struct({
  can_change_quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Whether quantity could be changed',
    }),
  ),
  extension_attributes: Schema.optionalKey(BundleDataLinkExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The identifier' })),
  is_default: Schema.Boolean.annotate({ description: 'Is default' }),
  option_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Option id' }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Position' }),
  ),
  price: Schema.Number.annotate({ description: 'Price' }),
  price_type: Schema.Number.check(Schema.isInt()).annotate({ description: 'Price type' }),
  qty: Schema.optionalKey(Schema.Number.annotate({ description: 'Qty' })),
  sku: Schema.optionalKey(Schema.String.annotate({ description: 'Linked product sku' })),
})
  .annotate({ description: 'Interface LinkInterface' })
  .annotate({ identifier: 'bundle-data-link-interface' })

export type BundleDataLinkInterface = Schema.Schema.Type<typeof BundleDataLinkInterfaceSchema>

export const BundleDataOptionExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionInterface',
  })
  .annotate({ identifier: 'bundle-data-option-extension-interface' })

export type BundleDataOptionExtensionInterface = Schema.Schema.Type<
  typeof BundleDataOptionExtensionInterfaceSchema
>

export const BundleDataOptionInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(BundleDataOptionExtensionInterfaceSchema),
  option_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Option id' }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Option position' }),
  ),
  product_links: Schema.optionalKey(
    Schema.Array(BundleDataLinkInterfaceSchema).annotate({ description: 'Product links' }),
  ),
  required: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is required option' })),
  sku: Schema.optionalKey(Schema.String.annotate({ description: 'Product sku' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Option title' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Input type' })),
})
  .annotate({ description: 'Interface OptionInterface' })
  .annotate({ identifier: 'bundle-data-option-interface' })

export type BundleDataOptionInterface = Schema.Schema.Type<typeof BundleDataOptionInterfaceSchema>

export const BundleDataOptionTypeExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Bundle\\Api\\Data\\OptionTypeInterface',
  })
  .annotate({ identifier: 'bundle-data-option-type-extension-interface' })

export type BundleDataOptionTypeExtensionInterface = Schema.Schema.Type<
  typeof BundleDataOptionTypeExtensionInterfaceSchema
>

export const BundleDataOptionTypeInterfaceSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Type code' }),
  extension_attributes: Schema.optionalKey(BundleDataOptionTypeExtensionInterfaceSchema),
  label: Schema.String.annotate({ description: 'Type label' }),
})
  .annotate({ description: 'Interface OptionTypeInterface' })
  .annotate({ identifier: 'bundle-data-option-type-interface' })

export type BundleDataOptionTypeInterface = Schema.Schema.Type<
  typeof BundleDataOptionTypeInterfaceSchema
>

export const CatalogDataBasePriceExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\BasePriceInterface',
  })
  .annotate({ identifier: 'catalog-data-base-price-extension-interface' })

export type CatalogDataBasePriceExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataBasePriceExtensionInterfaceSchema
>

export const CatalogDataBasePriceInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogDataBasePriceExtensionInterfaceSchema),
  price: Schema.Number.annotate({ description: 'Price.' }),
  sku: Schema.String.annotate({ description: 'SKU.' }),
  store_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Store id.' }),
})
  .annotate({ description: 'Price interface.' })
  .annotate({ identifier: 'catalog-data-base-price-interface' })

export type CatalogDataBasePriceInterface = Schema.Schema.Type<
  typeof CatalogDataBasePriceInterfaceSchema
>

export const FrameworkAttributeInterfaceSchema = Schema.Struct({
  attribute_code: Schema.String.annotate({ description: 'Attribute code' }),
  value: Schema.String.annotate({ description: 'Attribute value' }),
})
  .annotate({ description: 'Interface for custom attribute value.' })
  .annotate({ identifier: 'framework-attribute-interface' })

export type FrameworkAttributeInterface = Schema.Schema.Type<
  typeof FrameworkAttributeInterfaceSchema
>

export const CatalogDataEavAttributeExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\EavAttributeInterface',
  })
  .annotate({ identifier: 'catalog-data-eav-attribute-extension-interface' })

export type CatalogDataEavAttributeExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataEavAttributeExtensionInterfaceSchema
>

export const EavDataAttributeFrontendLabelInterfaceSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Option label' })),
  store_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Store id' }),
  ),
})
  .annotate({ description: 'Interface AttributeFrontendLabelInterface' })
  .annotate({ identifier: 'eav-data-attribute-frontend-label-interface' })

export type EavDataAttributeFrontendLabelInterface = Schema.Schema.Type<
  typeof EavDataAttributeFrontendLabelInterfaceSchema
>

export const EavDataAttributeOptionLabelInterfaceSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'Option label' })),
  store_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Store id' }),
  ),
})
  .annotate({ description: 'Interface AttributeOptionLabelInterface' })
  .annotate({ identifier: 'eav-data-attribute-option-label-interface' })

export type EavDataAttributeOptionLabelInterface = Schema.Schema.Type<
  typeof EavDataAttributeOptionLabelInterfaceSchema
>

export const EavDataAttributeOptionInterfaceSchema = Schema.Struct({
  is_default: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Default' })),
  label: Schema.String.annotate({ description: 'Option label' }),
  sort_order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Option order' }),
  ),
  store_labels: Schema.optionalKey(
    Schema.Array(EavDataAttributeOptionLabelInterfaceSchema).annotate({
      description: 'Option label for store scopes',
    }),
  ),
  value: Schema.String.annotate({ description: 'Option value' }),
})
  .annotate({ description: 'Created from:' })
  .annotate({ identifier: 'eav-data-attribute-option-interface' })

export type EavDataAttributeOptionInterface = Schema.Schema.Type<
  typeof EavDataAttributeOptionInterfaceSchema
>

export const EavDataAttributeValidationRuleInterfaceSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Object key' }),
  value: Schema.String.annotate({ description: 'Object value' }),
})
  .annotate({ description: 'Interface AttributeValidationRuleInterface' })
  .annotate({ identifier: 'eav-data-attribute-validation-rule-interface' })

export type EavDataAttributeValidationRuleInterface = Schema.Schema.Type<
  typeof EavDataAttributeValidationRuleInterfaceSchema
>

export const CatalogDataCategoryAttributeInterfaceSchema = Schema.Struct({
  apply_to: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Apply to value for the element' }),
  ),
  attribute_code: Schema.String.annotate({ description: 'Code of the attribute.' }),
  attribute_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the attribute.' }),
  ),
  backend_model: Schema.optionalKey(Schema.String.annotate({ description: 'Backend model' })),
  backend_type: Schema.optionalKey(Schema.String.annotate({ description: 'Backend type.' })),
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  default_frontend_label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Frontend label for default store' }),
  ),
  default_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default value for the element.' }),
  ),
  entity_type_id: Schema.String.annotate({ description: 'Entity type id' }),
  extension_attributes: Schema.optionalKey(CatalogDataEavAttributeExtensionInterfaceSchema),
  frontend_class: Schema.optionalKey(
    Schema.String.annotate({ description: 'Frontend class of attribute' }),
  ),
  frontend_input: Schema.String.annotate({ description: 'HTML for input element.' }),
  frontend_labels: Schema.Array(EavDataAttributeFrontendLabelInterfaceSchema).annotate({
    description: 'Frontend label for each store',
  }),
  is_comparable: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute can be compared on the frontend' }),
  ),
  is_filterable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It used in layered navigation' }),
  ),
  is_filterable_in_grid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is filterable in catalog product grid' }),
  ),
  is_filterable_in_search: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is used in search results layered navigation' }),
  ),
  is_html_allowed_on_front: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The HTML tags are allowed on the frontend' }),
  ),
  is_required: Schema.Boolean.annotate({ description: 'Attribute is required.' }),
  is_searchable: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute can be used in Quick Search' }),
  ),
  is_unique: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is a unique attribute' }),
  ),
  is_used_for_promo_rules: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute can be used for promo rules' }),
  ),
  is_used_in_grid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is used in catalog product grid' }),
  ),
  is_user_defined: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Current attribute has been defined by a user.' }),
  ),
  is_visible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Attribute is visible on frontend.' }),
  ),
  is_visible_in_advanced_search: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute can be used in Advanced Search' }),
  ),
  is_visible_in_grid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is visible in catalog product grid' }),
  ),
  is_visible_on_front: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute is visible on the frontend' }),
  ),
  is_wysiwyg_enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'WYSIWYG flag' })),
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'The note attribute for the element.' }),
  ),
  options: Schema.optionalKey(
    Schema.Array(EavDataAttributeOptionInterfaceSchema).annotate({
      description: 'Options of the attribute (key => value pairs for select)',
    }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Position' }),
  ),
  scope: Schema.optionalKey(Schema.String.annotate({ description: 'Attribute scope' })),
  source_model: Schema.optionalKey(Schema.String.annotate({ description: 'Source model' })),
  used_for_sort_by: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is used for sorting in product listing' }),
  ),
  used_in_product_listing: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute can be used in product listing' }),
  ),
  validation_rules: Schema.optionalKey(
    Schema.Array(EavDataAttributeValidationRuleInterfaceSchema).annotate({
      description: 'Validation rules.',
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-category-attribute-interface' })

export type CatalogDataCategoryAttributeInterface = Schema.Schema.Type<
  typeof CatalogDataCategoryAttributeInterfaceSchema
>

export const FrameworkFilterSchema = Schema.Struct({
  condition_type: Schema.optionalKey(Schema.String.annotate({ description: 'Condition type' })),
  field: Schema.String.annotate({ description: 'Field' }),
  value: Schema.String.annotate({ description: 'Value' }),
})
  .annotate({ description: 'Filter which can be used by any methods from service layer.' })
  .annotate({ identifier: 'framework-filter' })

export type FrameworkFilter = Schema.Schema.Type<typeof FrameworkFilterSchema>

export const FrameworkSearchFilterGroupSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Array(FrameworkFilterSchema).annotate({
      description: 'A list of filters in this group',
    }),
  ),
})
  .annotate({ description: 'Groups two or more filters together using a logical OR' })
  .annotate({ identifier: 'framework-search-filter-group' })

export type FrameworkSearchFilterGroup = Schema.Schema.Type<typeof FrameworkSearchFilterGroupSchema>

export const FrameworkSortOrderSchema = Schema.Struct({
  direction: Schema.String.annotate({ description: 'Sorting direction.' }),
  field: Schema.String.annotate({ description: 'Sorting field.' }),
})
  .annotate({ description: 'Data object for sort order.' })
  .annotate({ identifier: 'framework-sort-order' })

export type FrameworkSortOrder = Schema.Schema.Type<typeof FrameworkSortOrderSchema>

export const FrameworkSearchCriteriaInterfaceSchema = Schema.Struct({
  current_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page.' }),
  ),
  filter_groups: Schema.Array(FrameworkSearchFilterGroupSchema).annotate({
    description: 'A list of filter groups.',
  }),
  page_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Page size.' }),
  ),
  sort_orders: Schema.optionalKey(
    Schema.Array(FrameworkSortOrderSchema).annotate({ description: 'Sort order.' }),
  ),
})
  .annotate({ description: 'Search criteria interface.' })
  .annotate({ identifier: 'framework-search-criteria-interface' })

export type FrameworkSearchCriteriaInterface = Schema.Schema.Type<
  typeof FrameworkSearchCriteriaInterfaceSchema
>

export const CatalogDataCategoryAttributeSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CatalogDataCategoryAttributeInterfaceSchema).annotate({
    description: 'Attributes list.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-category-attribute-search-results-interface' })

export type CatalogDataCategoryAttributeSearchResultsInterface = Schema.Schema.Type<
  typeof CatalogDataCategoryAttributeSearchResultsInterfaceSchema
>

export const CatalogDataCategoryExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryInterface',
  })
  .annotate({ identifier: 'catalog-data-category-extension-interface' })

export type CatalogDataCategoryExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataCategoryExtensionInterfaceSchema
>

export const CatalogDataCategoryInterfaceSchema = Schema.Struct({
  available_sort_by: Schema.optionalKey(Schema.Array(Schema.String)),
  children: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  extension_attributes: Schema.optionalKey(CatalogDataCategoryExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  include_in_menu: Schema.optionalKey(Schema.Boolean),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether category is active' }),
  ),
  level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Category level' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Category name' })),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent category ID' }),
  ),
  path: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Category position' }),
  ),
  updated_at: Schema.optionalKey(Schema.String),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-category-interface' })

export type CatalogDataCategoryInterface = Schema.Schema.Type<
  typeof CatalogDataCategoryInterfaceSchema
>

export const CatalogDataCategoryLinkExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryLinkInterface',
  })
  .annotate({ identifier: 'catalog-data-category-link-extension-interface' })

export type CatalogDataCategoryLinkExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataCategoryLinkExtensionInterfaceSchema
>

export const CatalogDataCategoryLinkInterfaceSchema = Schema.Struct({
  category_id: Schema.String.annotate({ description: 'Category id' }),
  extension_attributes: Schema.optionalKey(CatalogDataCategoryLinkExtensionInterfaceSchema),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-category-link-interface' })

export type CatalogDataCategoryLinkInterface = Schema.Schema.Type<
  typeof CatalogDataCategoryLinkInterfaceSchema
>

export const CatalogDataCategoryProductLinkExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CategoryProductLinkInterface',
  })
  .annotate({ identifier: 'catalog-data-category-product-link-extension-interface' })

export type CatalogDataCategoryProductLinkExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataCategoryProductLinkExtensionInterfaceSchema
>

export const CatalogDataCategoryProductLinkInterfaceSchema = Schema.Struct({
  category_id: Schema.String.annotate({ description: 'Category id' }),
  extension_attributes: Schema.optionalKey(CatalogDataCategoryProductLinkExtensionInterfaceSchema),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sku: Schema.optionalKey(Schema.String),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-category-product-link-interface' })

export type CatalogDataCategoryProductLinkInterface = Schema.Schema.Type<
  typeof CatalogDataCategoryProductLinkInterfaceSchema
>

export const CatalogDataCategorySearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CatalogDataCategoryInterfaceSchema).annotate({ description: 'Categories' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-category-search-results-interface' })

export type CatalogDataCategorySearchResultsInterface = Schema.Schema.Type<
  typeof CatalogDataCategorySearchResultsInterfaceSchema
>

type CatalogDataCategoryTreeInterfaceType = {
  children_data: readonly CatalogDataCategoryTreeInterfaceType[]
  id?: number
  is_active: boolean
  level: number
  name: string
  parent_id: number
  position: number
  product_count: number
}

export const CatalogDataCategoryTreeInterfaceSchema: Schema.Codec<
  CatalogDataCategoryTreeInterfaceType,
  unknown
> = Schema.Struct({
  children_data: Schema.Array(Schema.suspend(() => CatalogDataCategoryTreeInterfaceSchema)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_active: Schema.Boolean.annotate({ description: 'Whether category is active' }),
  level: Schema.Number.check(Schema.isInt()).annotate({ description: 'Category level' }),
  name: Schema.String.annotate({ description: 'Category name' }),
  parent_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent category ID' }),
  position: Schema.Number.check(Schema.isInt()).annotate({ description: 'Category position' }),
  product_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Product count' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-category-tree-interface' })

export type CatalogDataCategoryTreeInterface = Schema.Schema.Type<
  typeof CatalogDataCategoryTreeInterfaceSchema
>

export const CatalogDataCostExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CostInterface',
  })
  .annotate({ identifier: 'catalog-data-cost-extension-interface' })

export type CatalogDataCostExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataCostExtensionInterfaceSchema
>

export const CatalogDataCostInterfaceSchema = Schema.Struct({
  cost: Schema.Number.annotate({ description: 'Cost value.' }),
  extension_attributes: Schema.optionalKey(CatalogDataCostExtensionInterfaceSchema),
  sku: Schema.String.annotate({ description: 'SKU.' }),
  store_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Store id.' }),
})
  .annotate({ description: 'Cost interface.' })
  .annotate({ identifier: 'catalog-data-cost-interface' })

export type CatalogDataCostInterface = Schema.Schema.Type<typeof CatalogDataCostInterfaceSchema>

export const FrameworkDataImageContentInterfaceSchema = Schema.Struct({
  base64_encoded_data: Schema.String.annotate({
    description: 'Media data (base64 encoded content)',
  }),
  name: Schema.String.annotate({ description: 'Image name' }),
  type: Schema.String.annotate({ description: 'MIME type' }),
})
  .annotate({ description: 'Image Content data interface' })
  .annotate({ identifier: 'framework-data-image-content-interface' })

export type FrameworkDataImageContentInterface = Schema.Schema.Type<
  typeof FrameworkDataImageContentInterfaceSchema
>

export const CatalogDataCustomOptionExtensionInterfaceSchema = Schema.Struct({
  file_info: Schema.optionalKey(FrameworkDataImageContentInterfaceSchema),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\CustomOptionInterface',
  })
  .annotate({ identifier: 'catalog-data-custom-option-extension-interface' })

export type CatalogDataCustomOptionExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataCustomOptionExtensionInterfaceSchema
>

export const CatalogDataCustomOptionInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogDataCustomOptionExtensionInterfaceSchema),
  option_id: Schema.String.annotate({ description: 'Option id' }),
  option_value: Schema.String.annotate({ description: 'Option value' }),
})
  .annotate({ description: 'Interface CustomOptionInterface' })
  .annotate({ identifier: 'catalog-data-custom-option-interface' })

export type CatalogDataCustomOptionInterface = Schema.Schema.Type<
  typeof CatalogDataCustomOptionInterfaceSchema
>

export const CatalogDataPriceUpdateResultExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\PriceUpdateResultInterface',
  })
  .annotate({ identifier: 'catalog-data-price-update-result-extension-interface' })

export type CatalogDataPriceUpdateResultExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataPriceUpdateResultExtensionInterfaceSchema
>

export const CatalogDataPriceUpdateResultInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogDataPriceUpdateResultExtensionInterfaceSchema),
  message: Schema.String.annotate({
    description: 'Error message, that contains description of error occurred during price update.',
  }),
  parameters: Schema.Array(Schema.String).annotate({
    description: 'Parameters, that could be displayed in error message placeholders.',
  }),
})
  .annotate({
    description: 'Interface returned in case of incorrect price passed to efficient price API.',
  })
  .annotate({ identifier: 'catalog-data-price-update-result-interface' })

export type CatalogDataPriceUpdateResultInterface = Schema.Schema.Type<
  typeof CatalogDataPriceUpdateResultInterfaceSchema
>

export const CatalogDataProductAttributeInterfaceSchema = Schema.Struct({
  apply_to: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Apply to value for the element' }),
  ),
  attribute_code: Schema.String.annotate({ description: 'Code of the attribute.' }),
  attribute_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the attribute.' }),
  ),
  backend_model: Schema.optionalKey(Schema.String.annotate({ description: 'Backend model' })),
  backend_type: Schema.optionalKey(Schema.String.annotate({ description: 'Backend type.' })),
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  default_frontend_label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Frontend label for default store' }),
  ),
  default_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default value for the element.' }),
  ),
  entity_type_id: Schema.String.annotate({ description: 'Entity type id' }),
  extension_attributes: Schema.optionalKey(CatalogDataEavAttributeExtensionInterfaceSchema),
  frontend_class: Schema.optionalKey(
    Schema.String.annotate({ description: 'Frontend class of attribute' }),
  ),
  frontend_input: Schema.String.annotate({ description: 'HTML for input element.' }),
  frontend_labels: Schema.Array(EavDataAttributeFrontendLabelInterfaceSchema).annotate({
    description: 'Frontend label for each store',
  }),
  is_comparable: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute can be compared on the frontend' }),
  ),
  is_filterable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It used in layered navigation' }),
  ),
  is_filterable_in_grid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is filterable in catalog product grid' }),
  ),
  is_filterable_in_search: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is used in search results layered navigation' }),
  ),
  is_html_allowed_on_front: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The HTML tags are allowed on the frontend' }),
  ),
  is_required: Schema.Boolean.annotate({ description: 'Attribute is required.' }),
  is_searchable: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute can be used in Quick Search' }),
  ),
  is_unique: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is a unique attribute' }),
  ),
  is_used_for_promo_rules: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute can be used for promo rules' }),
  ),
  is_used_in_grid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is used in catalog product grid' }),
  ),
  is_user_defined: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Current attribute has been defined by a user.' }),
  ),
  is_visible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Attribute is visible on frontend.' }),
  ),
  is_visible_in_advanced_search: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute can be used in Advanced Search' }),
  ),
  is_visible_in_grid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is visible in catalog product grid' }),
  ),
  is_visible_on_front: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute is visible on the frontend' }),
  ),
  is_wysiwyg_enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'WYSIWYG flag' })),
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'The note attribute for the element.' }),
  ),
  options: Schema.optionalKey(
    Schema.Array(EavDataAttributeOptionInterfaceSchema).annotate({
      description: 'Options of the attribute (key => value pairs for select)',
    }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Position' }),
  ),
  scope: Schema.optionalKey(Schema.String.annotate({ description: 'Attribute scope' })),
  source_model: Schema.optionalKey(Schema.String.annotate({ description: 'Source model' })),
  used_for_sort_by: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is used for sorting in product listing' }),
  ),
  used_in_product_listing: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute can be used in product listing' }),
  ),
  validation_rules: Schema.optionalKey(
    Schema.Array(EavDataAttributeValidationRuleInterfaceSchema).annotate({
      description: 'Validation rules.',
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-attribute-interface' })

export type CatalogDataProductAttributeInterface = Schema.Schema.Type<
  typeof CatalogDataProductAttributeInterfaceSchema
>

export const FrameworkDataVideoContentInterfaceSchema = Schema.Struct({
  media_type: Schema.String.annotate({ description: 'MIME type' }),
  video_description: Schema.String.annotate({ description: 'Video Description' }),
  video_metadata: Schema.String.annotate({ description: 'Metadata' }),
  video_provider: Schema.String.annotate({ description: 'Provider' }),
  video_title: Schema.String.annotate({ description: 'Title' }),
  video_url: Schema.String.annotate({ description: 'Video URL' }),
})
  .annotate({ description: 'Video Content data interface' })
  .annotate({ identifier: 'framework-data-video-content-interface' })

export type FrameworkDataVideoContentInterface = Schema.Schema.Type<
  typeof FrameworkDataVideoContentInterfaceSchema
>

export const CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema = Schema.Struct({
  video_content: Schema.optionalKey(FrameworkDataVideoContentInterfaceSchema),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeMediaGalleryEntryInterface',
  })
  .annotate({
    identifier: 'catalog-data-product-attribute-media-gallery-entry-extension-interface',
  })

export type CatalogDataProductAttributeMediaGalleryEntryExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema
>

export const CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema = Schema.Struct({
  content: Schema.optionalKey(FrameworkDataImageContentInterfaceSchema),
  disabled: Schema.Boolean.annotate({
    description: 'If gallery entry is hidden from product page',
  }),
  extension_attributes: Schema.optionalKey(
    CatalogDataProductAttributeMediaGalleryEntryExtensionInterfaceSchema,
  ),
  file: Schema.optionalKey(Schema.String.annotate({ description: 'File path' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Gallery entry ID' }),
  ),
  label: Schema.String.annotate({ description: 'Gallery entry alternative text' }),
  media_type: Schema.String.annotate({ description: 'Media type' }),
  position: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Gallery entry position (sort order)',
  }),
  types: Schema.Array(Schema.String).annotate({
    description: 'Gallery entry image types (thumbnail, image, small_image etc)',
  }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-attribute-media-gallery-entry-interface' })

export type CatalogDataProductAttributeMediaGalleryEntryInterface = Schema.Schema.Type<
  typeof CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema
>

export const CatalogDataProductAttributeSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CatalogDataProductAttributeInterfaceSchema).annotate({
    description: 'Attributes list.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-attribute-search-results-interface' })

export type CatalogDataProductAttributeSearchResultsInterface = Schema.Schema.Type<
  typeof CatalogDataProductAttributeSearchResultsInterfaceSchema
>

export const CatalogDataProductAttributeTypeExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductAttributeTypeInterface',
  })
  .annotate({ identifier: 'catalog-data-product-attribute-type-extension-interface' })

export type CatalogDataProductAttributeTypeExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductAttributeTypeExtensionInterfaceSchema
>

export const CatalogDataProductAttributeTypeInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogDataProductAttributeTypeExtensionInterfaceSchema),
  label: Schema.String.annotate({ description: 'Type label' }),
  value: Schema.String.annotate({ description: 'Value' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-attribute-type-interface' })

export type CatalogDataProductAttributeTypeInterface = Schema.Schema.Type<
  typeof CatalogDataProductAttributeTypeInterfaceSchema
>

export const CatalogDataProductCustomOptionExtensionInterfaceSchema = Schema.Struct({
  vertex_flex_field: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionInterface',
  })
  .annotate({ identifier: 'catalog-data-product-custom-option-extension-interface' })

export type CatalogDataProductCustomOptionExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductCustomOptionExtensionInterfaceSchema
>

export const CatalogDataProductCustomOptionValuesInterfaceSchema = Schema.Struct({
  option_type_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Option type id' }),
  ),
  price: Schema.Number.annotate({ description: 'Price' }),
  price_type: Schema.String.annotate({ description: 'Price type' }),
  sku: Schema.optionalKey(Schema.String.annotate({ description: 'Sku' })),
  sort_order: Schema.Number.check(Schema.isInt()).annotate({ description: 'Sort order' }),
  title: Schema.String.annotate({ description: 'Option title' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-custom-option-values-interface' })

export type CatalogDataProductCustomOptionValuesInterface = Schema.Schema.Type<
  typeof CatalogDataProductCustomOptionValuesInterfaceSchema
>

export const CatalogDataProductCustomOptionInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogDataProductCustomOptionExtensionInterfaceSchema),
  file_extension: Schema.optionalKey(Schema.String),
  image_size_x: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  image_size_y: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_require: Schema.Boolean.annotate({ description: 'Is require' }),
  max_characters: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  option_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Option id' }),
  ),
  price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price' })),
  price_type: Schema.optionalKey(Schema.String.annotate({ description: 'Price type' })),
  product_sku: Schema.String.annotate({ description: 'Product SKU' }),
  sku: Schema.optionalKey(Schema.String.annotate({ description: 'Sku' })),
  sort_order: Schema.Number.check(Schema.isInt()).annotate({ description: 'Sort order' }),
  title: Schema.String.annotate({ description: 'Option title' }),
  type: Schema.String.annotate({ description: 'Option type' }),
  values: Schema.optionalKey(Schema.Array(CatalogDataProductCustomOptionValuesInterfaceSchema)),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-custom-option-interface' })

export type CatalogDataProductCustomOptionInterface = Schema.Schema.Type<
  typeof CatalogDataProductCustomOptionInterfaceSchema
>

export const CatalogDataProductCustomOptionTypeExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductCustomOptionTypeInterface',
  })
  .annotate({ identifier: 'catalog-data-product-custom-option-type-extension-interface' })

export type CatalogDataProductCustomOptionTypeExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductCustomOptionTypeExtensionInterfaceSchema
>

export const CatalogDataProductCustomOptionTypeInterfaceSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Option type code' }),
  extension_attributes: Schema.optionalKey(
    CatalogDataProductCustomOptionTypeExtensionInterfaceSchema,
  ),
  group: Schema.String.annotate({ description: 'Option type group' }),
  label: Schema.String.annotate({ description: 'Option type label' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-custom-option-type-interface' })

export type CatalogDataProductCustomOptionTypeInterface = Schema.Schema.Type<
  typeof CatalogDataProductCustomOptionTypeInterfaceSchema
>

export const ConfigurableProductDataOptionExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionInterface',
  })
  .annotate({ identifier: 'configurable-product-data-option-extension-interface' })

export type ConfigurableProductDataOptionExtensionInterface = Schema.Schema.Type<
  typeof ConfigurableProductDataOptionExtensionInterfaceSchema
>

export const ConfigurableProductDataOptionValueExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\OptionValueInterface',
  })
  .annotate({ identifier: 'configurable-product-data-option-value-extension-interface' })

export type ConfigurableProductDataOptionValueExtensionInterface = Schema.Schema.Type<
  typeof ConfigurableProductDataOptionValueExtensionInterfaceSchema
>

export const ConfigurableProductDataOptionValueInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(
    ConfigurableProductDataOptionValueExtensionInterfaceSchema,
  ),
  value_index: Schema.Number.check(Schema.isInt()),
})
  .annotate({ description: 'Interface OptionValueInterface' })
  .annotate({ identifier: 'configurable-product-data-option-value-interface' })

export type ConfigurableProductDataOptionValueInterface = Schema.Schema.Type<
  typeof ConfigurableProductDataOptionValueInterfaceSchema
>

export const ConfigurableProductDataOptionInterfaceSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(Schema.String),
  extension_attributes: Schema.optionalKey(ConfigurableProductDataOptionExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_use_default: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  product_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  values: Schema.optionalKey(Schema.Array(ConfigurableProductDataOptionValueInterfaceSchema)),
})
  .annotate({ description: 'Interface OptionInterface' })
  .annotate({ identifier: 'configurable-product-data-option-interface' })

export type ConfigurableProductDataOptionInterface = Schema.Schema.Type<
  typeof ConfigurableProductDataOptionInterfaceSchema
>

export const DownloadableDataLinkExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\LinkInterface',
  })
  .annotate({ identifier: 'downloadable-data-link-extension-interface' })

export type DownloadableDataLinkExtensionInterface = Schema.Schema.Type<
  typeof DownloadableDataLinkExtensionInterfaceSchema
>

export const DownloadableDataFileContentExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\File\\ContentInterface',
  })
  .annotate({ identifier: 'downloadable-data-file-content-extension-interface' })

export type DownloadableDataFileContentExtensionInterface = Schema.Schema.Type<
  typeof DownloadableDataFileContentExtensionInterfaceSchema
>

export const DownloadableDataFileContentInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(DownloadableDataFileContentExtensionInterfaceSchema),
  file_data: Schema.String.annotate({ description: 'Data (base64 encoded content)' }),
  name: Schema.String.annotate({ description: 'File name' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'downloadable-data-file-content-interface' })

export type DownloadableDataFileContentInterface = Schema.Schema.Type<
  typeof DownloadableDataFileContentInterfaceSchema
>

export const DownloadableDataLinkInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(DownloadableDataLinkExtensionInterfaceSchema),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Sample(or link) id' }),
  ),
  is_shareable: Schema.Number.check(Schema.isInt()).annotate({ description: 'Shareable status' }),
  link_file: Schema.optionalKey(Schema.String.annotate({ description: 'relative file path' })),
  link_file_content: Schema.optionalKey(DownloadableDataFileContentInterfaceSchema),
  link_type: Schema.String,
  link_url: Schema.optionalKey(
    Schema.String.annotate({ description: "Link url or null when type is 'file'" }),
  ),
  number_of_downloads: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Of downloads per user' }),
  ),
  price: Schema.Number.annotate({ description: 'Price' }),
  sample_file: Schema.optionalKey(Schema.String.annotate({ description: 'relative file path' })),
  sample_file_content: Schema.optionalKey(DownloadableDataFileContentInterfaceSchema),
  sample_type: Schema.String,
  sample_url: Schema.optionalKey(Schema.String.annotate({ description: 'file URL' })),
  sort_order: Schema.Number.check(Schema.isInt()),
  title: Schema.optionalKey(Schema.String),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'downloadable-data-link-interface' })

export type DownloadableDataLinkInterface = Schema.Schema.Type<
  typeof DownloadableDataLinkInterfaceSchema
>

export const DownloadableDataSampleExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Downloadable\\Api\\Data\\SampleInterface',
  })
  .annotate({ identifier: 'downloadable-data-sample-extension-interface' })

export type DownloadableDataSampleExtensionInterface = Schema.Schema.Type<
  typeof DownloadableDataSampleExtensionInterfaceSchema
>

export const DownloadableDataSampleInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(DownloadableDataSampleExtensionInterfaceSchema),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Sample(or link) id' }),
  ),
  sample_file: Schema.optionalKey(Schema.String.annotate({ description: 'relative file path' })),
  sample_file_content: Schema.optionalKey(DownloadableDataFileContentInterfaceSchema),
  sample_type: Schema.String,
  sample_url: Schema.optionalKey(Schema.String.annotate({ description: 'file URL' })),
  sort_order: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Order index for sample',
  }),
  title: Schema.String.annotate({ description: 'Title' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'downloadable-data-sample-interface' })

export type DownloadableDataSampleInterface = Schema.Schema.Type<
  typeof DownloadableDataSampleInterfaceSchema
>

export const GiftCardDataGiftcardAmountExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftcardAmountInterface',
  })
  .annotate({ identifier: 'gift-card-data-giftcard-amount-extension-interface' })

export type GiftCardDataGiftcardAmountExtensionInterface = Schema.Schema.Type<
  typeof GiftCardDataGiftcardAmountExtensionInterfaceSchema
>

export const GiftCardDataGiftcardAmountInterfaceSchema = Schema.Struct({
  attribute_id: Schema.Number.check(Schema.isInt()),
  extension_attributes: Schema.optionalKey(GiftCardDataGiftcardAmountExtensionInterfaceSchema),
  value: Schema.Number,
  website_id: Schema.Number.check(Schema.isInt()),
  website_value: Schema.Number,
})
  .annotate({
    description:
      'Interface GiftcardAmountInterface: this interface is used to serialize and deserialize EAV attribute giftcard_amounts',
  })
  .annotate({ identifier: 'gift-card-data-giftcard-amount-interface' })

export type GiftCardDataGiftcardAmountInterface = Schema.Schema.Type<
  typeof GiftCardDataGiftcardAmountInterfaceSchema
>

export const CatalogInventoryDataStockItemExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockItemInterface',
  })
  .annotate({ identifier: 'catalog-inventory-data-stock-item-extension-interface' })

export type CatalogInventoryDataStockItemExtensionInterface = Schema.Schema.Type<
  typeof CatalogInventoryDataStockItemExtensionInterfaceSchema
>

export const CatalogInventoryDataStockItemInterfaceSchema = Schema.Struct({
  backorders: Schema.Number.check(Schema.isInt()).annotate({ description: 'Backorders status' }),
  enable_qty_increments: Schema.Boolean.annotate({
    description: 'Whether Quantity Increments is enabled',
  }),
  extension_attributes: Schema.optionalKey(CatalogInventoryDataStockItemExtensionInterfaceSchema),
  is_decimal_divided: Schema.Boolean,
  is_in_stock: Schema.Boolean.annotate({ description: 'Stock Availability' }),
  is_qty_decimal: Schema.Boolean,
  item_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  low_stock_date: Schema.String,
  manage_stock: Schema.Boolean.annotate({ description: 'Can Manage Stock' }),
  max_sale_qty: Schema.Number.annotate({
    description: 'Maximum Qty Allowed in Shopping Cart data wrapper',
  }),
  min_qty: Schema.Number.annotate({
    description: 'Minimal quantity available for item status in stock',
  }),
  min_sale_qty: Schema.Number.annotate({
    description: 'Minimum Qty Allowed in Shopping Cart or NULL when there is no limitation',
  }),
  notify_stock_qty: Schema.Number.annotate({
    description: 'Notify for Quantity Below data wrapper',
  }),
  product_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  qty: Schema.Number,
  qty_increments: Schema.Number.annotate({ description: 'Quantity Increments data wrapper' }),
  show_default_notification_message: Schema.Boolean,
  stock_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Stock identifier' }),
  ),
  stock_status_changed_auto: Schema.Number.check(Schema.isInt()),
  use_config_backorders: Schema.Boolean,
  use_config_enable_qty_inc: Schema.Boolean,
  use_config_manage_stock: Schema.Boolean,
  use_config_max_sale_qty: Schema.Boolean,
  use_config_min_qty: Schema.Boolean,
  use_config_min_sale_qty: Schema.Number.check(Schema.isInt()),
  use_config_notify_stock_qty: Schema.Boolean,
  use_config_qty_increments: Schema.Boolean,
})
  .annotate({ description: 'Interface StockItem' })
  .annotate({ identifier: 'catalog-inventory-data-stock-item-interface' })

export type CatalogInventoryDataStockItemInterface = Schema.Schema.Type<
  typeof CatalogInventoryDataStockItemInterfaceSchema
>

export const CatalogDataProductExtensionInterfaceSchema = Schema.Struct({
  bundle_product_options: Schema.optionalKey(Schema.Array(BundleDataOptionInterfaceSchema)),
  category_links: Schema.optionalKey(Schema.Array(CatalogDataCategoryLinkInterfaceSchema)),
  configurable_product_links: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  configurable_product_options: Schema.optionalKey(
    Schema.Array(ConfigurableProductDataOptionInterfaceSchema),
  ),
  downloadable_product_links: Schema.optionalKey(Schema.Array(DownloadableDataLinkInterfaceSchema)),
  downloadable_product_samples: Schema.optionalKey(
    Schema.Array(DownloadableDataSampleInterfaceSchema),
  ),
  giftcard_amounts: Schema.optionalKey(Schema.Array(GiftCardDataGiftcardAmountInterfaceSchema)),
  stock_item: Schema.optionalKey(CatalogInventoryDataStockItemInterfaceSchema),
  website_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductInterface',
  })
  .annotate({ identifier: 'catalog-data-product-extension-interface' })

export type CatalogDataProductExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductExtensionInterfaceSchema
>

export const CatalogDataProductLinkExtensionInterfaceSchema = Schema.Struct({
  qty: Schema.optionalKey(Schema.Number),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkInterface',
  })
  .annotate({ identifier: 'catalog-data-product-link-extension-interface' })

export type CatalogDataProductLinkExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductLinkExtensionInterfaceSchema
>

export const CatalogDataProductLinkInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogDataProductLinkExtensionInterfaceSchema),
  link_type: Schema.String.annotate({ description: 'Link type' }),
  linked_product_sku: Schema.String.annotate({ description: 'Linked product sku' }),
  linked_product_type: Schema.String.annotate({
    description: 'Linked product type (simple, virtual, etc)',
  }),
  position: Schema.Number.check(Schema.isInt()).annotate({ description: 'Linked item position' }),
  sku: Schema.String.annotate({ description: 'SKU' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-link-interface' })

export type CatalogDataProductLinkInterface = Schema.Schema.Type<
  typeof CatalogDataProductLinkInterfaceSchema
>

export const CatalogDataProductTierPriceExtensionInterfaceSchema = Schema.Struct({
  percentage_value: Schema.optionalKey(Schema.Number),
  website_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTierPriceInterface',
  })
  .annotate({ identifier: 'catalog-data-product-tier-price-extension-interface' })

export type CatalogDataProductTierPriceExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductTierPriceExtensionInterfaceSchema
>

export const CatalogDataProductTierPriceInterfaceSchema = Schema.Struct({
  customer_group_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Customer group id',
  }),
  extension_attributes: Schema.optionalKey(CatalogDataProductTierPriceExtensionInterfaceSchema),
  qty: Schema.Number.annotate({ description: 'Tier qty' }),
  value: Schema.Number.annotate({ description: 'Price value' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-tier-price-interface' })

export type CatalogDataProductTierPriceInterface = Schema.Schema.Type<
  typeof CatalogDataProductTierPriceInterfaceSchema
>

export const CatalogDataProductInterfaceSchema = Schema.Struct({
  attribute_set_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Attribute set id' }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created date' })),
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  extension_attributes: Schema.optionalKey(CatalogDataProductExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' })),
  media_gallery_entries: Schema.optionalKey(
    Schema.Array(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema).annotate({
      description: 'Media gallery entries',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  options: Schema.optionalKey(
    Schema.Array(CatalogDataProductCustomOptionInterfaceSchema).annotate({
      description: 'List of product options',
    }),
  ),
  price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price' })),
  product_links: Schema.optionalKey(
    Schema.Array(CatalogDataProductLinkInterfaceSchema).annotate({
      description: 'Product links info',
    }),
  ),
  sku: Schema.String.annotate({ description: 'Sku' }),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Status' }),
  ),
  tier_prices: Schema.optionalKey(
    Schema.Array(CatalogDataProductTierPriceInterfaceSchema).annotate({
      description: 'List of product tier prices',
    }),
  ),
  type_id: Schema.optionalKey(Schema.String.annotate({ description: 'Type id' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: 'Updated date' })),
  visibility: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Visibility' }),
  ),
  weight: Schema.optionalKey(Schema.Number.annotate({ description: 'Weight' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-interface' })

export type CatalogDataProductInterface = Schema.Schema.Type<
  typeof CatalogDataProductInterfaceSchema
>

export const CatalogDataProductLinkAttributeExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkAttributeInterface',
  })
  .annotate({ identifier: 'catalog-data-product-link-attribute-extension-interface' })

export type CatalogDataProductLinkAttributeExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductLinkAttributeExtensionInterfaceSchema
>

export const CatalogDataProductLinkAttributeInterfaceSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Attribute code' }),
  extension_attributes: Schema.optionalKey(CatalogDataProductLinkAttributeExtensionInterfaceSchema),
  type: Schema.String.annotate({ description: 'Attribute type' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-link-attribute-interface' })

export type CatalogDataProductLinkAttributeInterface = Schema.Schema.Type<
  typeof CatalogDataProductLinkAttributeInterfaceSchema
>

export const CatalogDataProductLinkTypeExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductLinkTypeInterface',
  })
  .annotate({ identifier: 'catalog-data-product-link-type-extension-interface' })

export type CatalogDataProductLinkTypeExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductLinkTypeExtensionInterfaceSchema
>

export const CatalogDataProductLinkTypeInterfaceSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({ description: 'Link type code' }),
  extension_attributes: Schema.optionalKey(CatalogDataProductLinkTypeExtensionInterfaceSchema),
  name: Schema.String.annotate({ description: 'Link type name' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-link-type-interface' })

export type CatalogDataProductLinkTypeInterface = Schema.Schema.Type<
  typeof CatalogDataProductLinkTypeInterfaceSchema
>

export const ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema =
  Schema.Struct({})
    .annotate({
      description:
        'ExtensionInterface class for @see \\Magento\\ConfigurableProduct\\Api\\Data\\ConfigurableItemOptionValueInterface',
    })
    .annotate({
      identifier: 'configurable-product-data-configurable-item-option-value-extension-interface',
    })

export type ConfigurableProductDataConfigurableItemOptionValueExtensionInterface =
  Schema.Schema.Type<
    typeof ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema
  >

export const ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(
    ConfigurableProductDataConfigurableItemOptionValueExtensionInterfaceSchema,
  ),
  option_id: Schema.String.annotate({ description: 'Option SKU' }),
  option_value: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Item id' }),
  ),
})
  .annotate({ description: 'Interface ConfigurableItemOptionValueInterface' })
  .annotate({ identifier: 'configurable-product-data-configurable-item-option-value-interface' })

export type ConfigurableProductDataConfigurableItemOptionValueInterface = Schema.Schema.Type<
  typeof ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema
>

export const DownloadableDataDownloadableOptionInterfaceSchema = Schema.Struct({
  downloadable_links: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The list of downloadable links',
  }),
})
  .annotate({ description: 'Downloadable Option' })
  .annotate({ identifier: 'downloadable-data-downloadable-option-interface' })

export type DownloadableDataDownloadableOptionInterface = Schema.Schema.Type<
  typeof DownloadableDataDownloadableOptionInterfaceSchema
>

export const GiftCardDataGiftCardOptionExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCard\\Api\\Data\\GiftCardOptionInterface',
  })
  .annotate({ identifier: 'gift-card-data-gift-card-option-extension-interface' })

export type GiftCardDataGiftCardOptionExtensionInterface = Schema.Schema.Type<
  typeof GiftCardDataGiftCardOptionExtensionInterfaceSchema
>

export const GiftCardDataGiftCardOptionInterfaceSchema = Schema.Struct({
  custom_giftcard_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Gift card open amount value.' }),
  ),
  extension_attributes: Schema.optionalKey(GiftCardDataGiftCardOptionExtensionInterfaceSchema),
  giftcard_amount: Schema.String.annotate({ description: 'Gift card amount.' }),
  giftcard_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Giftcard message.' }),
  ),
  giftcard_recipient_email: Schema.String.annotate({ description: 'Gift card recipient email.' }),
  giftcard_recipient_name: Schema.String.annotate({ description: 'Gift card recipient name.' }),
  giftcard_sender_email: Schema.String.annotate({ description: 'Gift card sender email.' }),
  giftcard_sender_name: Schema.String.annotate({ description: 'Gift card sender name.' }),
})
  .annotate({ description: 'Interface GiftCardOptionInterface' })
  .annotate({ identifier: 'gift-card-data-gift-card-option-interface' })

export type GiftCardDataGiftCardOptionInterface = Schema.Schema.Type<
  typeof GiftCardDataGiftCardOptionInterfaceSchema
>

export const CatalogDataProductOptionExtensionInterfaceSchema = Schema.Struct({
  bundle_options: Schema.optionalKey(Schema.Array(BundleDataBundleOptionInterfaceSchema)),
  configurable_item_options: Schema.optionalKey(
    Schema.Array(ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema),
  ),
  custom_options: Schema.optionalKey(Schema.Array(CatalogDataCustomOptionInterfaceSchema)),
  downloadable_option: Schema.optionalKey(DownloadableDataDownloadableOptionInterfaceSchema),
  giftcard_item_option: Schema.optionalKey(GiftCardDataGiftCardOptionInterfaceSchema),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductOptionInterface',
  })
  .annotate({ identifier: 'catalog-data-product-option-extension-interface' })

export type CatalogDataProductOptionExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductOptionExtensionInterfaceSchema
>

export const CatalogDataProductOptionInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogDataProductOptionExtensionInterfaceSchema),
})
  .annotate({ description: 'Product option interface' })
  .annotate({ identifier: 'catalog-data-product-option-interface' })

export type CatalogDataProductOptionInterface = Schema.Schema.Type<
  typeof CatalogDataProductOptionInterfaceSchema
>

export const CatalogDataProductRenderButtonExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ButtonInterface',
  })
  .annotate({ identifier: 'catalog-data-product-render-button-extension-interface' })

export type CatalogDataProductRenderButtonExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderButtonExtensionInterfaceSchema
>

export const CatalogDataProductRenderButtonInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogDataProductRenderButtonExtensionInterfaceSchema),
  post_data: Schema.String.annotate({ description: 'Post data' }),
  required_options: Schema.Boolean.annotate({
    description: 'Flag whether a product has options or not',
  }),
  url: Schema.String.annotate({ description: 'Url, needed to add product to cart' }),
})
  .annotate({
    description:
      'Button interface. This interface represents all manner of product buttons: add to cart, add to compare, etc... The buttons describes by this interface should have interaction with backend',
  })
  .annotate({ identifier: 'catalog-data-product-render-button-interface' })

export type CatalogDataProductRenderButtonInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderButtonInterfaceSchema
>

export const CatalogDataProductRenderExtensionInterfaceSchema = Schema.Struct({
  review_html: Schema.optionalKey(Schema.String),
  wishlist_button: Schema.optionalKey(CatalogDataProductRenderButtonInterfaceSchema),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRenderInterface',
  })
  .annotate({ identifier: 'catalog-data-product-render-extension-interface' })

export type CatalogDataProductRenderExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderExtensionInterfaceSchema
>

export const CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\FormattedPriceInfoInterface',
  })
  .annotate({ identifier: 'catalog-data-product-render-formatted-price-info-extension-interface' })

export type CatalogDataProductRenderFormattedPriceInfoExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema
>

export const CatalogDataProductRenderFormattedPriceInfoInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(
    CatalogDataProductRenderFormattedPriceInfoExtensionInterfaceSchema,
  ),
  final_price: Schema.String.annotate({ description: 'Html with final price' }),
  max_price: Schema.String.annotate({ description: 'Max price of a product' }),
  max_regular_price: Schema.String.annotate({ description: 'Max regular price' }),
  minimal_price: Schema.String.annotate({
    description: 'The minimal price of the product or variation',
  }),
  minimal_regular_price: Schema.String.annotate({ description: 'Minimal regular price' }),
  regular_price: Schema.String.annotate({
    description:
      'Price - is price of product without discounts and special price with taxes and fixed product tax',
  }),
  special_price: Schema.String.annotate({ description: 'Special price' }),
})
  .annotate({
    description:
      'Formatted Price interface. Aggregate formatted html with price representations. E.g.: <span class="price">$9.00</span> Consider currency, rounding and html',
  })
  .annotate({ identifier: 'catalog-data-product-render-formatted-price-info-interface' })

export type CatalogDataProductRenderFormattedPriceInfoInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderFormattedPriceInfoInterfaceSchema
>

export const CatalogDataProductRenderImageExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\ImageInterface',
  })
  .annotate({ identifier: 'catalog-data-product-render-image-extension-interface' })

export type CatalogDataProductRenderImageExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderImageExtensionInterfaceSchema
>

export const CatalogDataProductRenderImageInterfaceSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Image code' }),
  extension_attributes: Schema.optionalKey(CatalogDataProductRenderImageExtensionInterfaceSchema),
  height: Schema.Number.annotate({ description: 'Image height' }),
  label: Schema.String.annotate({ description: 'Image label' }),
  resized_height: Schema.Number.annotate({ description: 'Resize height' }),
  resized_width: Schema.Number.annotate({ description: 'Resize width' }),
  url: Schema.String.annotate({ description: 'Image url' }),
  width: Schema.Number.annotate({ description: 'Image width in px' }),
})
  .annotate({
    description:
      'Product Render image interface. Represents physical characteristics of image, that can be used in product listing or product view',
  })
  .annotate({ identifier: 'catalog-data-product-render-image-interface' })

export type CatalogDataProductRenderImageInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderImageInterfaceSchema
>

export const MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Msrp\\Api\\Data\\ProductRender\\MsrpPriceInfoInterface',
  })
  .annotate({ identifier: 'msrp-data-product-render-msrp-price-info-extension-interface' })

export type MsrpDataProductRenderMsrpPriceInfoExtensionInterface = Schema.Schema.Type<
  typeof MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema
>

export const MsrpDataProductRenderMsrpPriceInfoInterfaceSchema = Schema.Struct({
  explanation_message: Schema.String,
  extension_attributes: Schema.optionalKey(
    MsrpDataProductRenderMsrpPriceInfoExtensionInterfaceSchema,
  ),
  is_applicable: Schema.String,
  is_shown_price_on_gesture: Schema.String,
  msrp_message: Schema.String,
  msrp_price: Schema.String,
})
  .annotate({ description: 'Price interface.' })
  .annotate({ identifier: 'msrp-data-product-render-msrp-price-info-interface' })

export type MsrpDataProductRenderMsrpPriceInfoInterface = Schema.Schema.Type<
  typeof MsrpDataProductRenderMsrpPriceInfoInterfaceSchema
>

export const WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema = Schema.Struct(
  {},
)
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Weee\\Api\\Data\\ProductRender\\WeeeAdjustmentAttributeInterface',
  })
  .annotate({
    identifier: 'weee-data-product-render-weee-adjustment-attribute-extension-interface',
  })

export type WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterface = Schema.Schema.Type<
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema
>

export const WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema = Schema.Struct({
  amount: Schema.String.annotate({ description: 'Weee attribute amount' }),
  amount_excl_tax: Schema.String.annotate({ description: 'Product amount exclude tax' }),
  attribute_code: Schema.String.annotate({ description: 'Weee attribute code' }),
  extension_attributes: WeeeDataProductRenderWeeeAdjustmentAttributeExtensionInterfaceSchema,
  tax_amount: Schema.String.annotate({
    description: 'Tax which is calculated to fixed product tax attribute',
  }),
  tax_amount_incl_tax: Schema.String.annotate({ description: 'Tax amount of weee attribute' }),
})
  .annotate({ description: 'List of all weee attributes, their amounts, etc.., that product has' })
  .annotate({ identifier: 'weee-data-product-render-weee-adjustment-attribute-interface' })

export type WeeeDataProductRenderWeeeAdjustmentAttributeInterface = Schema.Schema.Type<
  typeof WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema
>

type CatalogDataProductRenderPriceInfoInterfaceType = {
  extension_attributes?: Schema.Schema.Type<
    typeof CatalogDataProductRenderPriceInfoExtensionInterfaceSchema
  >
  final_price: number
  formatted_prices: Schema.Schema.Type<
    typeof CatalogDataProductRenderFormattedPriceInfoInterfaceSchema
  >
  max_price: number
  max_regular_price: number
  minimal_price: number
  minimal_regular_price: number
  regular_price: number
  special_price: number
}

export const CatalogDataProductRenderPriceInfoInterfaceSchema: Schema.Codec<
  CatalogDataProductRenderPriceInfoInterfaceType,
  unknown
> = Schema.Struct({
  extension_attributes: Schema.optionalKey(
    Schema.suspend(() => CatalogDataProductRenderPriceInfoExtensionInterfaceSchema),
  ),
  final_price: Schema.Number.annotate({ description: 'Final price' }),
  formatted_prices: CatalogDataProductRenderFormattedPriceInfoInterfaceSchema,
  max_price: Schema.Number.annotate({ description: 'Max price of a product' }),
  max_regular_price: Schema.Number.annotate({ description: 'Max regular price' }),
  minimal_price: Schema.Number,
  minimal_regular_price: Schema.Number.annotate({ description: 'Minimal regular price' }),
  regular_price: Schema.Number.annotate({ description: 'Regular price' }),
  special_price: Schema.Number.annotate({ description: 'Special price' }),
})
  .annotate({ description: 'Price interface.' })
  .annotate({ identifier: 'catalog-data-product-render-price-info-interface' })

export type CatalogDataProductRenderPriceInfoInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderPriceInfoInterfaceSchema
>

type CatalogDataProductRenderPriceInfoExtensionInterfaceType = {
  msrp?: Schema.Schema.Type<typeof MsrpDataProductRenderMsrpPriceInfoInterfaceSchema>
  tax_adjustments?: Schema.Schema.Type<typeof CatalogDataProductRenderPriceInfoInterfaceSchema>
  weee_adjustment?: string
  weee_attributes?: readonly Schema.Schema.Type<
    typeof WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema
  >[]
}

export const CatalogDataProductRenderPriceInfoExtensionInterfaceSchema: Schema.Codec<
  CatalogDataProductRenderPriceInfoExtensionInterfaceType,
  unknown
> = Schema.Struct({
  msrp: Schema.optionalKey(MsrpDataProductRenderMsrpPriceInfoInterfaceSchema),
  tax_adjustments: Schema.optionalKey(
    Schema.suspend(() => CatalogDataProductRenderPriceInfoInterfaceSchema),
  ),
  weee_adjustment: Schema.optionalKey(Schema.String),
  weee_attributes: Schema.optionalKey(
    Schema.Array(WeeeDataProductRenderWeeeAdjustmentAttributeInterfaceSchema),
  ),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductRender\\PriceInfoInterface',
  })
  .annotate({ identifier: 'catalog-data-product-render-price-info-extension-interface' })

export type CatalogDataProductRenderPriceInfoExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderPriceInfoExtensionInterfaceSchema
>

export const CatalogDataProductRenderInterfaceSchema = Schema.Struct({
  add_to_cart_button: CatalogDataProductRenderButtonInterfaceSchema,
  add_to_compare_button: CatalogDataProductRenderButtonInterfaceSchema,
  currency_code: Schema.String.annotate({
    description: 'Current or desired currency code to product',
  }),
  extension_attributes: CatalogDataProductRenderExtensionInterfaceSchema,
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Product identifier' }),
  images: Schema.Array(CatalogDataProductRenderImageInterfaceSchema).annotate({
    description: 'Enough information, that needed to render image on front',
  }),
  is_salable: Schema.String.annotate({
    description: 'Information about product saleability (In Stock)',
  }),
  name: Schema.String.annotate({ description: 'Product name' }),
  price_info: CatalogDataProductRenderPriceInfoInterfaceSchema,
  store_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Information about current store id or requested store id',
  }),
  type: Schema.String.annotate({
    description: 'Product type. Such as bundle, grouped, simple, etc...',
  }),
  url: Schema.String.annotate({ description: 'Product url' }),
})
  .annotate({
    description:
      'Represents Data Object which holds enough information to render product This information is put into part as Add To Cart or Add to Compare Data or Price Data',
  })
  .annotate({ identifier: 'catalog-data-product-render-interface' })

export type CatalogDataProductRenderInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderInterfaceSchema
>

export const CatalogDataProductRenderSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CatalogDataProductRenderInterfaceSchema).annotate({
    description: 'List of products rendered information',
  }),
})
  .annotate({ description: 'Dto that holds render information about products' })
  .annotate({ identifier: 'catalog-data-product-render-search-results-interface' })

export type CatalogDataProductRenderSearchResultsInterface = Schema.Schema.Type<
  typeof CatalogDataProductRenderSearchResultsInterfaceSchema
>

export const CatalogDataProductSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CatalogDataProductInterfaceSchema).annotate({
    description: 'Attributes list.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-search-results-interface' })

export type CatalogDataProductSearchResultsInterface = Schema.Schema.Type<
  typeof CatalogDataProductSearchResultsInterfaceSchema
>

export const CatalogDataProductTypeExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\ProductTypeInterface',
  })
  .annotate({ identifier: 'catalog-data-product-type-extension-interface' })

export type CatalogDataProductTypeExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataProductTypeExtensionInterfaceSchema
>

export const CatalogDataProductTypeInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogDataProductTypeExtensionInterfaceSchema),
  label: Schema.String.annotate({ description: 'Product type label' }),
  name: Schema.String.annotate({ description: 'Product type code' }),
})
  .annotate({ description: 'Product type details' })
  .annotate({ identifier: 'catalog-data-product-type-interface' })

export type CatalogDataProductTypeInterface = Schema.Schema.Type<
  typeof CatalogDataProductTypeInterfaceSchema
>

export const CatalogDataProductWebsiteLinkInterfaceSchema = Schema.Struct({
  sku: Schema.String,
  website_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Website ids' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'catalog-data-product-website-link-interface' })

export type CatalogDataProductWebsiteLinkInterface = Schema.Schema.Type<
  typeof CatalogDataProductWebsiteLinkInterfaceSchema
>

export const CatalogDataSpecialPriceExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\SpecialPriceInterface',
  })
  .annotate({ identifier: 'catalog-data-special-price-extension-interface' })

export type CatalogDataSpecialPriceExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataSpecialPriceExtensionInterfaceSchema
>

export const CatalogDataSpecialPriceInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogDataSpecialPriceExtensionInterfaceSchema),
  price: Schema.Number.annotate({ description: 'Product special price value.' }),
  price_from: Schema.String.annotate({
    description: 'Start date for special price in Y-m-d H:i:s format.',
  }),
  price_to: Schema.String.annotate({
    description: 'End date for special price in Y-m-d H:i:s format.',
  }),
  sku: Schema.String.annotate({
    description: 'SKU of product, that contains special price value.',
  }),
  store_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of store, that contains special price value.',
  }),
})
  .annotate({
    description:
      'Product Special Price Interface is used to encapsulate data that can be processed by efficient price API.',
  })
  .annotate({ identifier: 'catalog-data-special-price-interface' })

export type CatalogDataSpecialPriceInterface = Schema.Schema.Type<
  typeof CatalogDataSpecialPriceInterfaceSchema
>

export const CatalogDataTierPriceExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Catalog\\Api\\Data\\TierPriceInterface',
  })
  .annotate({ identifier: 'catalog-data-tier-price-extension-interface' })

export type CatalogDataTierPriceExtensionInterface = Schema.Schema.Type<
  typeof CatalogDataTierPriceExtensionInterfaceSchema
>

export const CatalogDataTierPriceInterfaceSchema = Schema.Struct({
  customer_group: Schema.String.annotate({ description: 'Customer group.' }),
  extension_attributes: Schema.optionalKey(CatalogDataTierPriceExtensionInterfaceSchema),
  price: Schema.Number.annotate({ description: 'Tier price.' }),
  price_type: Schema.String.annotate({ description: 'Tier price type.' }),
  quantity: Schema.Number.annotate({ description: 'Quantity.' }),
  sku: Schema.String.annotate({ description: 'SKU.' }),
  website_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Website id.' }),
})
  .annotate({ description: 'Tier price interface.' })
  .annotate({ identifier: 'catalog-data-tier-price-interface' })

export type CatalogDataTierPriceInterface = Schema.Schema.Type<
  typeof CatalogDataTierPriceInterfaceSchema
>

type FrameworkCriteriaInterfaceType = {
  criteria_list: readonly FrameworkCriteriaInterfaceType[]
  filters: readonly string[]
  limit: readonly string[]
  mapper_interface_name: string
  orders: readonly string[]
}

export const FrameworkCriteriaInterfaceSchema: Schema.Codec<
  FrameworkCriteriaInterfaceType,
  unknown
> = Schema.Struct({
  criteria_list: Schema.Array(Schema.suspend(() => FrameworkCriteriaInterfaceSchema)).annotate({
    description: 'Criteria objects added to current Composite Criteria',
  }),
  filters: Schema.Array(Schema.String).annotate({ description: 'List of filters' }),
  limit: Schema.Array(Schema.String).annotate({ description: 'Limit' }),
  mapper_interface_name: Schema.String.annotate({
    description: 'Associated Mapper Interface name',
  }),
  orders: Schema.Array(Schema.String).annotate({ description: 'Ordering criteria' }),
})
  .annotate({ description: 'Interface CriteriaInterface' })
  .annotate({ identifier: 'framework-criteria-interface' })

export type FrameworkCriteriaInterface = Schema.Schema.Type<typeof FrameworkCriteriaInterfaceSchema>

export const CatalogInventoryStockItemCriteriaInterfaceSchema = Schema.Struct({
  criteria_list: Schema.Array(FrameworkCriteriaInterfaceSchema).annotate({
    description: 'Criteria objects added to current Composite Criteria',
  }),
  filters: Schema.Array(Schema.String).annotate({ description: 'List of filters' }),
  limit: Schema.Array(Schema.String).annotate({ description: 'Limit' }),
  mapper_interface_name: Schema.String.annotate({
    description: 'Associated Mapper Interface name',
  }),
  orders: Schema.Array(Schema.String).annotate({ description: 'Ordering criteria' }),
})
  .annotate({ description: 'Interface StockItemCriteriaInterface' })
  .annotate({ identifier: 'catalog-inventory-stock-item-criteria-interface' })

export type CatalogInventoryStockItemCriteriaInterface = Schema.Schema.Type<
  typeof CatalogInventoryStockItemCriteriaInterfaceSchema
>

export const CatalogInventoryDataStockItemCollectionInterfaceSchema = Schema.Struct({
  items: Schema.Array(CatalogInventoryDataStockItemInterfaceSchema).annotate({
    description: 'Items',
  }),
  search_criteria: CatalogInventoryStockItemCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface StockItemCollectionInterface' })
  .annotate({ identifier: 'catalog-inventory-data-stock-item-collection-interface' })

export type CatalogInventoryDataStockItemCollectionInterface = Schema.Schema.Type<
  typeof CatalogInventoryDataStockItemCollectionInterfaceSchema
>

export const CatalogInventoryDataStockStatusExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\CatalogInventory\\Api\\Data\\StockStatusInterface',
  })
  .annotate({ identifier: 'catalog-inventory-data-stock-status-extension-interface' })

export type CatalogInventoryDataStockStatusExtensionInterface = Schema.Schema.Type<
  typeof CatalogInventoryDataStockStatusExtensionInterfaceSchema
>

export const CatalogInventoryDataStockStatusInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CatalogInventoryDataStockStatusExtensionInterfaceSchema),
  product_id: Schema.Number.check(Schema.isInt()),
  qty: Schema.Number.check(Schema.isInt()),
  stock_id: Schema.Number.check(Schema.isInt()),
  stock_item: CatalogInventoryDataStockItemInterfaceSchema,
  stock_status: Schema.Number.check(Schema.isInt()),
})
  .annotate({ description: 'Interface StockStatusInterface' })
  .annotate({ identifier: 'catalog-inventory-data-stock-status-interface' })

export type CatalogInventoryDataStockStatusInterface = Schema.Schema.Type<
  typeof CatalogInventoryDataStockStatusInterfaceSchema
>

export const CheckoutAgreementsDataAgreementExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\CheckoutAgreements\\Api\\Data\\AgreementInterface',
  })
  .annotate({ identifier: 'checkout-agreements-data-agreement-extension-interface' })

export type CheckoutAgreementsDataAgreementExtensionInterface = Schema.Schema.Type<
  typeof CheckoutAgreementsDataAgreementExtensionInterfaceSchema
>

export const CheckoutAgreementsDataAgreementInterfaceSchema = Schema.Struct({
  agreement_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Agreement ID.' }),
  checkbox_text: Schema.String.annotate({ description: 'Agreement checkbox text.' }),
  content: Schema.String.annotate({ description: 'Agreement content.' }),
  content_height: Schema.optionalKey(
    Schema.String.annotate({ description: 'Agreement content height. Otherwise, null.' }),
  ),
  extension_attributes: Schema.optionalKey(CheckoutAgreementsDataAgreementExtensionInterfaceSchema),
  is_active: Schema.Boolean.annotate({ description: 'Agreement status.' }),
  is_html: Schema.Boolean.annotate({ description: '* true - HTML. * false - plain text.' }),
  mode: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The agreement applied mode.',
  }),
  name: Schema.String.annotate({ description: 'Agreement name.' }),
})
  .annotate({ description: 'Interface AgreementInterface' })
  .annotate({ identifier: 'checkout-agreements-data-agreement-interface' })

export type CheckoutAgreementsDataAgreementInterface = Schema.Schema.Type<
  typeof CheckoutAgreementsDataAgreementInterfaceSchema
>

export const CheckoutDataPaymentDetailsExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\PaymentDetailsInterface',
  })
  .annotate({ identifier: 'checkout-data-payment-details-extension-interface' })

export type CheckoutDataPaymentDetailsExtensionInterface = Schema.Schema.Type<
  typeof CheckoutDataPaymentDetailsExtensionInterfaceSchema
>

export const QuoteDataPaymentMethodInterfaceSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Payment method code' }),
  title: Schema.String.annotate({ description: 'Payment method title' }),
})
  .annotate({ description: 'Interface PaymentMethodInterface' })
  .annotate({ identifier: 'quote-data-payment-method-interface' })

export type QuoteDataPaymentMethodInterface = Schema.Schema.Type<
  typeof QuoteDataPaymentMethodInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema = Schema.Struct({
  base_cost_total: Schema.Number.annotate({
    description: 'Total cost for quote in base currency.',
  }),
  base_original_price_incl_tax: Schema.Number.annotate({
    description: 'Original price with included tax for quote in base currency.',
  }),
  base_original_tax: Schema.Number.annotate({
    description: 'Original tax amount for quote in base currency.',
  }),
  base_original_total: Schema.Number.annotate({
    description: 'Original quote total in base currency.',
  }),
  base_to_quote_rate: Schema.Number.annotate({
    description: 'Base currency to quote currency rate.',
  }),
  cost_total: Schema.Number.annotate({ description: 'Total cost for quote.' }),
  created_at: Schema.String.annotate({ description: 'The cart creation date and time.' }),
  customer_group: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Customer group id.',
  }),
  items_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of different items or products in the cart.',
  }),
  negotiated_price_type: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Negotiable quote type.',
  }),
  negotiated_price_value: Schema.Number.annotate({
    description: 'Negotiable price value for quote.',
  }),
  original_price_incl_tax: Schema.Number.annotate({
    description: 'Original price with included tax for quote.',
  }),
  original_tax: Schema.Number.annotate({ description: 'Original tax amount for quote.' }),
  original_total: Schema.Number.annotate({ description: 'Original quote total.' }),
  quote_status: Schema.String.annotate({ description: 'Negotiable quote status.' }),
  updated_at: Schema.String.annotate({ description: 'The cart last update date and time.' }),
})
  .annotate({ description: 'Extension attribute for quote totals model.' })
  .annotate({ identifier: 'negotiable-quote-data-negotiable-quote-totals-interface' })

export type NegotiableQuoteDataNegotiableQuoteTotalsInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema
>

export const QuoteDataTotalsExtensionInterfaceSchema = Schema.Struct({
  base_customer_balance_amount: Schema.optionalKey(Schema.Number),
  base_reward_currency_amount: Schema.optionalKey(Schema.Number),
  coupon_label: Schema.optionalKey(Schema.String),
  customer_balance_amount: Schema.optionalKey(Schema.Number),
  negotiable_quote_totals: Schema.optionalKey(
    NegotiableQuoteDataNegotiableQuoteTotalsInterfaceSchema,
  ),
  reward_currency_amount: Schema.optionalKey(Schema.Number),
  reward_points_balance: Schema.optionalKey(Schema.Number),
})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsInterface',
  })
  .annotate({ identifier: 'quote-data-totals-extension-interface' })

export type QuoteDataTotalsExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataTotalsExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema = Schema.Struct(
  {},
)
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemTotalsInterface',
  })
  .annotate({
    identifier: 'negotiable-quote-data-negotiable-quote-item-totals-extension-interface',
  })

export type NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema = Schema.Struct({
  base_cart_price: Schema.Number.annotate({
    description: 'Cart price for quote item in base currency.',
  }),
  base_cart_price_incl_tax: Schema.Number.annotate({
    description: 'Cart price with included tax for quote item in base currency.',
  }),
  base_cart_tax: Schema.Number.annotate({
    description: 'Tax from catalog price for quote item in base currency.',
  }),
  base_catalog_price: Schema.Number.annotate({
    description: 'Catalog price for quote item in base currency.',
  }),
  base_catalog_price_incl_tax: Schema.Number.annotate({
    description: 'Catalog price with included tax for quote item in base currency.',
  }),
  cart_price: Schema.Number.annotate({ description: 'Cart price for quote item.' }),
  cart_price_incl_tax: Schema.Number.annotate({
    description: 'Cart price with included tax for quote item.',
  }),
  cart_tax: Schema.Number.annotate({ description: 'Tax from catalog price for quote item.' }),
  catalog_price: Schema.Number.annotate({ description: 'Catalog price for quote item.' }),
  catalog_price_incl_tax: Schema.Number.annotate({
    description: 'Catalog price with included tax for quote item.',
  }),
  cost: Schema.Number.annotate({ description: 'Cost for quote item.' }),
  extension_attributes: Schema.optionalKey(
    NegotiableQuoteDataNegotiableQuoteItemTotalsExtensionInterfaceSchema,
  ),
})
  .annotate({ description: 'Extension attribute for quote item totals model.' })
  .annotate({ identifier: 'negotiable-quote-data-negotiable-quote-item-totals-interface' })

export type NegotiableQuoteDataNegotiableQuoteItemTotalsInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema
>

export const QuoteDataTotalsItemExtensionInterfaceSchema = Schema.Struct({
  negotiable_quote_item_totals: Schema.optionalKey(
    NegotiableQuoteDataNegotiableQuoteItemTotalsInterfaceSchema,
  ),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsItemInterface',
  })
  .annotate({ identifier: 'quote-data-totals-item-extension-interface' })

export type QuoteDataTotalsItemExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataTotalsItemExtensionInterfaceSchema
>

export const QuoteDataTotalsItemInterfaceSchema = Schema.Struct({
  base_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount amount in base currency. Otherwise, null.' }),
  ),
  base_price: Schema.Number.annotate({ description: 'Item price in base currency.' }),
  base_price_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Price including tax in base currency. Otherwise, null.',
    }),
  ),
  base_row_total: Schema.Number.annotate({ description: 'Row total in base currency.' }),
  base_row_total_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Row total including tax in base currency. Otherwise, null.',
    }),
  ),
  base_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tax amount in base currency. Otherwise, null.' }),
  ),
  discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount amount in quote currency. Otherwise, null.' }),
  ),
  discount_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount percent. Otherwise, null.' }),
  ),
  extension_attributes: Schema.optionalKey(QuoteDataTotalsItemExtensionInterfaceSchema),
  item_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Item id' }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product name. Otherwise, null.' }),
  ),
  options: Schema.String.annotate({ description: 'Item price in quote currency.' }),
  price: Schema.Number.annotate({ description: 'Item price in quote currency.' }),
  price_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Price including tax in quote currency. Otherwise, null.',
    }),
  ),
  qty: Schema.Number.annotate({ description: 'Item quantity.' }),
  row_total: Schema.Number.annotate({ description: 'Row total in quote currency.' }),
  row_total_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Row total including tax in quote currency. Otherwise, null.',
    }),
  ),
  row_total_with_discount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Row total with discount in quote currency. Otherwise, null.',
    }),
  ),
  tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tax amount in quote currency. Otherwise, null.' }),
  ),
  tax_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tax percent. Otherwise, null.' }),
  ),
  weee_tax_applied: Schema.String.annotate({
    description: 'Item weee tax applied in quote currency.',
  }),
  weee_tax_applied_amount: Schema.Number.annotate({
    description: 'Item weee tax applied amount in quote currency.',
  }),
})
  .annotate({ description: 'Interface TotalsItemInterface' })
  .annotate({ identifier: 'quote-data-totals-item-interface' })

export type QuoteDataTotalsItemInterface = Schema.Schema.Type<
  typeof QuoteDataTotalsItemInterfaceSchema
>

export const TaxDataGrandTotalRatesInterfaceSchema = Schema.Struct({
  percent: Schema.String.annotate({ description: 'Tax percentage value' }),
  title: Schema.String.annotate({ description: 'Rate title' }),
})
  .annotate({ description: 'Interface GrandTotalRatesInterface' })
  .annotate({ identifier: 'tax-data-grand-total-rates-interface' })

export type TaxDataGrandTotalRatesInterface = Schema.Schema.Type<
  typeof TaxDataGrandTotalRatesInterfaceSchema
>

export const TaxDataGrandTotalDetailsInterfaceSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'Tax amount value' }),
  group_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Group identifier' }),
  rates: Schema.Array(TaxDataGrandTotalRatesInterfaceSchema).annotate({
    description: 'Tax rates info',
  }),
})
  .annotate({ description: 'Interface GrandTotalDetailsInterface' })
  .annotate({ identifier: 'tax-data-grand-total-details-interface' })

export type TaxDataGrandTotalDetailsInterface = Schema.Schema.Type<
  typeof TaxDataGrandTotalDetailsInterfaceSchema
>

export const QuoteDataTotalSegmentExtensionInterfaceSchema = Schema.Struct({
  gift_cards: Schema.optionalKey(Schema.String),
  gw_add_card: Schema.optionalKey(Schema.String),
  gw_allow_gift_receipt: Schema.optionalKey(Schema.String),
  gw_base_price: Schema.optionalKey(Schema.String),
  gw_base_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_card_base_price: Schema.optionalKey(Schema.String),
  gw_card_base_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_card_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_card_price: Schema.optionalKey(Schema.String),
  gw_card_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_card_tax_amount: Schema.optionalKey(Schema.String),
  gw_item_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  gw_items_base_price: Schema.optionalKey(Schema.String),
  gw_items_base_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_items_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_items_price: Schema.optionalKey(Schema.String),
  gw_items_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_items_tax_amount: Schema.optionalKey(Schema.String),
  gw_order_id: Schema.optionalKey(Schema.String),
  gw_price: Schema.optionalKey(Schema.String),
  gw_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_tax_amount: Schema.optionalKey(Schema.String),
  tax_grandtotal_details: Schema.optionalKey(Schema.Array(TaxDataGrandTotalDetailsInterfaceSchema)),
  vertex_tax_calculation_messages: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalSegmentInterface',
  })
  .annotate({ identifier: 'quote-data-total-segment-extension-interface' })

export type QuoteDataTotalSegmentExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataTotalSegmentExtensionInterfaceSchema
>

export const QuoteDataTotalSegmentInterfaceSchema = Schema.Struct({
  area: Schema.optionalKey(Schema.String.annotate({ description: 'Display area code.' })),
  code: Schema.String.annotate({ description: 'Code' }),
  extension_attributes: Schema.optionalKey(QuoteDataTotalSegmentExtensionInterfaceSchema),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Total title' })),
  value: Schema.Number.annotate({ description: 'Total value' }),
})
  .annotate({ description: 'Interface TotalsInterface' })
  .annotate({ identifier: 'quote-data-total-segment-interface' })

export type QuoteDataTotalSegmentInterface = Schema.Schema.Type<
  typeof QuoteDataTotalSegmentInterfaceSchema
>

export const QuoteDataTotalsInterfaceSchema = Schema.Struct({
  base_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base currency code' }),
  ),
  base_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount amount in base currency' }),
  ),
  base_grand_total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Grand total in base currency' }),
  ),
  base_shipping_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping amount in base currency' }),
  ),
  base_shipping_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping discount amount in base currency' }),
  ),
  base_shipping_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping including tax in base currency' }),
  ),
  base_shipping_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping tax amount in base currency' }),
  ),
  base_subtotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal in base currency' }),
  ),
  base_subtotal_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal including tax in base currency' }),
  ),
  base_subtotal_with_discount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal in base currency with applied discount' }),
  ),
  base_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tax amount in base currency' }),
  ),
  coupon_code: Schema.optionalKey(Schema.String.annotate({ description: 'Applied coupon code' })),
  discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount amount in quote currency' }),
  ),
  extension_attributes: Schema.optionalKey(QuoteDataTotalsExtensionInterfaceSchema),
  grand_total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Grand total in quote currency' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(QuoteDataTotalsItemInterfaceSchema).annotate({ description: 'Totals by items' }),
  ),
  items_qty: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Items qty' }),
  ),
  quote_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Quote currency code' }),
  ),
  shipping_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping amount in quote currency' }),
  ),
  shipping_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping discount amount in quote currency' }),
  ),
  shipping_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping including tax in quote currency' }),
  ),
  shipping_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping tax amount in quote currency' }),
  ),
  subtotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal in quote currency' }),
  ),
  subtotal_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal including tax in quote currency' }),
  ),
  subtotal_with_discount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal in quote currency with applied discount' }),
  ),
  tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tax amount in quote currency' }),
  ),
  total_segments: Schema.Array(QuoteDataTotalSegmentInterfaceSchema).annotate({
    description: 'Dynamically calculated totals',
  }),
  weee_tax_applied_amount: Schema.Number.annotate({
    description: 'Item weee tax applied amount in quote currency.',
  }),
})
  .annotate({ description: 'Interface TotalsInterface' })
  .annotate({ identifier: 'quote-data-totals-interface' })

export type QuoteDataTotalsInterface = Schema.Schema.Type<typeof QuoteDataTotalsInterfaceSchema>

export const CheckoutDataPaymentDetailsInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CheckoutDataPaymentDetailsExtensionInterfaceSchema),
  payment_methods: Schema.Array(QuoteDataPaymentMethodInterfaceSchema),
  totals: QuoteDataTotalsInterfaceSchema,
})
  .annotate({ description: 'Interface PaymentDetailsInterface' })
  .annotate({ identifier: 'checkout-data-payment-details-interface' })

export type CheckoutDataPaymentDetailsInterface = Schema.Schema.Type<
  typeof CheckoutDataPaymentDetailsInterfaceSchema
>

export const CheckoutDataShippingInformationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\ShippingInformationInterface',
  })
  .annotate({ identifier: 'checkout-data-shipping-information-extension-interface' })

export type CheckoutDataShippingInformationExtensionInterface = Schema.Schema.Type<
  typeof CheckoutDataShippingInformationExtensionInterfaceSchema
>

export const QuoteDataAddressExtensionInterfaceSchema = Schema.Struct({
  checkout_fields: Schema.optionalKey(Schema.Array(FrameworkAttributeInterfaceSchema)),
  gift_registry_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\AddressInterface',
  })
  .annotate({ identifier: 'quote-data-address-extension-interface' })

export type QuoteDataAddressExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataAddressExtensionInterfaceSchema
>

export const QuoteDataAddressInterfaceSchema = Schema.Struct({
  city: Schema.String.annotate({ description: 'City name' }),
  company: Schema.optionalKey(Schema.String.annotate({ description: 'Company' })),
  country_id: Schema.String.annotate({ description: 'Country id' }),
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  customer_address_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer address id' }),
  ),
  customer_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer id' }),
  ),
  email: Schema.String.annotate({ description: 'Billing/shipping email' }),
  extension_attributes: Schema.optionalKey(QuoteDataAddressExtensionInterfaceSchema),
  fax: Schema.optionalKey(Schema.String.annotate({ description: 'Fax number' })),
  firstname: Schema.String.annotate({ description: 'First name' }),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' })),
  lastname: Schema.String.annotate({ description: 'Last name' }),
  middlename: Schema.optionalKey(Schema.String.annotate({ description: 'Middle name' })),
  postcode: Schema.String.annotate({ description: 'Postcode' }),
  prefix: Schema.optionalKey(Schema.String.annotate({ description: 'Prefix' })),
  region: Schema.String.annotate({ description: 'Region name' }),
  region_code: Schema.String.annotate({ description: 'Region code' }),
  region_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Region id' }),
  same_as_billing: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Same as billing flag' }),
  ),
  save_in_address_book: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Save in address book flag' }),
  ),
  street: Schema.Array(Schema.String).annotate({ description: 'Street' }),
  suffix: Schema.optionalKey(Schema.String.annotate({ description: 'Suffix' })),
  telephone: Schema.String.annotate({ description: 'Telephone number' }),
  vat_id: Schema.optionalKey(Schema.String.annotate({ description: 'Vat id' })),
})
  .annotate({ description: 'Interface AddressInterface' })
  .annotate({ identifier: 'quote-data-address-interface' })

export type QuoteDataAddressInterface = Schema.Schema.Type<typeof QuoteDataAddressInterfaceSchema>

export const CheckoutDataShippingInformationInterfaceSchema = Schema.Struct({
  billing_address: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  extension_attributes: Schema.optionalKey(CheckoutDataShippingInformationExtensionInterfaceSchema),
  shipping_address: QuoteDataAddressInterfaceSchema,
  shipping_carrier_code: Schema.String.annotate({ description: 'Carrier code' }),
  shipping_method_code: Schema.String.annotate({ description: 'Shipping method code' }),
})
  .annotate({ description: 'Interface ShippingInformationInterface' })
  .annotate({ identifier: 'checkout-data-shipping-information-interface' })

export type CheckoutDataShippingInformationInterface = Schema.Schema.Type<
  typeof CheckoutDataShippingInformationInterfaceSchema
>

export const CheckoutDataTotalsInformationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Checkout\\Api\\Data\\TotalsInformationInterface',
  })
  .annotate({ identifier: 'checkout-data-totals-information-extension-interface' })

export type CheckoutDataTotalsInformationExtensionInterface = Schema.Schema.Type<
  typeof CheckoutDataTotalsInformationExtensionInterfaceSchema
>

export const CheckoutDataTotalsInformationInterfaceSchema = Schema.Struct({
  address: QuoteDataAddressInterfaceSchema,
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  extension_attributes: Schema.optionalKey(CheckoutDataTotalsInformationExtensionInterfaceSchema),
  shipping_carrier_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Carrier code' }),
  ),
  shipping_method_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shipping method code' }),
  ),
})
  .annotate({ description: 'Interface TotalsInformationInterface' })
  .annotate({ identifier: 'checkout-data-totals-information-interface' })

export type CheckoutDataTotalsInformationInterface = Schema.Schema.Type<
  typeof CheckoutDataTotalsInformationInterfaceSchema
>

export const CmsDataBlockInterfaceSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Active' })),
  content: Schema.optionalKey(Schema.String.annotate({ description: 'Content' })),
  creation_time: Schema.optionalKey(Schema.String.annotate({ description: 'Creation time' })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'ID' })),
  identifier: Schema.String.annotate({ description: 'Identifier' }),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
  update_time: Schema.optionalKey(Schema.String.annotate({ description: 'Update time' })),
})
  .annotate({ description: 'CMS block interface.' })
  .annotate({ identifier: 'cms-data-block-interface' })

export type CmsDataBlockInterface = Schema.Schema.Type<typeof CmsDataBlockInterfaceSchema>

export const CmsDataBlockSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CmsDataBlockInterfaceSchema).annotate({ description: 'Blocks list.' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for cms block search results.' })
  .annotate({ identifier: 'cms-data-block-search-results-interface' })

export type CmsDataBlockSearchResultsInterface = Schema.Schema.Type<
  typeof CmsDataBlockSearchResultsInterfaceSchema
>

export const CmsDataPageInterfaceSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Active' })),
  content: Schema.optionalKey(Schema.String.annotate({ description: 'Content' })),
  content_heading: Schema.optionalKey(Schema.String.annotate({ description: 'Content heading' })),
  creation_time: Schema.optionalKey(Schema.String.annotate({ description: 'Creation time' })),
  custom_layout_update_xml: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom layout update xml' }),
  ),
  custom_root_template: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom root template' }),
  ),
  custom_theme: Schema.optionalKey(Schema.String.annotate({ description: 'Custom theme' })),
  custom_theme_from: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom theme from' }),
  ),
  custom_theme_to: Schema.optionalKey(Schema.String.annotate({ description: 'Custom theme to' })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'ID' })),
  identifier: Schema.String.annotate({ description: 'Identifier' }),
  layout_update_xml: Schema.optionalKey(
    Schema.String.annotate({ description: 'Layout update xml' }),
  ),
  meta_description: Schema.optionalKey(Schema.String.annotate({ description: 'Meta description' })),
  meta_keywords: Schema.optionalKey(Schema.String.annotate({ description: 'Meta keywords' })),
  meta_title: Schema.optionalKey(Schema.String.annotate({ description: 'Meta title' })),
  page_layout: Schema.optionalKey(Schema.String.annotate({ description: 'Page layout' })),
  sort_order: Schema.optionalKey(Schema.String.annotate({ description: 'Sort order' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
  update_time: Schema.optionalKey(Schema.String.annotate({ description: 'Update time' })),
})
  .annotate({ description: 'CMS page interface.' })
  .annotate({ identifier: 'cms-data-page-interface' })

export type CmsDataPageInterface = Schema.Schema.Type<typeof CmsDataPageInterfaceSchema>

export const CmsDataPageSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CmsDataPageInterfaceSchema).annotate({ description: 'Pages list.' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for cms page search results.' })
  .annotate({ identifier: 'cms-data-page-search-results-interface' })

export type CmsDataPageSearchResultsInterface = Schema.Schema.Type<
  typeof CmsDataPageSearchResultsInterfaceSchema
>

export const CompanyCreditDataCreditBalanceOptionsInterfaceSchema = Schema.Struct({
  currency_base: Schema.String.annotate({ description: 'Currency base.' }),
  currency_display: Schema.String.annotate({ description: 'Currency display.' }),
  order_increment: Schema.String.annotate({ description: 'Order increment.' }),
  purchase_order: Schema.String.annotate({ description: 'Purchase order number.' }),
})
  .annotate({ description: 'Credit balance data transfer object interface.' })
  .annotate({ identifier: 'company-credit-data-credit-balance-options-interface' })

export type CompanyCreditDataCreditBalanceOptionsInterface = Schema.Schema.Type<
  typeof CompanyCreditDataCreditBalanceOptionsInterfaceSchema
>

export const CompanyCreditDataCreditDataInterfaceSchema = Schema.Struct({
  available_limit: Schema.optionalKey(Schema.Number.annotate({ description: 'Available Limit.' })),
  balance: Schema.optionalKey(Schema.Number.annotate({ description: 'Balance.' })),
  company_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Company id.' }),
  ),
  credit_limit: Schema.optionalKey(Schema.Number.annotate({ description: 'Credit Limit.' })),
  currency_code: Schema.optionalKey(Schema.String.annotate({ description: 'Currency Code.' })),
  exceed_limit: Schema.Boolean.annotate({ description: 'Exceed Limit.' }),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'ID.' })),
})
  .annotate({ description: 'Credit Data interface.' })
  .annotate({ identifier: 'company-credit-data-credit-data-interface' })

export type CompanyCreditDataCreditDataInterface = Schema.Schema.Type<
  typeof CompanyCreditDataCreditDataInterfaceSchema
>

export const CompanyCreditDataCreditLimitExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\CompanyCredit\\Api\\Data\\CreditLimitInterface',
  })
  .annotate({ identifier: 'company-credit-data-credit-limit-extension-interface' })

export type CompanyCreditDataCreditLimitExtensionInterface = Schema.Schema.Type<
  typeof CompanyCreditDataCreditLimitExtensionInterfaceSchema
>

export const CompanyCreditDataCreditLimitInterfaceSchema = Schema.Struct({
  available_limit: Schema.optionalKey(Schema.Number.annotate({ description: 'Available Limit.' })),
  balance: Schema.optionalKey(Schema.Number.annotate({ description: 'Balance.' })),
  company_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Company id.' }),
  ),
  credit_comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit comment for company credit history.' }),
  ),
  credit_limit: Schema.optionalKey(Schema.Number.annotate({ description: 'Credit Limit.' })),
  currency_code: Schema.optionalKey(Schema.String.annotate({ description: 'Currency Code.' })),
  exceed_limit: Schema.Boolean.annotate({ description: 'Exceed Limit.' }),
  extension_attributes: Schema.optionalKey(CompanyCreditDataCreditLimitExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'ID.' })),
})
  .annotate({ description: 'Credit Limit data transfer object interface.' })
  .annotate({ identifier: 'company-credit-data-credit-limit-interface' })

export type CompanyCreditDataCreditLimitInterface = Schema.Schema.Type<
  typeof CompanyCreditDataCreditLimitInterfaceSchema
>

export const CompanyCreditDataCreditLimitSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CompanyCreditDataCreditDataInterfaceSchema).annotate({
    description: 'Credit Limit list.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for Credit Limit search results.' })
  .annotate({ identifier: 'company-credit-data-credit-limit-search-results-interface' })

export type CompanyCreditDataCreditLimitSearchResultsInterface = Schema.Schema.Type<
  typeof CompanyCreditDataCreditLimitSearchResultsInterfaceSchema
>

export const CompanyCreditDataHistoryDataInterfaceSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'Amount.' }),
  available_limit: Schema.optionalKey(Schema.Number.annotate({ description: 'Available limit.' })),
  balance: Schema.Number.annotate({ description: 'Outstanding balance.' }),
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'Comment.' })),
  company_credit_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Company credit id.' }),
  ),
  credit_limit: Schema.Number.annotate({ description: 'Credit limit.' }),
  currency_credit: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency code of credit.' }),
  ),
  currency_operation: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency code of operation.' }),
  ),
  datetime: Schema.optionalKey(Schema.String.annotate({ description: 'Operation datetime.' })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'ID.' })),
  purchase_order: Schema.optionalKey(
    Schema.String.annotate({ description: 'Purchase Order number.' }),
  ),
  rate: Schema.Number.annotate({
    description: 'Currency rate between credit and operation currencies.',
  }),
  rate_credit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Rate between credit and base currencies.' }),
  ),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Type of operation.' }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'User Id.' }),
  ),
  user_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'User type: integration, admin, customer.',
    }),
  ),
})
  .annotate({ description: 'History data transfer object interface.' })
  .annotate({ identifier: 'company-credit-data-history-data-interface' })

export type CompanyCreditDataHistoryDataInterface = Schema.Schema.Type<
  typeof CompanyCreditDataHistoryDataInterfaceSchema
>

export const CompanyCreditDataHistorySearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CompanyCreditDataHistoryDataInterfaceSchema).annotate({
    description: 'History list.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for History search results.' })
  .annotate({ identifier: 'company-credit-data-history-search-results-interface' })

export type CompanyCreditDataHistorySearchResultsInterface = Schema.Schema.Type<
  typeof CompanyCreditDataHistorySearchResultsInterfaceSchema
>

export const CompanyDataCompanyCustomerExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyCustomerInterface',
  })
  .annotate({ identifier: 'company-data-company-customer-extension-interface' })

export type CompanyDataCompanyCustomerExtensionInterface = Schema.Schema.Type<
  typeof CompanyDataCompanyCustomerExtensionInterfaceSchema
>

export const CompanyDataCompanyCustomerInterfaceSchema = Schema.Struct({
  company_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Company ID.' }),
  ),
  customer_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer ID.' }),
  ),
  extension_attributes: Schema.optionalKey(CompanyDataCompanyCustomerExtensionInterfaceSchema),
  job_title: Schema.optionalKey(Schema.String.annotate({ description: 'Get job title.' })),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer status.' }),
  ),
  telephone: Schema.optionalKey(Schema.String.annotate({ description: 'Get telephone.' })),
})
  .annotate({ description: 'Extended customer custom attributes interface.' })
  .annotate({ identifier: 'company-data-company-customer-interface' })

export type CompanyDataCompanyCustomerInterface = Schema.Schema.Type<
  typeof CompanyDataCompanyCustomerInterfaceSchema
>

export const NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CompanyQuoteConfigInterface',
  })
  .annotate({ identifier: 'negotiable-quote-data-company-quote-config-extension-interface' })

export type NegotiableQuoteDataCompanyQuoteConfigExtensionInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema
>

export const NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema = Schema.Struct({
  company_id: Schema.optionalKey(Schema.String.annotate({ description: 'Company id' })),
  extension_attributes: Schema.optionalKey(
    NegotiableQuoteDataCompanyQuoteConfigExtensionInterfaceSchema,
  ),
  is_quote_enabled: Schema.Boolean.annotate({ description: 'Quote enabled for company' }),
})
  .annotate({ description: 'Interface CompanyQuoteConfigInterface' })
  .annotate({ identifier: 'negotiable-quote-data-company-quote-config-interface' })

export type NegotiableQuoteDataCompanyQuoteConfigInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema
>

export const CompanyDataCompanyExtensionInterfaceSchema = Schema.Struct({
  applicable_payment_method: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  available_payment_methods: Schema.optionalKey(Schema.String),
  quote_config: Schema.optionalKey(NegotiableQuoteDataCompanyQuoteConfigInterfaceSchema),
  use_config_settings: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyInterface',
  })
  .annotate({ identifier: 'company-data-company-extension-interface' })

export type CompanyDataCompanyExtensionInterface = Schema.Schema.Type<
  typeof CompanyDataCompanyExtensionInterfaceSchema
>

export const CompanyDataCompanyInterfaceSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City.' })),
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'Comment.' })),
  company_email: Schema.optionalKey(Schema.String.annotate({ description: 'Company email.' })),
  company_name: Schema.optionalKey(Schema.String.annotate({ description: 'Company name.' })),
  country_id: Schema.optionalKey(Schema.String.annotate({ description: 'Country.' })),
  customer_group_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Customer Group Id.',
  }),
  extension_attributes: Schema.optionalKey(CompanyDataCompanyExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Id.' })),
  legal_name: Schema.optionalKey(Schema.String.annotate({ description: 'Legal name.' })),
  postcode: Schema.optionalKey(Schema.String.annotate({ description: 'Postcode.' })),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'Region.' })),
  region_id: Schema.optionalKey(Schema.String.annotate({ description: 'Region Id.' })),
  reject_reason: Schema.String.annotate({ description: 'Reject Reason.' }),
  rejected_at: Schema.String.annotate({ description: 'Rejected at time.' }),
  reseller_id: Schema.optionalKey(Schema.String.annotate({ description: 'Reseller Id.' })),
  sales_representative_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Sales Representative Id.',
  }),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Status.' }),
  ),
  street: Schema.Array(Schema.String).annotate({ description: 'Street.' }),
  super_user_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Company admin customer id.',
  }),
  telephone: Schema.optionalKey(Schema.String.annotate({ description: 'Telephone.' })),
  vat_tax_id: Schema.optionalKey(Schema.String.annotate({ description: 'Vat tax id.' })),
})
  .annotate({ description: 'Interface for Company entity.' })
  .annotate({ identifier: 'company-data-company-interface' })

export type CompanyDataCompanyInterface = Schema.Schema.Type<
  typeof CompanyDataCompanyInterfaceSchema
>

export const CompanyDataCompanyOrderExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\CompanyOrderInterface',
  })
  .annotate({ identifier: 'company-data-company-order-extension-interface' })

export type CompanyDataCompanyOrderExtensionInterface = Schema.Schema.Type<
  typeof CompanyDataCompanyOrderExtensionInterfaceSchema
>

export const CompanyDataCompanyOrderInterfaceSchema = Schema.Struct({
  company_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Company ID.' }),
  ),
  company_name: Schema.optionalKey(Schema.String.annotate({ description: 'Company name.' })),
  extension_attributes: Schema.optionalKey(CompanyDataCompanyOrderExtensionInterfaceSchema),
  order_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
  ),
})
  .annotate({
    description:
      'Order company extension attributes interface. Adds new company attributes to orders.',
  })
  .annotate({ identifier: 'company-data-company-order-interface' })

export type CompanyDataCompanyOrderInterface = Schema.Schema.Type<
  typeof CompanyDataCompanyOrderInterfaceSchema
>

export const CompanyDataCompanySearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CompanyDataCompanyInterfaceSchema).annotate({
    description: 'Companies list',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for company search results' })
  .annotate({ identifier: 'company-data-company-search-results-interface' })

export type CompanyDataCompanySearchResultsInterface = Schema.Schema.Type<
  typeof CompanyDataCompanySearchResultsInterfaceSchema
>

export const CompanyDataHierarchyExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\HierarchyInterface',
  })
  .annotate({ identifier: 'company-data-hierarchy-extension-interface' })

export type CompanyDataHierarchyExtensionInterface = Schema.Schema.Type<
  typeof CompanyDataHierarchyExtensionInterfaceSchema
>

export const CompanyDataHierarchyInterfaceSchema = Schema.Struct({
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Entity ID.' }),
  ),
  entity_type: Schema.optionalKey(Schema.String.annotate({ description: 'Entity type.' })),
  extension_attributes: Schema.optionalKey(CompanyDataHierarchyExtensionInterfaceSchema),
  structure_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Structure ID.' }),
  ),
  structure_parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Structure parent ID.' }),
  ),
})
  .annotate({ description: 'Company hierarchy DTO interface for WebAPI.' })
  .annotate({ identifier: 'company-data-hierarchy-interface' })

export type CompanyDataHierarchyInterface = Schema.Schema.Type<
  typeof CompanyDataHierarchyInterfaceSchema
>

export const CompanyDataPermissionInterfaceSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Id.' })),
  permission: Schema.String.annotate({ description: 'Permission.' }),
  resource_id: Schema.String.annotate({ description: 'Resource id.' }),
  role_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Role id.' }),
  ),
})
  .annotate({ description: 'Permission interface.' })
  .annotate({ identifier: 'company-data-permission-interface' })

export type CompanyDataPermissionInterface = Schema.Schema.Type<
  typeof CompanyDataPermissionInterfaceSchema
>

export const CompanyDataRoleExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\RoleInterface',
  })
  .annotate({ identifier: 'company-data-role-extension-interface' })

export type CompanyDataRoleExtensionInterface = Schema.Schema.Type<
  typeof CompanyDataRoleExtensionInterfaceSchema
>

export const CompanyDataRoleInterfaceSchema = Schema.Struct({
  company_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Company id.' }),
  ),
  extension_attributes: Schema.optionalKey(CompanyDataRoleExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Role id.' })),
  permissions: Schema.Array(CompanyDataPermissionInterfaceSchema).annotate({
    description: 'Permissions.',
  }),
  role_name: Schema.optionalKey(Schema.String.annotate({ description: 'Role name.' })),
})
  .annotate({ description: 'Role data transfer object interface.' })
  .annotate({ identifier: 'company-data-role-interface' })

export type CompanyDataRoleInterface = Schema.Schema.Type<typeof CompanyDataRoleInterfaceSchema>

export const CompanyDataRoleSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CompanyDataRoleInterfaceSchema).annotate({ description: 'Roles list.' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for role search results.' })
  .annotate({ identifier: 'company-data-role-search-results-interface' })

export type CompanyDataRoleSearchResultsInterface = Schema.Schema.Type<
  typeof CompanyDataRoleSearchResultsInterfaceSchema
>

export const CompanyDataTeamExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Company\\Api\\Data\\TeamInterface',
  })
  .annotate({ identifier: 'company-data-team-extension-interface' })

export type CompanyDataTeamExtensionInterface = Schema.Schema.Type<
  typeof CompanyDataTeamExtensionInterfaceSchema
>

export const CompanyDataTeamInterfaceSchema = Schema.Struct({
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Description' })),
  extension_attributes: Schema.optionalKey(CompanyDataTeamExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
})
  .annotate({ description: 'Team interface' })
  .annotate({ identifier: 'company-data-team-interface' })

export type CompanyDataTeamInterface = Schema.Schema.Type<typeof CompanyDataTeamInterfaceSchema>

export const CompanyDataTeamSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CompanyDataTeamInterfaceSchema).annotate({ description: 'Teams list' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for company team search results' })
  .annotate({ identifier: 'company-data-team-search-results-interface' })

export type CompanyDataTeamSearchResultsInterface = Schema.Schema.Type<
  typeof CompanyDataTeamSearchResultsInterfaceSchema
>

export const CustomerDataAddressExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\AddressInterface',
  })
  .annotate({ identifier: 'customer-data-address-extension-interface' })

export type CustomerDataAddressExtensionInterface = Schema.Schema.Type<
  typeof CustomerDataAddressExtensionInterfaceSchema
>

export const CustomerDataRegionExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\RegionInterface',
  })
  .annotate({ identifier: 'customer-data-region-extension-interface' })

export type CustomerDataRegionExtensionInterface = Schema.Schema.Type<
  typeof CustomerDataRegionExtensionInterfaceSchema
>

export const CustomerDataRegionInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(CustomerDataRegionExtensionInterfaceSchema),
  region: Schema.String.annotate({ description: 'Region' }),
  region_code: Schema.String.annotate({ description: 'Region code' }),
  region_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Region id' }),
})
  .annotate({ description: 'Customer address region interface.' })
  .annotate({ identifier: 'customer-data-region-interface' })

export type CustomerDataRegionInterface = Schema.Schema.Type<
  typeof CustomerDataRegionInterfaceSchema
>

export const CustomerDataAddressInterfaceSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City name' })),
  company: Schema.optionalKey(Schema.String.annotate({ description: 'Company' })),
  country_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country code in ISO_3166-2 format' }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  customer_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer ID' }),
  ),
  default_billing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If this address is default billing address' }),
  ),
  default_shipping: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If this address is default shipping address.' }),
  ),
  extension_attributes: Schema.optionalKey(CustomerDataAddressExtensionInterfaceSchema),
  fax: Schema.optionalKey(Schema.String.annotate({ description: 'Fax number' })),
  firstname: Schema.optionalKey(Schema.String.annotate({ description: 'First name' })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'ID' })),
  lastname: Schema.optionalKey(Schema.String.annotate({ description: 'Last name' })),
  middlename: Schema.optionalKey(Schema.String.annotate({ description: 'Middle name' })),
  postcode: Schema.optionalKey(Schema.String.annotate({ description: 'Postcode' })),
  prefix: Schema.optionalKey(Schema.String.annotate({ description: 'Prefix' })),
  region: Schema.optionalKey(CustomerDataRegionInterfaceSchema),
  region_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Region ID' }),
  ),
  street: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'Street' })),
  suffix: Schema.optionalKey(Schema.String.annotate({ description: 'Suffix' })),
  telephone: Schema.optionalKey(Schema.String.annotate({ description: 'Telephone number' })),
  vat_id: Schema.optionalKey(Schema.String.annotate({ description: 'Vat id' })),
})
  .annotate({ description: 'Customer address interface.' })
  .annotate({ identifier: 'customer-data-address-interface' })

export type CustomerDataAddressInterface = Schema.Schema.Type<
  typeof CustomerDataAddressInterfaceSchema
>

type CustomerDataOptionInterfaceType = {
  label: string
  options?: readonly CustomerDataOptionInterfaceType[]
  value?: string
}

export const CustomerDataOptionInterfaceSchema: Schema.Codec<
  CustomerDataOptionInterfaceType,
  unknown
> = Schema.Struct({
  label: Schema.String.annotate({ description: 'Option label' }),
  options: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => CustomerDataOptionInterfaceSchema)).annotate({
      description: 'Nested options',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Option value' })),
})
  .annotate({ description: 'Option interface.' })
  .annotate({ identifier: 'customer-data-option-interface' })

export type CustomerDataOptionInterface = Schema.Schema.Type<
  typeof CustomerDataOptionInterfaceSchema
>

export const CustomerDataValidationRuleInterfaceSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Validation rule name' }),
  value: Schema.String.annotate({ description: 'Validation rule value' }),
})
  .annotate({ description: 'Validation rule interface.' })
  .annotate({ identifier: 'customer-data-validation-rule-interface' })

export type CustomerDataValidationRuleInterface = Schema.Schema.Type<
  typeof CustomerDataValidationRuleInterfaceSchema
>

export const CustomerDataAttributeMetadataInterfaceSchema = Schema.Struct({
  attribute_code: Schema.String.annotate({ description: 'Code of the attribute.' }),
  backend_type: Schema.String.annotate({ description: 'Backend type.' }),
  data_model: Schema.String.annotate({ description: 'Data model for attribute.' }),
  frontend_class: Schema.String.annotate({
    description: 'Class which is used to display the attribute on frontend.',
  }),
  frontend_input: Schema.String.annotate({ description: 'HTML for input element.' }),
  frontend_label: Schema.String.annotate({
    description: 'Label which supposed to be displayed on frontend.',
  }),
  input_filter: Schema.String.annotate({ description: 'Template used for input (e.g. "date")' }),
  is_filterable_in_grid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is filterable in customer grid' }),
  ),
  is_searchable_in_grid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is searchable in customer grid' }),
  ),
  is_used_in_grid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is used in customer grid' }),
  ),
  is_visible_in_grid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'It is visible in customer grid' }),
  ),
  multiline_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Of lines of the attribute value.',
  }),
  note: Schema.String.annotate({ description: 'The note attribute for the element.' }),
  options: Schema.Array(CustomerDataOptionInterfaceSchema).annotate({
    description: 'Options of the attribute (key => value pairs for select)',
  }),
  required: Schema.Boolean.annotate({ description: 'Attribute is required.' }),
  sort_order: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Attributes sort order.',
  }),
  store_label: Schema.String.annotate({ description: 'Label of the store.' }),
  system: Schema.Boolean.annotate({ description: 'This is a system attribute.' }),
  user_defined: Schema.Boolean.annotate({
    description: 'Current attribute has been defined by a user.',
  }),
  validation_rules: Schema.Array(CustomerDataValidationRuleInterfaceSchema).annotate({
    description: 'Validation rules.',
  }),
  visible: Schema.Boolean.annotate({ description: 'Attribute is visible on frontend.' }),
})
  .annotate({ description: 'Customer attribute metadata interface.' })
  .annotate({ identifier: 'customer-data-attribute-metadata-interface' })

export type CustomerDataAttributeMetadataInterface = Schema.Schema.Type<
  typeof CustomerDataAttributeMetadataInterfaceSchema
>

export const CustomerDataCustomerExtensionInterfaceSchema = Schema.Struct({
  amazon_id: Schema.optionalKey(Schema.String),
  company_attributes: Schema.optionalKey(CompanyDataCompanyCustomerInterfaceSchema),
  is_subscribed: Schema.optionalKey(Schema.Boolean),
  vertex_customer_code: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\CustomerInterface',
  })
  .annotate({ identifier: 'customer-data-customer-extension-interface' })

export type CustomerDataCustomerExtensionInterface = Schema.Schema.Type<
  typeof CustomerDataCustomerExtensionInterfaceSchema
>

export const CustomerDataCustomerInterfaceSchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(CustomerDataAddressInterfaceSchema).annotate({
      description: 'Customer addresses.',
    }),
  ),
  confirmation: Schema.optionalKey(Schema.String.annotate({ description: 'Confirmation' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created at time' })),
  created_in: Schema.optionalKey(Schema.String.annotate({ description: 'Created in area' })),
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  default_billing: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default billing address id' }),
  ),
  default_shipping: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default shipping address id' }),
  ),
  disable_auto_group_change: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Disable auto group change flag.',
    }),
  ),
  dob: Schema.optionalKey(Schema.String.annotate({ description: 'Date of birth' })),
  email: Schema.String.annotate({ description: 'Email address' }),
  extension_attributes: Schema.optionalKey(CustomerDataCustomerExtensionInterfaceSchema),
  firstname: Schema.String.annotate({ description: 'First name' }),
  gender: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Gender' }),
  ),
  group_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Group id' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer id' }),
  ),
  lastname: Schema.String.annotate({ description: 'Last name' }),
  middlename: Schema.optionalKey(Schema.String.annotate({ description: 'Middle name' })),
  prefix: Schema.optionalKey(Schema.String.annotate({ description: 'Prefix' })),
  store_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Store id' }),
  ),
  suffix: Schema.optionalKey(Schema.String.annotate({ description: 'Suffix' })),
  taxvat: Schema.optionalKey(Schema.String.annotate({ description: 'Tax Vat' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: 'Updated at time' })),
  website_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Website id' }),
  ),
})
  .annotate({ description: 'Customer interface.' })
  .annotate({ identifier: 'customer-data-customer-interface' })

export type CustomerDataCustomerInterface = Schema.Schema.Type<
  typeof CustomerDataCustomerInterfaceSchema
>

export const CustomerDataCustomerSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CustomerDataCustomerInterfaceSchema).annotate({
    description: 'Customers list.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for customer search results.' })
  .annotate({ identifier: 'customer-data-customer-search-results-interface' })

export type CustomerDataCustomerSearchResultsInterface = Schema.Schema.Type<
  typeof CustomerDataCustomerSearchResultsInterfaceSchema
>

export const CustomerDataGroupExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Customer\\Api\\Data\\GroupInterface',
  })
  .annotate({ identifier: 'customer-data-group-extension-interface' })

export type CustomerDataGroupExtensionInterface = Schema.Schema.Type<
  typeof CustomerDataGroupExtensionInterfaceSchema
>

export const CustomerDataGroupInterfaceSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Code' }),
  extension_attributes: Schema.optionalKey(CustomerDataGroupExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' })),
  tax_class_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax class id' }),
  tax_class_name: Schema.optionalKey(Schema.String.annotate({ description: 'Tax class name' })),
})
  .annotate({ description: 'Customer group interface.' })
  .annotate({ identifier: 'customer-data-group-interface' })

export type CustomerDataGroupInterface = Schema.Schema.Type<typeof CustomerDataGroupInterfaceSchema>

export const CustomerDataGroupSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(CustomerDataGroupInterfaceSchema).annotate({
    description: 'Customer groups list.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for customer groups search results.' })
  .annotate({ identifier: 'customer-data-group-search-results-interface' })

export type CustomerDataGroupSearchResultsInterface = Schema.Schema.Type<
  typeof CustomerDataGroupSearchResultsInterfaceSchema
>

export const CustomerDataValidationResultsInterfaceSchema = Schema.Struct({
  messages: Schema.Array(Schema.String).annotate({
    description: 'Error messages as array in case of validation failure, else return empty array.',
  }),
  valid: Schema.Boolean.annotate({ description: 'If the provided data is valid.' }),
})
  .annotate({ description: 'Validation results interface.' })
  .annotate({ identifier: 'customer-data-validation-results-interface' })

export type CustomerDataValidationResultsInterface = Schema.Schema.Type<
  typeof CustomerDataValidationResultsInterfaceSchema
>

export const DirectoryDataCountryInformationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CountryInformationInterface',
  })
  .annotate({ identifier: 'directory-data-country-information-extension-interface' })

export type DirectoryDataCountryInformationExtensionInterface = Schema.Schema.Type<
  typeof DirectoryDataCountryInformationExtensionInterfaceSchema
>

export const DirectoryDataRegionInformationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\RegionInformationInterface',
  })
  .annotate({ identifier: 'directory-data-region-information-extension-interface' })

export type DirectoryDataRegionInformationExtensionInterface = Schema.Schema.Type<
  typeof DirectoryDataRegionInformationExtensionInterfaceSchema
>

export const DirectoryDataRegionInformationInterfaceSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Region code' }),
  extension_attributes: Schema.optionalKey(DirectoryDataRegionInformationExtensionInterfaceSchema),
  id: Schema.String.annotate({ description: 'Region id' }),
  name: Schema.String.annotate({ description: 'Region name' }),
})
  .annotate({ description: 'Region Information interface.' })
  .annotate({ identifier: 'directory-data-region-information-interface' })

export type DirectoryDataRegionInformationInterface = Schema.Schema.Type<
  typeof DirectoryDataRegionInformationInterfaceSchema
>

export const DirectoryDataCountryInformationInterfaceSchema = Schema.Struct({
  available_regions: Schema.optionalKey(
    Schema.Array(DirectoryDataRegionInformationInterfaceSchema).annotate({
      description: 'The available regions for the store.',
    }),
  ),
  extension_attributes: Schema.optionalKey(DirectoryDataCountryInformationExtensionInterfaceSchema),
  full_name_english: Schema.String.annotate({
    description: 'The country full name (in English) for the store.',
  }),
  full_name_locale: Schema.String.annotate({
    description: 'The country full name (in store locale) for the store.',
  }),
  id: Schema.String.annotate({ description: 'The country id for the store.' }),
  three_letter_abbreviation: Schema.String.annotate({
    description: 'The country 3 letter abbreviation for the store.',
  }),
  two_letter_abbreviation: Schema.String.annotate({
    description: 'The country 2 letter abbreviation for the store.',
  }),
})
  .annotate({ description: 'Country Information interface.' })
  .annotate({ identifier: 'directory-data-country-information-interface' })

export type DirectoryDataCountryInformationInterface = Schema.Schema.Type<
  typeof DirectoryDataCountryInformationInterfaceSchema
>

export const DirectoryDataCurrencyInformationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\CurrencyInformationInterface',
  })
  .annotate({ identifier: 'directory-data-currency-information-extension-interface' })

export type DirectoryDataCurrencyInformationExtensionInterface = Schema.Schema.Type<
  typeof DirectoryDataCurrencyInformationExtensionInterfaceSchema
>

export const DirectoryDataExchangeRateExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Directory\\Api\\Data\\ExchangeRateInterface',
  })
  .annotate({ identifier: 'directory-data-exchange-rate-extension-interface' })

export type DirectoryDataExchangeRateExtensionInterface = Schema.Schema.Type<
  typeof DirectoryDataExchangeRateExtensionInterfaceSchema
>

export const DirectoryDataExchangeRateInterfaceSchema = Schema.Struct({
  currency_to: Schema.String.annotate({
    description: 'The currency code associated with the exchange rate.',
  }),
  extension_attributes: Schema.optionalKey(DirectoryDataExchangeRateExtensionInterfaceSchema),
  rate: Schema.Number.annotate({
    description: "The exchange rate for the associated currency and the store's base currency.",
  }),
})
  .annotate({ description: 'Exchange Rate interface.' })
  .annotate({ identifier: 'directory-data-exchange-rate-interface' })

export type DirectoryDataExchangeRateInterface = Schema.Schema.Type<
  typeof DirectoryDataExchangeRateInterfaceSchema
>

export const DirectoryDataCurrencyInformationInterfaceSchema = Schema.Struct({
  available_currency_codes: Schema.Array(Schema.String).annotate({
    description: 'The list of allowed currency codes for the store.',
  }),
  base_currency_code: Schema.String.annotate({
    description: 'The base currency code for the store.',
  }),
  base_currency_symbol: Schema.String.annotate({
    description: 'The currency symbol of the base currency for the store.',
  }),
  default_display_currency_code: Schema.String.annotate({
    description: 'The default display currency code for the store.',
  }),
  default_display_currency_symbol: Schema.String.annotate({
    description: 'The currency symbol of the default display currency for the store.',
  }),
  exchange_rates: Schema.Array(DirectoryDataExchangeRateInterfaceSchema).annotate({
    description: 'The list of exchange rate information for the store.',
  }),
  extension_attributes: Schema.optionalKey(
    DirectoryDataCurrencyInformationExtensionInterfaceSchema,
  ),
})
  .annotate({ description: 'Currency Information interface.' })
  .annotate({ identifier: 'directory-data-currency-information-interface' })

export type DirectoryDataCurrencyInformationInterface = Schema.Schema.Type<
  typeof DirectoryDataCurrencyInformationInterfaceSchema
>

export const EavDataAttributeGroupExtensionInterfaceSchema = Schema.Struct({
  attribute_group_code: Schema.optionalKey(Schema.String),
  sort_order: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeGroupInterface',
  })
  .annotate({ identifier: 'eav-data-attribute-group-extension-interface' })

export type EavDataAttributeGroupExtensionInterface = Schema.Schema.Type<
  typeof EavDataAttributeGroupExtensionInterfaceSchema
>

export const EavDataAttributeGroupInterfaceSchema = Schema.Struct({
  attribute_group_id: Schema.optionalKey(Schema.String.annotate({ description: 'Id' })),
  attribute_group_name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  attribute_set_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Attribute set id' }),
  ),
  extension_attributes: Schema.optionalKey(EavDataAttributeGroupExtensionInterfaceSchema),
})
  .annotate({ description: 'Interface AttributeGroupInterface' })
  .annotate({ identifier: 'eav-data-attribute-group-interface' })

export type EavDataAttributeGroupInterface = Schema.Schema.Type<
  typeof EavDataAttributeGroupInterfaceSchema
>

export const EavDataAttributeGroupSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(EavDataAttributeGroupInterfaceSchema).annotate({
    description: 'Attribute sets list.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface AttributeGroupSearchResultsInterface' })
  .annotate({ identifier: 'eav-data-attribute-group-search-results-interface' })

export type EavDataAttributeGroupSearchResultsInterface = Schema.Schema.Type<
  typeof EavDataAttributeGroupSearchResultsInterfaceSchema
>

export const EavDataAttributeSetExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Eav\\Api\\Data\\AttributeSetInterface',
  })
  .annotate({ identifier: 'eav-data-attribute-set-extension-interface' })

export type EavDataAttributeSetExtensionInterface = Schema.Schema.Type<
  typeof EavDataAttributeSetExtensionInterfaceSchema
>

export const EavDataAttributeSetInterfaceSchema = Schema.Struct({
  attribute_set_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Attribute set ID' }),
  ),
  attribute_set_name: Schema.String.annotate({ description: 'Attribute set name' }),
  entity_type_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Attribute set entity type id' }),
  ),
  extension_attributes: Schema.optionalKey(EavDataAttributeSetExtensionInterfaceSchema),
  sort_order: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Attribute set sort order index',
  }),
})
  .annotate({ description: 'Interface AttributeSetInterface' })
  .annotate({ identifier: 'eav-data-attribute-set-interface' })

export type EavDataAttributeSetInterface = Schema.Schema.Type<
  typeof EavDataAttributeSetInterfaceSchema
>

export const EavDataAttributeSetSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(EavDataAttributeSetInterfaceSchema).annotate({
    description: 'Attribute sets list.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface AttributeSetSearchResultsInterface' })
  .annotate({ identifier: 'eav-data-attribute-set-search-results-interface' })

export type EavDataAttributeSetSearchResultsInterface = Schema.Schema.Type<
  typeof EavDataAttributeSetSearchResultsInterfaceSchema
>

export const ErrorParametersItemSchema = Schema.Struct({
  fieldName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Missing or invalid field name' }),
  ),
  fieldValue: Schema.optionalKey(Schema.String.annotate({ description: 'Incorrect field value' })),
  resources: Schema.optionalKey(Schema.String.annotate({ description: 'ACL resource' })),
})
  .annotate({ description: 'Error parameters item' })
  .annotate({ identifier: 'error-parameters-item' })

export type ErrorParametersItem = Schema.Schema.Type<typeof ErrorParametersItemSchema>

export const ErrorParametersSchema = Schema.Array(ErrorParametersItemSchema)
  .annotate({ description: 'Error parameters list' })
  .annotate({ identifier: 'error-parameters' })

export type ErrorParameters = Schema.Schema.Type<typeof ErrorParametersSchema>

export const ErrorErrorsItemSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
  parameters: Schema.optionalKey(ErrorParametersSchema),
})
  .annotate({ description: 'Error details' })
  .annotate({ identifier: 'error-errors-item' })

export type ErrorErrorsItem = Schema.Schema.Type<typeof ErrorErrorsItemSchema>

export const ErrorErrorsSchema = Schema.Array(ErrorErrorsItemSchema)
  .annotate({ description: 'Errors list' })
  .annotate({ identifier: 'error-errors' })

export type ErrorErrors = Schema.Schema.Type<typeof ErrorErrorsSchema>

export const ErrorResponseSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Error code' }),
  ),
  errors: Schema.optionalKey(ErrorErrorsSchema),
  message: Schema.String.annotate({ description: 'Error message' }),
  parameters: Schema.optionalKey(ErrorParametersSchema),
  trace: Schema.optionalKey(Schema.String.annotate({ description: 'Stack trace' })),
}).annotate({ identifier: 'error-response' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const FrameworkMetadataObjectInterfaceSchema = Schema.Struct({
  attribute_code: Schema.String.annotate({ description: 'Code of the attribute.' }),
})
  .annotate({ description: 'Provides metadata about an attribute.' })
  .annotate({ identifier: 'framework-metadata-object-interface' })

export type FrameworkMetadataObjectInterface = Schema.Schema.Type<
  typeof FrameworkMetadataObjectInterfaceSchema
>

export const FrameworkSearchAggregationValueInterfaceSchema = Schema.Struct({
  metrics: Schema.Array(Schema.String).annotate({ description: 'Metrics' }),
  value: Schema.String.annotate({ description: 'Aggregation' }),
})
  .annotate({
    description: 'Interface \\Magento\\Framework\\Api\\Search\\AggregationValueInterface',
  })
  .annotate({ identifier: 'framework-search-aggregation-value-interface' })

export type FrameworkSearchAggregationValueInterface = Schema.Schema.Type<
  typeof FrameworkSearchAggregationValueInterfaceSchema
>

export const FrameworkSearchBucketInterfaceSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Field name' }),
  values: Schema.Array(FrameworkSearchAggregationValueInterfaceSchema).annotate({
    description: 'Field values',
  }),
})
  .annotate({ description: 'Facet Bucket' })
  .annotate({ identifier: 'framework-search-bucket-interface' })

export type FrameworkSearchBucketInterface = Schema.Schema.Type<
  typeof FrameworkSearchBucketInterfaceSchema
>

export const FrameworkSearchAggregationInterfaceSchema = Schema.Struct({
  bucket_names: Schema.Array(Schema.String).annotate({ description: 'Document field names' }),
  buckets: Schema.Array(FrameworkSearchBucketInterfaceSchema).annotate({
    description: 'All Document fields',
  }),
})
  .annotate({ description: 'Faceted data' })
  .annotate({ identifier: 'framework-search-aggregation-interface' })

export type FrameworkSearchAggregationInterface = Schema.Schema.Type<
  typeof FrameworkSearchAggregationInterfaceSchema
>

export const FrameworkSearchDocumentInterfaceSchema = Schema.Struct({
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  id: Schema.Number.check(Schema.isInt()),
})
  .annotate({ description: 'Interface \\Magento\\Framework\\Api\\Search\\DocumentInterface' })
  .annotate({ identifier: 'framework-search-document-interface' })

export type FrameworkSearchDocumentInterface = Schema.Schema.Type<
  typeof FrameworkSearchDocumentInterfaceSchema
>

export const FrameworkSearchSearchCriteriaInterfaceSchema = Schema.Struct({
  current_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page.' }),
  ),
  filter_groups: Schema.Array(FrameworkSearchFilterGroupSchema).annotate({
    description: 'A list of filter groups.',
  }),
  page_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Page size.' }),
  ),
  request_name: Schema.String,
  sort_orders: Schema.optionalKey(
    Schema.Array(FrameworkSortOrderSchema).annotate({ description: 'Sort order.' }),
  ),
})
  .annotate({ description: 'Interface SearchCriteriaInterface' })
  .annotate({ identifier: 'framework-search-search-criteria-interface' })

export type FrameworkSearchSearchCriteriaInterface = Schema.Schema.Type<
  typeof FrameworkSearchSearchCriteriaInterfaceSchema
>

export const FrameworkSearchSearchResultInterfaceSchema = Schema.Struct({
  aggregations: FrameworkSearchAggregationInterfaceSchema,
  items: Schema.Array(FrameworkSearchDocumentInterfaceSchema),
  search_criteria: FrameworkSearchSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface SearchResultInterface' })
  .annotate({ identifier: 'framework-search-search-result-interface' })

export type FrameworkSearchSearchResultInterface = Schema.Schema.Type<
  typeof FrameworkSearchSearchResultInterfaceSchema
>

export const GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\GiftCardAccount\\Api\\Data\\GiftCardAccountInterface',
  })
  .annotate({ identifier: 'gift-card-account-data-gift-card-account-extension-interface' })

export type GiftCardAccountDataGiftCardAccountExtensionInterface = Schema.Schema.Type<
  typeof GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema
>

export const GiftCardAccountDataGiftCardAccountInterfaceSchema = Schema.Struct({
  base_gift_cards_amount: Schema.Number.annotate({ description: 'Cards amount in base currency' }),
  base_gift_cards_amount_used: Schema.Number.annotate({
    description: 'Cards amount used in base currency',
  }),
  extension_attributes: Schema.optionalKey(
    GiftCardAccountDataGiftCardAccountExtensionInterfaceSchema,
  ),
  gift_cards: Schema.Array(Schema.String).annotate({ description: 'Cards codes' }),
  gift_cards_amount: Schema.Number.annotate({ description: 'Cards amount in quote currency' }),
  gift_cards_amount_used: Schema.Number.annotate({
    description: 'Cards amount used in quote currency',
  }),
})
  .annotate({ description: 'Gift Card Account data' })
  .annotate({ identifier: 'gift-card-account-data-gift-card-account-interface' })

export type GiftCardAccountDataGiftCardAccountInterface = Schema.Schema.Type<
  typeof GiftCardAccountDataGiftCardAccountInterfaceSchema
>

export const GiftCardAccountDataGiftCardInterfaceSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'Amount' }),
  base_amount: Schema.Number.annotate({ description: 'Base Amount' }),
  code: Schema.String.annotate({ description: 'Code' }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' }),
})
  .annotate({ description: 'Gift Card data' })
  .annotate({ identifier: 'gift-card-account-data-gift-card-interface' })

export type GiftCardAccountDataGiftCardInterface = Schema.Schema.Type<
  typeof GiftCardAccountDataGiftCardInterfaceSchema
>

export const GiftMessageDataMessageExtensionInterfaceSchema = Schema.Struct({
  entity_id: Schema.optionalKey(Schema.String),
  entity_type: Schema.optionalKey(Schema.String),
  wrapping_add_printed_card: Schema.optionalKey(Schema.Boolean),
  wrapping_allow_gift_receipt: Schema.optionalKey(Schema.Boolean),
  wrapping_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\GiftMessage\\Api\\Data\\MessageInterface',
  })
  .annotate({ identifier: 'gift-message-data-message-extension-interface' })

export type GiftMessageDataMessageExtensionInterface = Schema.Schema.Type<
  typeof GiftMessageDataMessageExtensionInterfaceSchema
>

export const GiftMessageDataMessageInterfaceSchema = Schema.Struct({
  customer_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer ID. Otherwise, null.' }),
  ),
  extension_attributes: Schema.optionalKey(GiftMessageDataMessageExtensionInterfaceSchema),
  gift_message_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Gift message ID. Otherwise, null.',
    }),
  ),
  message: Schema.String.annotate({ description: 'Message text.' }),
  recipient: Schema.String.annotate({ description: 'Recipient name.' }),
  sender: Schema.String.annotate({ description: 'Sender name.' }),
})
  .annotate({ description: 'Interface MessageInterface' })
  .annotate({ identifier: 'gift-message-data-message-interface' })

export type GiftMessageDataMessageInterface = Schema.Schema.Type<
  typeof GiftMessageDataMessageInterfaceSchema
>

export const GiftWrappingDataWrappingExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\GiftWrapping\\Api\\Data\\WrappingInterface',
  })
  .annotate({ identifier: 'gift-wrapping-data-wrapping-extension-interface' })

export type GiftWrappingDataWrappingExtensionInterface = Schema.Schema.Type<
  typeof GiftWrappingDataWrappingExtensionInterfaceSchema
>

export const GiftWrappingDataWrappingInterfaceSchema = Schema.Struct({
  base_currency_code: Schema.optionalKey(Schema.String),
  base_price: Schema.Number,
  design: Schema.String,
  extension_attributes: Schema.optionalKey(GiftWrappingDataWrappingExtensionInterfaceSchema),
  image_base64_content: Schema.optionalKey(Schema.String),
  image_name: Schema.optionalKey(Schema.String),
  image_url: Schema.optionalKey(Schema.String.annotate({ description: 'Wrapping image URL.' })),
  status: Schema.Number.check(Schema.isInt()),
  website_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  wrapping_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: 'Interface WrappingInterface' })
  .annotate({ identifier: 'gift-wrapping-data-wrapping-interface' })

export type GiftWrappingDataWrappingInterface = Schema.Schema.Type<
  typeof GiftWrappingDataWrappingInterfaceSchema
>

export const GiftWrappingDataWrappingSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(GiftWrappingDataWrappingInterfaceSchema).annotate({ description: 'Items' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface WrappingSearchResultsInterface' })
  .annotate({ identifier: 'gift-wrapping-data-wrapping-search-results-interface' })

export type GiftWrappingDataWrappingSearchResultsInterface = Schema.Schema.Type<
  typeof GiftWrappingDataWrappingSearchResultsInterfaceSchema
>

export const NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\AttachmentContentInterface',
  })
  .annotate({ identifier: 'negotiable-quote-data-attachment-content-extension-interface' })

export type NegotiableQuoteDataAttachmentContentExtensionInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema
>

export const NegotiableQuoteDataAttachmentContentInterfaceSchema = Schema.Struct({
  base64_encoded_data: Schema.String.annotate({
    description: 'Media data (base64 encoded content).',
  }),
  extension_attributes: Schema.optionalKey(
    NegotiableQuoteDataAttachmentContentExtensionInterfaceSchema,
  ),
  name: Schema.String.annotate({ description: 'File name.' }),
  type: Schema.String.annotate({ description: 'MIME type.' }),
})
  .annotate({ description: 'Attachment files content interface.' })
  .annotate({ identifier: 'negotiable-quote-data-attachment-content-interface' })

export type NegotiableQuoteDataAttachmentContentInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataAttachmentContentInterfaceSchema
>

export const NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentAttachmentInterface',
  })
  .annotate({ identifier: 'negotiable-quote-data-comment-attachment-extension-interface' })

export type NegotiableQuoteDataCommentAttachmentExtensionInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema
>

export const NegotiableQuoteDataCommentAttachmentInterfaceSchema = Schema.Struct({
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Attachment ID.' }),
  comment_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Comment ID.' }),
  extension_attributes: Schema.optionalKey(
    NegotiableQuoteDataCommentAttachmentExtensionInterfaceSchema,
  ),
  file_name: Schema.String.annotate({ description: 'File name.' }),
  file_path: Schema.String.annotate({ description: 'File path.' }),
  file_type: Schema.String.annotate({ description: 'File type.' }),
})
  .annotate({ description: 'Interface for quote comment attachment.' })
  .annotate({ identifier: 'negotiable-quote-data-comment-attachment-interface' })

export type NegotiableQuoteDataCommentAttachmentInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataCommentAttachmentInterfaceSchema
>

export const NegotiableQuoteDataCommentExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\CommentInterface',
  })
  .annotate({ identifier: 'negotiable-quote-data-comment-extension-interface' })

export type NegotiableQuoteDataCommentExtensionInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataCommentExtensionInterfaceSchema
>

export const NegotiableQuoteDataCommentInterfaceSchema = Schema.Struct({
  attachments: Schema.Array(NegotiableQuoteDataCommentAttachmentInterfaceSchema).annotate({
    description: 'Existing attachments.',
  }),
  comment: Schema.String.annotate({ description: 'Comment.' }),
  created_at: Schema.String.annotate({ description: 'Comment created at.' }),
  creator_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Comment creator ID.' }),
  creator_type: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The comment creator type.',
  }),
  entity_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Comment ID.' }),
  extension_attributes: Schema.optionalKey(NegotiableQuoteDataCommentExtensionInterfaceSchema),
  is_decline: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is quote was declined by seller.',
  }),
  is_draft: Schema.Number.check(Schema.isInt()).annotate({ description: 'Is quote draft flag.' }),
  parent_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Negotiable quote ID, that this comment belongs to.',
  }),
})
  .annotate({ description: 'Interface CommentInterface' })
  .annotate({ identifier: 'negotiable-quote-data-comment-interface' })

export type NegotiableQuoteDataCommentInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataCommentInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteInterface',
  })
  .annotate({ identifier: 'negotiable-quote-data-negotiable-quote-extension-interface' })

export type NegotiableQuoteDataNegotiableQuoteExtensionInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteInterfaceSchema = Schema.Struct({
  applied_rule_ids: Schema.String.annotate({ description: 'Quote rules.' }),
  base_negotiated_total_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quote negotiated total price in base currency.' }),
  ),
  base_original_total_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quote original total price in base currency.' }),
  ),
  creator_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Quote creator id.' }),
  creator_type: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quote creator type.',
  }),
  deleted_sku: Schema.String.annotate({ description: 'Deleted products sku.' }),
  email_notification_status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Email notification status.',
  }),
  expiration_period: Schema.String.annotate({ description: 'Expiration period.' }),
  extension_attributes: Schema.optionalKey(
    NegotiableQuoteDataNegotiableQuoteExtensionInterfaceSchema,
  ),
  has_unconfirmed_changes: Schema.Boolean.annotate({ description: 'Has unconfirmed changes.' }),
  is_address_draft: Schema.Boolean.annotate({ description: 'Is address draft.' }),
  is_customer_price_changed: Schema.Boolean.annotate({ description: 'Customer price changes.' }),
  is_regular_quote: Schema.Boolean.annotate({ description: 'Is regular quote.' }),
  is_shipping_tax_changed: Schema.Boolean.annotate({ description: 'Shipping tax changes.' }),
  negotiated_price_type: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Negotiated price type.',
  }),
  negotiated_price_value: Schema.Number.annotate({ description: 'Negotiated price value.' }),
  negotiated_total_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quote negotiated total price.' }),
  ),
  notifications: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quote notifications.',
  }),
  original_total_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quote original total price.' }),
  ),
  quote_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Negotiable quote ID.' }),
  quote_name: Schema.String.annotate({ description: 'Negotiable quote name.' }),
  shipping_price: Schema.Number.annotate({ description: 'Proposed shipping price.' }),
  status: Schema.String.annotate({ description: 'Negotiable quote status.' }),
})
  .annotate({ description: 'Interface NegotiableQuoteInterface' })
  .annotate({ identifier: 'negotiable-quote-data-negotiable-quote-interface' })

export type NegotiableQuoteDataNegotiableQuoteInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataNegotiableQuoteInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\NegotiableQuote\\Api\\Data\\NegotiableQuoteItemInterface',
  })
  .annotate({ identifier: 'negotiable-quote-data-negotiable-quote-item-extension-interface' })

export type NegotiableQuoteDataNegotiableQuoteItemExtensionInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema
>

export const NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(
    NegotiableQuoteDataNegotiableQuoteItemExtensionInterfaceSchema,
  ),
  item_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Quote item id' }),
  original_discount_amount: Schema.Number.annotate({
    description: 'Quote item original discount amount',
  }),
  original_price: Schema.Number.annotate({ description: 'Quote item original price' }),
  original_tax_amount: Schema.Number.annotate({ description: 'Quote item original tax amount' }),
})
  .annotate({ description: 'Interface CompanyQuoteConfigInterface' })
  .annotate({ identifier: 'negotiable-quote-data-negotiable-quote-item-interface' })

export type NegotiableQuoteDataNegotiableQuoteItemInterface = Schema.Schema.Type<
  typeof NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema
>

export const PaymentDataPaymentAdditionalInfoInterfaceSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Object key' }),
  value: Schema.String.annotate({ description: 'Object value' }),
})
  .annotate({ description: 'Payment additional info interface.' })
  .annotate({ identifier: 'payment-data-payment-additional-info-interface' })

export type PaymentDataPaymentAdditionalInfoInterface = Schema.Schema.Type<
  typeof PaymentDataPaymentAdditionalInfoInterfaceSchema
>

export const QuoteDataShippingAssignmentExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingAssignmentInterface',
  })
  .annotate({ identifier: 'quote-data-shipping-assignment-extension-interface' })

export type QuoteDataShippingAssignmentExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataShippingAssignmentExtensionInterfaceSchema
>

export const QuoteDataCartItemExtensionInterfaceSchema = Schema.Struct({
  negotiable_quote_item: Schema.optionalKey(NegotiableQuoteDataNegotiableQuoteItemInterfaceSchema),
})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartItemInterface',
  })
  .annotate({ identifier: 'quote-data-cart-item-extension-interface' })

export type QuoteDataCartItemExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataCartItemExtensionInterfaceSchema
>

export const QuoteDataProductOptionExtensionInterfaceSchema = Schema.Struct({
  bundle_options: Schema.optionalKey(Schema.Array(BundleDataBundleOptionInterfaceSchema)),
  configurable_item_options: Schema.optionalKey(
    Schema.Array(ConfigurableProductDataConfigurableItemOptionValueInterfaceSchema),
  ),
  custom_options: Schema.optionalKey(Schema.Array(CatalogDataCustomOptionInterfaceSchema)),
  downloadable_option: Schema.optionalKey(DownloadableDataDownloadableOptionInterfaceSchema),
  giftcard_item_option: Schema.optionalKey(GiftCardDataGiftCardOptionInterfaceSchema),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ProductOptionInterface',
  })
  .annotate({ identifier: 'quote-data-product-option-extension-interface' })

export type QuoteDataProductOptionExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataProductOptionExtensionInterfaceSchema
>

export const QuoteDataProductOptionInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(QuoteDataProductOptionExtensionInterfaceSchema),
})
  .annotate({ description: 'Product option interface' })
  .annotate({ identifier: 'quote-data-product-option-interface' })

export type QuoteDataProductOptionInterface = Schema.Schema.Type<
  typeof QuoteDataProductOptionInterfaceSchema
>

export const QuoteDataCartItemInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(QuoteDataCartItemExtensionInterfaceSchema),
  item_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Item ID. Otherwise, null.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product name. Otherwise, null.' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Product price. Otherwise, null.' }),
  ),
  product_option: Schema.optionalKey(QuoteDataProductOptionInterfaceSchema),
  product_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product type. Otherwise, null.' }),
  ),
  qty: Schema.Number.annotate({ description: 'Product quantity.' }),
  quote_id: Schema.String.annotate({ description: 'Quote id.' }),
  sku: Schema.optionalKey(Schema.String.annotate({ description: 'Product SKU. Otherwise, null.' })),
})
  .annotate({ description: 'Interface CartItemInterface' })
  .annotate({ identifier: 'quote-data-cart-item-interface' })

export type QuoteDataCartItemInterface = Schema.Schema.Type<typeof QuoteDataCartItemInterfaceSchema>

export const QuoteDataShippingExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingInterface',
  })
  .annotate({ identifier: 'quote-data-shipping-extension-interface' })

export type QuoteDataShippingExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataShippingExtensionInterfaceSchema
>

export const QuoteDataShippingInterfaceSchema = Schema.Struct({
  address: QuoteDataAddressInterfaceSchema,
  extension_attributes: Schema.optionalKey(QuoteDataShippingExtensionInterfaceSchema),
  method: Schema.String.annotate({ description: 'Shipping method' }),
})
  .annotate({ description: 'Interface ShippingInterface' })
  .annotate({ identifier: 'quote-data-shipping-interface' })

export type QuoteDataShippingInterface = Schema.Schema.Type<typeof QuoteDataShippingInterfaceSchema>

export const QuoteDataShippingAssignmentInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(QuoteDataShippingAssignmentExtensionInterfaceSchema),
  items: Schema.Array(QuoteDataCartItemInterfaceSchema),
  shipping: QuoteDataShippingInterfaceSchema,
})
  .annotate({ description: 'Interface ShippingAssignmentInterface' })
  .annotate({ identifier: 'quote-data-shipping-assignment-interface' })

export type QuoteDataShippingAssignmentInterface = Schema.Schema.Type<
  typeof QuoteDataShippingAssignmentInterfaceSchema
>

export const QuoteDataCartExtensionInterfaceSchema = Schema.Struct({
  amazon_order_reference_id: Schema.optionalKey(Schema.String),
  negotiable_quote: Schema.optionalKey(NegotiableQuoteDataNegotiableQuoteInterfaceSchema),
  shipping_assignments: Schema.optionalKey(
    Schema.Array(QuoteDataShippingAssignmentInterfaceSchema),
  ),
})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CartInterface',
  })
  .annotate({ identifier: 'quote-data-cart-extension-interface' })

export type QuoteDataCartExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataCartExtensionInterfaceSchema
>

export const QuoteDataCurrencyExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\CurrencyInterface',
  })
  .annotate({ identifier: 'quote-data-currency-extension-interface' })

export type QuoteDataCurrencyExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataCurrencyExtensionInterfaceSchema
>

export const QuoteDataCurrencyInterfaceSchema = Schema.Struct({
  base_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base currency code' }),
  ),
  base_to_global_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base currency to global currency rate' }),
  ),
  base_to_quote_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base currency to quote currency rate' }),
  ),
  extension_attributes: Schema.optionalKey(QuoteDataCurrencyExtensionInterfaceSchema),
  global_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Global currency code' }),
  ),
  quote_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Quote currency code' }),
  ),
  store_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Store currency code' }),
  ),
  store_to_base_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Store currency to base currency rate' }),
  ),
  store_to_quote_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Store currency to quote currency rate' }),
  ),
})
  .annotate({ description: 'Interface CurrencyInterface' })
  .annotate({ identifier: 'quote-data-currency-interface' })

export type QuoteDataCurrencyInterface = Schema.Schema.Type<typeof QuoteDataCurrencyInterfaceSchema>

export const QuoteDataCartInterfaceSchema = Schema.Struct({
  billing_address: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
  converted_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cart conversion date and time. Otherwise, null.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cart creation date and time. Otherwise, null.' }),
  ),
  currency: Schema.optionalKey(QuoteDataCurrencyInterfaceSchema),
  customer: CustomerDataCustomerInterfaceSchema,
  customer_is_guest: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'For guest customers, false for logged in customers' }),
  ),
  customer_note: Schema.optionalKey(Schema.String.annotate({ description: 'Notice text' })),
  customer_note_notify: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Customer notification flag' }),
  ),
  customer_tax_class_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer tax class ID.' }),
  ),
  extension_attributes: Schema.optionalKey(QuoteDataCartExtensionInterfaceSchema),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Cart/quote ID.' }),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Active status flag value. Otherwise, null.' }),
  ),
  is_virtual: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Virtual flag value. Otherwise, null.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(QuoteDataCartItemInterfaceSchema).annotate({
      description: 'Array of items. Otherwise, null.',
    }),
  ),
  items_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of different items or products in the cart. Otherwise, null.',
    }),
  ),
  items_qty: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total quantity of all cart items. Otherwise, null.' }),
  ),
  orig_order_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Original order ID. Otherwise, null.',
    }),
  ),
  reserved_order_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reserved order ID. Otherwise, null.' }),
  ),
  store_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Store identifier' }),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cart last update date and time. Otherwise, null.' }),
  ),
})
  .annotate({ description: 'Interface CartInterface' })
  .annotate({ identifier: 'quote-data-cart-interface' })

export type QuoteDataCartInterface = Schema.Schema.Type<typeof QuoteDataCartInterfaceSchema>

export const QuoteDataCartSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(QuoteDataCartInterfaceSchema).annotate({ description: 'Carts list.' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface CartSearchResultsInterface' })
  .annotate({ identifier: 'quote-data-cart-search-results-interface' })

export type QuoteDataCartSearchResultsInterface = Schema.Schema.Type<
  typeof QuoteDataCartSearchResultsInterfaceSchema
>

export const QuoteDataPaymentExtensionInterfaceSchema = Schema.Struct({
  agreement_ids: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\PaymentInterface',
  })
  .annotate({ identifier: 'quote-data-payment-extension-interface' })

export type QuoteDataPaymentExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataPaymentExtensionInterfaceSchema
>

export const QuoteDataPaymentInterfaceSchema = Schema.Struct({
  additional_data: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Payment additional details' }),
  ),
  extension_attributes: Schema.optionalKey(QuoteDataPaymentExtensionInterfaceSchema),
  method: Schema.String.annotate({ description: 'Payment method code' }),
  po_number: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase order number' })),
})
  .annotate({ description: 'Interface PaymentInterface' })
  .annotate({ identifier: 'quote-data-payment-interface' })

export type QuoteDataPaymentInterface = Schema.Schema.Type<typeof QuoteDataPaymentInterfaceSchema>

export const QuoteDataShippingMethodExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\ShippingMethodInterface',
  })
  .annotate({ identifier: 'quote-data-shipping-method-extension-interface' })

export type QuoteDataShippingMethodExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataShippingMethodExtensionInterfaceSchema
>

export const QuoteDataShippingMethodInterfaceSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'Shipping amount in store currency.' }),
  available: Schema.Boolean.annotate({
    description: 'The value of the availability flag for the current shipping method.',
  }),
  base_amount: Schema.Number.annotate({ description: 'Shipping amount in base currency.' }),
  carrier_code: Schema.String.annotate({ description: 'Shipping carrier code.' }),
  carrier_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shipping carrier title. Otherwise, null.' }),
  ),
  error_message: Schema.String.annotate({ description: 'Shipping Error message.' }),
  extension_attributes: Schema.optionalKey(QuoteDataShippingMethodExtensionInterfaceSchema),
  method_code: Schema.String.annotate({ description: 'Shipping method code.' }),
  method_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shipping method title. Otherwise, null.' }),
  ),
  price_excl_tax: Schema.Number.annotate({ description: 'Shipping price excl tax.' }),
  price_incl_tax: Schema.Number.annotate({ description: 'Shipping price incl tax.' }),
})
  .annotate({ description: 'Interface ShippingMethodInterface' })
  .annotate({ identifier: 'quote-data-shipping-method-interface' })

export type QuoteDataShippingMethodInterface = Schema.Schema.Type<
  typeof QuoteDataShippingMethodInterfaceSchema
>

export const QuoteDataTotalsAdditionalDataExtensionInterfaceSchema = Schema.Struct({
  gift_messages: Schema.optionalKey(Schema.Array(GiftMessageDataMessageInterfaceSchema)),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Quote\\Api\\Data\\TotalsAdditionalDataInterface',
  })
  .annotate({ identifier: 'quote-data-totals-additional-data-extension-interface' })

export type QuoteDataTotalsAdditionalDataExtensionInterface = Schema.Schema.Type<
  typeof QuoteDataTotalsAdditionalDataExtensionInterfaceSchema
>

export const QuoteDataTotalsAdditionalDataInterfaceSchema = Schema.Struct({
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  extension_attributes: Schema.optionalKey(QuoteDataTotalsAdditionalDataExtensionInterfaceSchema),
})
  .annotate({ description: 'Additional data for totals collection.' })
  .annotate({ identifier: 'quote-data-totals-additional-data-interface' })

export type QuoteDataTotalsAdditionalDataInterface = Schema.Schema.Type<
  typeof QuoteDataTotalsAdditionalDataInterfaceSchema
>

export const RequisitionListDataRequisitionListExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListInterface',
  })
  .annotate({ identifier: 'requisition-list-data-requisition-list-extension-interface' })

export type RequisitionListDataRequisitionListExtensionInterface = Schema.Schema.Type<
  typeof RequisitionListDataRequisitionListExtensionInterfaceSchema
>

export const RequisitionListDataRequisitionListItemExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\RequisitionList\\Api\\Data\\RequisitionListItemInterface',
  })
  .annotate({ identifier: 'requisition-list-data-requisition-list-item-extension-interface' })

export type RequisitionListDataRequisitionListItemExtensionInterface = Schema.Schema.Type<
  typeof RequisitionListDataRequisitionListItemExtensionInterfaceSchema
>

export const RequisitionListDataRequisitionListItemInterfaceSchema = Schema.Struct({
  added_at: Schema.String.annotate({ description: 'Added_at value.' }),
  extension_attributes: Schema.optionalKey(
    RequisitionListDataRequisitionListItemExtensionInterfaceSchema,
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Requisition List ID.' }),
  options: Schema.Array(Schema.String).annotate({ description: 'Requisition list item options.' }),
  qty: Schema.Number.annotate({ description: 'Product Qty.' }),
  requisition_list_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Requisition List ID.',
  }),
  sku: Schema.String.annotate({ description: 'Product SKU.' }),
  store_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Store ID.' }),
})
  .annotate({ description: 'Interface RequisitionListItemInterface' })
  .annotate({ identifier: 'requisition-list-data-requisition-list-item-interface' })

export type RequisitionListDataRequisitionListItemInterface = Schema.Schema.Type<
  typeof RequisitionListDataRequisitionListItemInterfaceSchema
>

export const RequisitionListDataRequisitionListInterfaceSchema = Schema.Struct({
  customer_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer ID' }),
  description: Schema.String.annotate({ description: 'Requisition List Description' }),
  extension_attributes: Schema.optionalKey(
    RequisitionListDataRequisitionListExtensionInterfaceSchema,
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Requisition List ID' }),
  items: Schema.Array(RequisitionListDataRequisitionListItemInterfaceSchema).annotate({
    description: 'Requisition List Items',
  }),
  name: Schema.String.annotate({ description: 'Requisition List Name' }),
  updated_at: Schema.String.annotate({ description: 'Requisition List Update Time' }),
})
  .annotate({ description: 'Interface RequisitionListInterface' })
  .annotate({ identifier: 'requisition-list-data-requisition-list-interface' })

export type RequisitionListDataRequisitionListInterface = Schema.Schema.Type<
  typeof RequisitionListDataRequisitionListInterfaceSchema
>

export const RmaDataCommentExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\CommentInterface',
  })
  .annotate({ identifier: 'rma-data-comment-extension-interface' })

export type RmaDataCommentExtensionInterface = Schema.Schema.Type<
  typeof RmaDataCommentExtensionInterfaceSchema
>

export const RmaDataCommentInterfaceSchema = Schema.Struct({
  admin: Schema.Boolean.annotate({ description: 'Is_admin' }),
  comment: Schema.String.annotate({ description: 'Comment' }),
  created_at: Schema.String.annotate({ description: 'Created_at' }),
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  customer_notified: Schema.Boolean.annotate({ description: 'Is_customer_notified' }),
  entity_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Entity_id' }),
  extension_attributes: Schema.optionalKey(RmaDataCommentExtensionInterfaceSchema),
  rma_entity_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Rma Id' }),
  status: Schema.String.annotate({ description: 'Status' }),
  visible_on_front: Schema.Boolean.annotate({ description: 'Is_visible_on_front' }),
})
  .annotate({ description: 'Interface CommentInterface' })
  .annotate({ identifier: 'rma-data-comment-interface' })

export type RmaDataCommentInterface = Schema.Schema.Type<typeof RmaDataCommentInterfaceSchema>

export const RmaDataCommentSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(RmaDataCommentInterfaceSchema).annotate({
    description: 'Rma Status History list',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface CommentSearchResultInterface' })
  .annotate({ identifier: 'rma-data-comment-search-result-interface' })

export type RmaDataCommentSearchResultInterface = Schema.Schema.Type<
  typeof RmaDataCommentSearchResultInterfaceSchema
>

export const RmaDataItemExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\ItemInterface',
  })
  .annotate({ identifier: 'rma-data-item-extension-interface' })

export type RmaDataItemExtensionInterface = Schema.Schema.Type<
  typeof RmaDataItemExtensionInterfaceSchema
>

export const RmaDataItemInterfaceSchema = Schema.Struct({
  condition: Schema.String.annotate({ description: 'Condition' }),
  entity_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' }),
  extension_attributes: Schema.optionalKey(RmaDataItemExtensionInterfaceSchema),
  order_item_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order_item_id' }),
  qty_approved: Schema.Number.check(Schema.isInt()).annotate({ description: 'Qty_approved' }),
  qty_authorized: Schema.Number.check(Schema.isInt()).annotate({ description: 'Qty_authorized' }),
  qty_requested: Schema.Number.check(Schema.isInt()).annotate({ description: 'Qty_requested' }),
  qty_returned: Schema.Number.check(Schema.isInt()).annotate({ description: 'Qty_returned' }),
  reason: Schema.String.annotate({ description: 'Reason' }),
  resolution: Schema.String.annotate({ description: 'Resolution' }),
  rma_entity_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'RMA id' }),
  status: Schema.String.annotate({ description: 'Status' }),
})
  .annotate({ description: 'Interface CategoryInterface' })
  .annotate({ identifier: 'rma-data-item-interface' })

export type RmaDataItemInterface = Schema.Schema.Type<typeof RmaDataItemInterfaceSchema>

export const RmaDataRmaExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\RmaInterface',
  })
  .annotate({ identifier: 'rma-data-rma-extension-interface' })

export type RmaDataRmaExtensionInterface = Schema.Schema.Type<
  typeof RmaDataRmaExtensionInterfaceSchema
>

export const RmaDataTrackExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Rma\\Api\\Data\\TrackInterface',
  })
  .annotate({ identifier: 'rma-data-track-extension-interface' })

export type RmaDataTrackExtensionInterface = Schema.Schema.Type<
  typeof RmaDataTrackExtensionInterfaceSchema
>

export const RmaDataTrackInterfaceSchema = Schema.Struct({
  carrier_code: Schema.String.annotate({ description: 'Carrier code' }),
  carrier_title: Schema.String.annotate({ description: 'Carrier title' }),
  entity_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Entity id' }),
  extension_attributes: Schema.optionalKey(RmaDataTrackExtensionInterfaceSchema),
  rma_entity_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Rma entity id' }),
  track_number: Schema.String.annotate({ description: 'Track number' }),
})
  .annotate({ description: 'Interface TrackInterface' })
  .annotate({ identifier: 'rma-data-track-interface' })

export type RmaDataTrackInterface = Schema.Schema.Type<typeof RmaDataTrackInterfaceSchema>

export const RmaDataRmaInterfaceSchema = Schema.Struct({
  comments: Schema.Array(RmaDataCommentInterfaceSchema).annotate({ description: 'Comments list' }),
  custom_attributes: Schema.optionalKey(
    Schema.Array(FrameworkAttributeInterfaceSchema).annotate({
      description: 'Custom attributes values.',
    }),
  ),
  customer_custom_email: Schema.String.annotate({ description: 'Customer_custom_email' }),
  customer_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer_id' }),
  date_requested: Schema.String.annotate({ description: 'Date_requested' }),
  entity_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Entity_id' }),
  extension_attributes: Schema.optionalKey(RmaDataRmaExtensionInterfaceSchema),
  increment_id: Schema.String.annotate({ description: 'Entity_id' }),
  items: Schema.Array(RmaDataItemInterfaceSchema).annotate({ description: 'Items' }),
  order_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order_id' }),
  order_increment_id: Schema.String.annotate({ description: 'Order_increment_id' }),
  status: Schema.String.annotate({ description: 'Status' }),
  store_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Store_id' }),
  tracks: Schema.Array(RmaDataTrackInterfaceSchema).annotate({ description: 'Tracks list' }),
})
  .annotate({ description: 'Interface RmaInterface' })
  .annotate({ identifier: 'rma-data-rma-interface' })

export type RmaDataRmaInterface = Schema.Schema.Type<typeof RmaDataRmaInterfaceSchema>

export const RmaDataRmaSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(RmaDataRmaInterfaceSchema).annotate({ description: 'Rma list' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface RmaSearchResultInterface' })
  .annotate({ identifier: 'rma-data-rma-search-result-interface' })

export type RmaDataRmaSearchResultInterface = Schema.Schema.Type<
  typeof RmaDataRmaSearchResultInterfaceSchema
>

export const RmaDataTrackSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(RmaDataTrackInterfaceSchema).annotate({ description: 'Rma list' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface TrackSearchResultInterface' })
  .annotate({ identifier: 'rma-data-track-search-result-interface' })

export type RmaDataTrackSearchResultInterface = Schema.Schema.Type<
  typeof RmaDataTrackSearchResultInterfaceSchema
>

export const SalesDataCreditmemoCommentCreationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentCreationInterface',
  })
  .annotate({ identifier: 'sales-data-creditmemo-comment-creation-extension-interface' })

export type SalesDataCreditmemoCommentCreationExtensionInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoCommentCreationExtensionInterfaceSchema
>

export const SalesDataCreditmemoCommentCreationInterfaceSchema = Schema.Struct({
  comment: Schema.String.annotate({ description: 'Comment.' }),
  extension_attributes: Schema.optionalKey(
    SalesDataCreditmemoCommentCreationExtensionInterfaceSchema,
  ),
  is_visible_on_front: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-visible-on-storefront flag value.',
  }),
})
  .annotate({ description: 'Interface CreditmemoCommentCreationInterface' })
  .annotate({ identifier: 'sales-data-creditmemo-comment-creation-interface' })

export type SalesDataCreditmemoCommentCreationInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoCommentCreationInterfaceSchema
>

export const SalesDataCreditmemoCommentExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCommentInterface',
  })
  .annotate({ identifier: 'sales-data-creditmemo-comment-extension-interface' })

export type SalesDataCreditmemoCommentExtensionInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoCommentExtensionInterfaceSchema
>

export const SalesDataCreditmemoCommentInterfaceSchema = Schema.Struct({
  comment: Schema.String.annotate({ description: 'Comment.' }),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created-at timestamp.' })),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Credit memo ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataCreditmemoCommentExtensionInterfaceSchema),
  is_customer_notified: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-customer-notified flag value.',
  }),
  is_visible_on_front: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-visible-on-storefront flag value.',
  }),
  parent_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent ID.' }),
})
  .annotate({
    description:
      'Credit memo comment interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  })
  .annotate({ identifier: 'sales-data-creditmemo-comment-interface' })

export type SalesDataCreditmemoCommentInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoCommentInterfaceSchema
>

export const SalesDataCreditmemoCommentSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesDataCreditmemoCommentInterfaceSchema).annotate({
    description: 'Array of collection items.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({
    description:
      'Credit memo comment search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo usually includes comments that detail why the credit memo amount was credited to the customer.',
  })
  .annotate({ identifier: 'sales-data-creditmemo-comment-search-result-interface' })

export type SalesDataCreditmemoCommentSearchResultInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoCommentSearchResultInterfaceSchema
>

export const SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema = Schema.Struct({
  return_to_stock_items: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoCreationArgumentsInterface',
  })
  .annotate({ identifier: 'sales-data-creditmemo-creation-arguments-extension-interface' })

export type SalesDataCreditmemoCreationArgumentsExtensionInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataCreditmemoCreationArgumentsInterfaceSchema = Schema.Struct({
  adjustment_negative: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo negative adjustment.' }),
  ),
  adjustment_positive: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo positive adjustment.' }),
  ),
  extension_attributes: Schema.optionalKey(
    SalesDataCreditmemoCreationArgumentsExtensionInterfaceSchema,
  ),
  shipping_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo shipping amount.' }),
  ),
})
  .annotate({ description: 'Interface CreditmemoCreationArgumentsInterface' })
  .annotate({ identifier: 'sales-data-creditmemo-creation-arguments-interface' })

export type SalesDataCreditmemoCreationArgumentsInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoCreationArgumentsInterfaceSchema
>

export const SalesDataCreditmemoExtensionInterfaceSchema = Schema.Struct({
  base_customer_balance_amount: Schema.optionalKey(Schema.Number),
  base_gift_cards_amount: Schema.optionalKey(Schema.Number),
  customer_balance_amount: Schema.optionalKey(Schema.Number),
  gift_cards_amount: Schema.optionalKey(Schema.Number),
  gw_base_price: Schema.optionalKey(Schema.String),
  gw_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_card_base_price: Schema.optionalKey(Schema.String),
  gw_card_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_card_price: Schema.optionalKey(Schema.String),
  gw_card_tax_amount: Schema.optionalKey(Schema.String),
  gw_items_base_price: Schema.optionalKey(Schema.String),
  gw_items_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_items_price: Schema.optionalKey(Schema.String),
  gw_items_tax_amount: Schema.optionalKey(Schema.String),
  gw_price: Schema.optionalKey(Schema.String),
  gw_tax_amount: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoInterface',
  })
  .annotate({ identifier: 'sales-data-creditmemo-extension-interface' })

export type SalesDataCreditmemoExtensionInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemExtensionInterfaceSchema = Schema.Struct({
  invoice_text_codes: Schema.optionalKey(Schema.Array(Schema.String)),
  tax_codes: Schema.optionalKey(Schema.Array(Schema.String)),
  vertex_tax_codes: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemInterface',
  })
  .annotate({ identifier: 'sales-data-creditmemo-item-extension-interface' })

export type SalesDataCreditmemoItemExtensionInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoItemExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemInterfaceSchema = Schema.Struct({
  additional_data: Schema.optionalKey(Schema.String.annotate({ description: 'Additional data.' })),
  base_cost: Schema.Number.annotate({ description: 'The base cost for a credit memo item.' }),
  base_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The base discount amount for a credit memo item.' }),
  ),
  base_discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The base discount tax compensation amount for a credit memo item.',
    }),
  ),
  base_price: Schema.Number.annotate({ description: 'The base price for a credit memo item.' }),
  base_price_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base price including tax.' }),
  ),
  base_row_total: Schema.optionalKey(Schema.Number.annotate({ description: 'Base row total.' })),
  base_row_total_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base row total including tax.' }),
  ),
  base_tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Base tax amount.' })),
  base_weee_tax_applied_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base WEEE tax applied amount.' }),
  ),
  base_weee_tax_applied_row_amnt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base WEEE tax applied row amount.' }),
  ),
  base_weee_tax_disposition: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base WEEE tax disposition.' }),
  ),
  base_weee_tax_row_disposition: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base WEEE tax row disposition.' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Description.' })),
  discount_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Discount amount.' })),
  discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount tax compensation amount.' }),
  ),
  entity_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Credit memo item ID.' }),
  extension_attributes: Schema.optionalKey(SalesDataCreditmemoItemExtensionInterfaceSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
  order_item_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order item ID.' }),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent ID.' }),
  ),
  price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price.' })),
  price_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Price including tax.' }),
  ),
  product_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Product ID.' }),
  ),
  qty: Schema.Number.annotate({ description: 'Quantity.' }),
  row_total: Schema.optionalKey(Schema.Number.annotate({ description: 'Row total.' })),
  row_total_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Row total including tax.' }),
  ),
  sku: Schema.optionalKey(Schema.String.annotate({ description: 'SKU.' })),
  tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount.' })),
  weee_tax_applied: Schema.optionalKey(
    Schema.String.annotate({ description: 'WEEE tax applied.' }),
  ),
  weee_tax_applied_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WEEE tax applied amount.' }),
  ),
  weee_tax_applied_row_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WEEE tax applied row amount.' }),
  ),
  weee_tax_disposition: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WEEE tax disposition.' }),
  ),
  weee_tax_row_disposition: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WEEE tax row disposition.' }),
  ),
})
  .annotate({
    description:
      'Credit memo item interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases. A credit memo item is an invoiced item for which a merchant creates a credit memo.',
  })
  .annotate({ identifier: 'sales-data-creditmemo-item-interface' })

export type SalesDataCreditmemoItemInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoItemInterfaceSchema
>

export const SalesDataCreditmemoInterfaceSchema = Schema.Struct({
  adjustment: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo adjustment.' }),
  ),
  adjustment_negative: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo negative adjustment.' }),
  ),
  adjustment_positive: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo positive adjustment.' }),
  ),
  base_adjustment: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base adjustment.' }),
  ),
  base_adjustment_negative: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo negative base adjustment.' }),
  ),
  base_adjustment_positive: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo positive base adjustment.' }),
  ),
  base_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit memo base currency code.' }),
  ),
  base_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base discount amount.' }),
  ),
  base_discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base discount tax compensation amount.' }),
  ),
  base_grand_total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base grand total.' }),
  ),
  base_shipping_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base shipping amount.' }),
  ),
  base_shipping_discount_tax_compensation_amnt: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Credit memo base shipping discount tax compensation amount.',
    }),
  ),
  base_shipping_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base shipping including tax.' }),
  ),
  base_shipping_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base shipping tax amount.' }),
  ),
  base_subtotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base subtotal.' }),
  ),
  base_subtotal_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base subtotal including tax.' }),
  ),
  base_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base tax amount.' }),
  ),
  base_to_global_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base-to-global rate.' }),
  ),
  base_to_order_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo base-to-order rate.' }),
  ),
  billing_address_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Credit memo billing address ID.',
    }),
  ),
  comments: Schema.optionalKey(
    Schema.Array(SalesDataCreditmemoCommentInterfaceSchema).annotate({
      description: 'Array of any credit memo comments. Otherwise, null.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit memo created-at timestamp.' }),
  ),
  creditmemo_status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Credit memo status.' }),
  ),
  discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo discount amount.' }),
  ),
  discount_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit memo discount description.' }),
  ),
  discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo discount tax compensation amount.' }),
  ),
  email_sent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Credit memo email sent flag value.',
    }),
  ),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Credit memo ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataCreditmemoExtensionInterfaceSchema),
  global_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit memo global currency code.' }),
  ),
  grand_total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo grand total.' }),
  ),
  increment_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit memo increment ID.' }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Credit memo invoice ID.' }),
  ),
  items: Schema.Array(SalesDataCreditmemoItemInterfaceSchema).annotate({
    description: 'Array of credit memo items.',
  }),
  order_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit memo order currency code.' }),
  ),
  order_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Credit memo order ID.' }),
  shipping_address_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Credit memo shipping address ID.',
    }),
  ),
  shipping_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo shipping amount.' }),
  ),
  shipping_discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Credit memo shipping discount tax compensation amount.',
    }),
  ),
  shipping_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo shipping including tax.' }),
  ),
  shipping_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo shipping tax amount.' }),
  ),
  state: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Credit memo state.' }),
  ),
  store_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit memo store currency code.' }),
  ),
  store_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Credit memo store ID.' }),
  ),
  store_to_base_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo store-to-base rate.' }),
  ),
  store_to_order_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo store-to-order rate.' }),
  ),
  subtotal: Schema.optionalKey(Schema.Number.annotate({ description: 'Credit memo subtotal.' })),
  subtotal_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo subtotal including tax.' }),
  ),
  tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credit memo tax amount.' }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit memo transaction ID.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit memo updated-at timestamp.' }),
  ),
})
  .annotate({
    description:
      'Credit memo interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  })
  .annotate({ identifier: 'sales-data-creditmemo-interface' })

export type SalesDataCreditmemoInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoInterfaceSchema
>

export const SalesDataCreditmemoItemCreationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\CreditmemoItemCreationInterface',
  })
  .annotate({ identifier: 'sales-data-creditmemo-item-creation-extension-interface' })

export type SalesDataCreditmemoItemCreationExtensionInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoItemCreationExtensionInterfaceSchema
>

export const SalesDataCreditmemoItemCreationInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(SalesDataCreditmemoItemCreationExtensionInterfaceSchema),
  order_item_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order item ID.' }),
  qty: Schema.Number.annotate({ description: 'Quantity.' }),
})
  .annotate({ description: 'Interface CreditmemoItemCreationInterface' })
  .annotate({ identifier: 'sales-data-creditmemo-item-creation-interface' })

export type SalesDataCreditmemoItemCreationInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoItemCreationInterfaceSchema
>

export const SalesDataCreditmemoSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesDataCreditmemoInterfaceSchema).annotate({
    description: 'Array of collection items.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({
    description:
      'Credit memo search result interface. After a customer places and pays for an order and an invoice has been issued, the merchant can create a credit memo to refund all or part of the amount paid for any returned or undelivered items. The memo restores funds to the customer account so that the customer can make future purchases.',
  })
  .annotate({ identifier: 'sales-data-creditmemo-search-result-interface' })

export type SalesDataCreditmemoSearchResultInterface = Schema.Schema.Type<
  typeof SalesDataCreditmemoSearchResultInterfaceSchema
>

export const SalesDataInvoiceCommentCreationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentCreationInterface',
  })
  .annotate({ identifier: 'sales-data-invoice-comment-creation-extension-interface' })

export type SalesDataInvoiceCommentCreationExtensionInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceCommentCreationExtensionInterfaceSchema
>

export const SalesDataInvoiceCommentCreationInterfaceSchema = Schema.Struct({
  comment: Schema.String.annotate({ description: 'Comment.' }),
  extension_attributes: Schema.optionalKey(SalesDataInvoiceCommentCreationExtensionInterfaceSchema),
  is_visible_on_front: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-visible-on-storefront flag value.',
  }),
})
  .annotate({ description: 'Interface InvoiceCommentCreationInterface' })
  .annotate({ identifier: 'sales-data-invoice-comment-creation-interface' })

export type SalesDataInvoiceCommentCreationInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceCommentCreationInterfaceSchema
>

export const SalesDataInvoiceCommentExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCommentInterface',
  })
  .annotate({ identifier: 'sales-data-invoice-comment-extension-interface' })

export type SalesDataInvoiceCommentExtensionInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceCommentExtensionInterfaceSchema
>

export const SalesDataInvoiceCommentInterfaceSchema = Schema.Struct({
  comment: Schema.String.annotate({ description: 'Comment.' }),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created-at timestamp.' })),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Invoice ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataInvoiceCommentExtensionInterfaceSchema),
  is_customer_notified: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-customer-notified flag value.',
  }),
  is_visible_on_front: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-visible-on-storefront flag value.',
  }),
  parent_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent ID.' }),
})
  .annotate({
    description:
      'Invoice comment interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  })
  .annotate({ identifier: 'sales-data-invoice-comment-interface' })

export type SalesDataInvoiceCommentInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceCommentInterfaceSchema
>

export const SalesDataInvoiceCommentSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesDataInvoiceCommentInterfaceSchema).annotate({
    description: 'Array of collection items.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({
    description:
      'Invoice comment search result interface. An invoice is a record of the receipt of payment for an order. An invoice can include comments that detail the invoice history.',
  })
  .annotate({ identifier: 'sales-data-invoice-comment-search-result-interface' })

export type SalesDataInvoiceCommentSearchResultInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceCommentSearchResultInterfaceSchema
>

export const SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceCreationArgumentsInterface',
  })
  .annotate({ identifier: 'sales-data-invoice-creation-arguments-extension-interface' })

export type SalesDataInvoiceCreationArgumentsExtensionInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataInvoiceCreationArgumentsInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(
    SalesDataInvoiceCreationArgumentsExtensionInterfaceSchema,
  ),
})
  .annotate({ description: 'Interface for creation arguments for Invoice.' })
  .annotate({ identifier: 'sales-data-invoice-creation-arguments-interface' })

export type SalesDataInvoiceCreationArgumentsInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceCreationArgumentsInterfaceSchema
>

export const SalesDataOrderAddressExtensionInterfaceSchema = Schema.Struct({
  checkout_fields: Schema.optionalKey(Schema.Array(FrameworkAttributeInterfaceSchema)),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderAddressInterface',
  })
  .annotate({ identifier: 'sales-data-order-address-extension-interface' })

export type SalesDataOrderAddressExtensionInterface = Schema.Schema.Type<
  typeof SalesDataOrderAddressExtensionInterfaceSchema
>

export const SalesDataOrderAddressInterfaceSchema = Schema.Struct({
  address_type: Schema.String.annotate({ description: 'Address type.' }),
  city: Schema.String.annotate({ description: 'City.' }),
  company: Schema.optionalKey(Schema.String.annotate({ description: 'Company.' })),
  country_id: Schema.String.annotate({ description: 'Country ID.' }),
  customer_address_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Country address ID.' }),
  ),
  customer_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer ID.' }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address.' })),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Order address ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataOrderAddressExtensionInterfaceSchema),
  fax: Schema.optionalKey(Schema.String.annotate({ description: 'Fax number.' })),
  firstname: Schema.String.annotate({ description: 'First name.' }),
  lastname: Schema.String.annotate({ description: 'Last name.' }),
  middlename: Schema.optionalKey(Schema.String.annotate({ description: 'Middle name.' })),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent ID.' }),
  ),
  postcode: Schema.String.annotate({ description: 'Postal code.' }),
  prefix: Schema.optionalKey(Schema.String.annotate({ description: 'Prefix.' })),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'Region.' })),
  region_code: Schema.optionalKey(Schema.String.annotate({ description: 'Region code.' })),
  region_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Region ID.' }),
  ),
  street: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of any street values. Otherwise, null.',
    }),
  ),
  suffix: Schema.optionalKey(Schema.String.annotate({ description: 'Suffix.' })),
  telephone: Schema.String.annotate({ description: 'Telephone number.' }),
  vat_id: Schema.optionalKey(Schema.String.annotate({ description: 'VAT ID.' })),
  vat_is_valid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'VAT-is-valid flag value.' }),
  ),
  vat_request_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'VAT request date.' }),
  ),
  vat_request_id: Schema.optionalKey(Schema.String.annotate({ description: 'VAT request ID.' })),
  vat_request_success: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'VAT-request-success flag value.',
    }),
  ),
})
  .annotate({
    description:
      'Order address interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })
  .annotate({ identifier: 'sales-data-order-address-interface' })

export type SalesDataOrderAddressInterface = Schema.Schema.Type<
  typeof SalesDataOrderAddressInterfaceSchema
>

export const TaxDataAppliedTaxRateExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\AppliedTaxRateInterface',
  })
  .annotate({ identifier: 'tax-data-applied-tax-rate-extension-interface' })

export type TaxDataAppliedTaxRateExtensionInterface = Schema.Schema.Type<
  typeof TaxDataAppliedTaxRateExtensionInterfaceSchema
>

export const TaxDataAppliedTaxRateInterfaceSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ description: 'Code' })),
  extension_attributes: Schema.optionalKey(TaxDataAppliedTaxRateExtensionInterfaceSchema),
  percent: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax Percent' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
})
  .annotate({ description: 'Applied tax rate interface.' })
  .annotate({ identifier: 'tax-data-applied-tax-rate-interface' })

export type TaxDataAppliedTaxRateInterface = Schema.Schema.Type<
  typeof TaxDataAppliedTaxRateInterfaceSchema
>

export const TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema = Schema.Struct({
  rates: Schema.optionalKey(Schema.Array(TaxDataAppliedTaxRateInterfaceSchema)),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsAppliedTaxInterface',
  })
  .annotate({ identifier: 'tax-data-order-tax-details-applied-tax-extension-interface' })

export type TaxDataOrderTaxDetailsAppliedTaxExtensionInterface = Schema.Schema.Type<
  typeof TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema
>

export const TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'Tax amount' }),
  base_amount: Schema.Number.annotate({ description: 'Tax amount in base currency' }),
  code: Schema.optionalKey(Schema.String.annotate({ description: 'Code' })),
  extension_attributes: Schema.optionalKey(
    TaxDataOrderTaxDetailsAppliedTaxExtensionInterfaceSchema,
  ),
  percent: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax Percent' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
})
  .annotate({ description: 'Interface OrderTaxDetailsAppliedTaxInterface' })
  .annotate({ identifier: 'tax-data-order-tax-details-applied-tax-interface' })

export type TaxDataOrderTaxDetailsAppliedTaxInterface = Schema.Schema.Type<
  typeof TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema
>

export const TaxDataOrderTaxDetailsItemExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\OrderTaxDetailsItemInterface',
  })
  .annotate({ identifier: 'tax-data-order-tax-details-item-extension-interface' })

export type TaxDataOrderTaxDetailsItemExtensionInterface = Schema.Schema.Type<
  typeof TaxDataOrderTaxDetailsItemExtensionInterfaceSchema
>

export const TaxDataOrderTaxDetailsItemInterfaceSchema = Schema.Struct({
  applied_taxes: Schema.optionalKey(
    Schema.Array(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema).annotate({
      description: 'Applied taxes',
    }),
  ),
  associated_item_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Associated item id if this item is associated with another item, null otherwise',
    }),
  ),
  extension_attributes: Schema.optionalKey(TaxDataOrderTaxDetailsItemExtensionInterfaceSchema),
  item_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Item id if this item is a product',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type (shipping, product, weee, gift wrapping, etc)' }),
  ),
})
  .annotate({ description: 'Interface OrderTaxDetailsItemInterface' })
  .annotate({ identifier: 'tax-data-order-tax-details-item-interface' })

export type TaxDataOrderTaxDetailsItemInterface = Schema.Schema.Type<
  typeof TaxDataOrderTaxDetailsItemInterfaceSchema
>

export const SalesDataShippingAssignmentExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingAssignmentInterface',
  })
  .annotate({ identifier: 'sales-data-shipping-assignment-extension-interface' })

export type SalesDataShippingAssignmentExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShippingAssignmentExtensionInterfaceSchema
>

export const SalesDataOrderItemExtensionInterfaceSchema = Schema.Struct({
  gift_message: Schema.optionalKey(GiftMessageDataMessageInterfaceSchema),
  gw_base_price: Schema.optionalKey(Schema.String),
  gw_base_price_invoiced: Schema.optionalKey(Schema.String),
  gw_base_price_refunded: Schema.optionalKey(Schema.String),
  gw_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_base_tax_amount_invoiced: Schema.optionalKey(Schema.String),
  gw_base_tax_amount_refunded: Schema.optionalKey(Schema.String),
  gw_id: Schema.optionalKey(Schema.String),
  gw_price: Schema.optionalKey(Schema.String),
  gw_price_invoiced: Schema.optionalKey(Schema.String),
  gw_price_refunded: Schema.optionalKey(Schema.String),
  gw_tax_amount: Schema.optionalKey(Schema.String),
  gw_tax_amount_invoiced: Schema.optionalKey(Schema.String),
  gw_tax_amount_refunded: Schema.optionalKey(Schema.String),
  invoice_text_codes: Schema.optionalKey(Schema.Array(Schema.String)),
  tax_codes: Schema.optionalKey(Schema.Array(Schema.String)),
  vertex_tax_codes: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderItemInterface',
  })
  .annotate({ identifier: 'sales-data-order-item-extension-interface' })

export type SalesDataOrderItemExtensionInterface = Schema.Schema.Type<
  typeof SalesDataOrderItemExtensionInterfaceSchema
>

type SalesDataOrderItemInterfaceType = {
  additional_data?: string
  amount_refunded?: number
  applied_rule_ids?: string
  base_amount_refunded?: number
  base_cost?: number
  base_discount_amount?: number
  base_discount_invoiced?: number
  base_discount_refunded?: number
  base_discount_tax_compensation_amount?: number
  base_discount_tax_compensation_invoiced?: number
  base_discount_tax_compensation_refunded?: number
  base_original_price?: number
  base_price?: number
  base_price_incl_tax?: number
  base_row_invoiced?: number
  base_row_total?: number
  base_row_total_incl_tax?: number
  base_tax_amount?: number
  base_tax_before_discount?: number
  base_tax_invoiced?: number
  base_tax_refunded?: number
  base_weee_tax_applied_amount?: number
  base_weee_tax_applied_row_amnt?: number
  base_weee_tax_disposition?: number
  base_weee_tax_row_disposition?: number
  created_at?: string
  description?: string
  discount_amount?: number
  discount_invoiced?: number
  discount_percent?: number
  discount_refunded?: number
  discount_tax_compensation_amount?: number
  discount_tax_compensation_canceled?: number
  discount_tax_compensation_invoiced?: number
  discount_tax_compensation_refunded?: number
  event_id?: number
  ext_order_item_id?: string
  extension_attributes?: Schema.Schema.Type<typeof SalesDataOrderItemExtensionInterfaceSchema>
  free_shipping?: number
  gw_base_price?: number
  gw_base_price_invoiced?: number
  gw_base_price_refunded?: number
  gw_base_tax_amount?: number
  gw_base_tax_amount_invoiced?: number
  gw_base_tax_amount_refunded?: number
  gw_id?: number
  gw_price?: number
  gw_price_invoiced?: number
  gw_price_refunded?: number
  gw_tax_amount?: number
  gw_tax_amount_invoiced?: number
  gw_tax_amount_refunded?: number
  is_qty_decimal?: number
  is_virtual?: number
  item_id?: number
  locked_do_invoice?: number
  locked_do_ship?: number
  name?: string
  no_discount?: number
  order_id?: number
  original_price?: number
  parent_item?: SalesDataOrderItemInterfaceType
  parent_item_id?: number
  price?: number
  price_incl_tax?: number
  product_id?: number
  product_option?: Schema.Schema.Type<typeof CatalogDataProductOptionInterfaceSchema>
  product_type?: string
  qty_backordered?: number
  qty_canceled?: number
  qty_invoiced?: number
  qty_ordered?: number
  qty_refunded?: number
  qty_returned?: number
  qty_shipped?: number
  quote_item_id?: number
  row_invoiced?: number
  row_total?: number
  row_total_incl_tax?: number
  row_weight?: number
  sku: string
  store_id?: number
  tax_amount?: number
  tax_before_discount?: number
  tax_canceled?: number
  tax_invoiced?: number
  tax_percent?: number
  tax_refunded?: number
  updated_at?: string
  weee_tax_applied?: string
  weee_tax_applied_amount?: number
  weee_tax_applied_row_amount?: number
  weee_tax_disposition?: number
  weee_tax_row_disposition?: number
  weight?: number
}

export const SalesDataOrderItemInterfaceSchema: Schema.Codec<
  SalesDataOrderItemInterfaceType,
  unknown
> = Schema.Struct({
  additional_data: Schema.optionalKey(Schema.String.annotate({ description: 'Additional data.' })),
  amount_refunded: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount refunded.' })),
  applied_rule_ids: Schema.optionalKey(
    Schema.String.annotate({ description: 'Applied rule IDs.' }),
  ),
  base_amount_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base amount refunded.' }),
  ),
  base_cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Base cost.' })),
  base_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount amount.' }),
  ),
  base_discount_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount invoiced.' }),
  ),
  base_discount_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount refunded.' }),
  ),
  base_discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount tax compensation amount.' }),
  ),
  base_discount_tax_compensation_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount tax compensation invoiced.' }),
  ),
  base_discount_tax_compensation_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount tax compensation refunded.' }),
  ),
  base_original_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base original price.' }),
  ),
  base_price: Schema.optionalKey(Schema.Number.annotate({ description: 'Base price.' })),
  base_price_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base price including tax.' }),
  ),
  base_row_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base row invoiced.' }),
  ),
  base_row_total: Schema.optionalKey(Schema.Number.annotate({ description: 'Base row total.' })),
  base_row_total_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base row total including tax.' }),
  ),
  base_tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Base tax amount.' })),
  base_tax_before_discount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base tax before discount.' }),
  ),
  base_tax_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base tax invoiced.' }),
  ),
  base_tax_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base tax refunded.' }),
  ),
  base_weee_tax_applied_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base WEEE tax applied amount.' }),
  ),
  base_weee_tax_applied_row_amnt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base WEEE tax applied row amount.' }),
  ),
  base_weee_tax_disposition: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base WEEE tax disposition.' }),
  ),
  base_weee_tax_row_disposition: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base WEEE tax row disposition.' }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created-at timestamp.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Description.' })),
  discount_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Discount amount.' })),
  discount_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount invoiced.' }),
  ),
  discount_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount percent.' }),
  ),
  discount_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount refunded.' }),
  ),
  discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount tax compensation amount.' }),
  ),
  discount_tax_compensation_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount tax compensation canceled.' }),
  ),
  discount_tax_compensation_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount tax compensation invoiced.' }),
  ),
  discount_tax_compensation_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount tax compensation refunded.' }),
  ),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Event ID.' }),
  ),
  ext_order_item_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'External order item ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataOrderItemExtensionInterfaceSchema),
  free_shipping: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Free-shipping flag value.' }),
  ),
  gw_base_price: Schema.optionalKey(Schema.Number.annotate({ description: 'GW base price.' })),
  gw_base_price_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'GW base price invoiced.' }),
  ),
  gw_base_price_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'GW base price refunded.' }),
  ),
  gw_base_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'GW base tax amount.' }),
  ),
  gw_base_tax_amount_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'GW base tax amount invoiced.' }),
  ),
  gw_base_tax_amount_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'GW base tax amount refunded.' }),
  ),
  gw_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'GW ID.' }),
  ),
  gw_price: Schema.optionalKey(Schema.Number.annotate({ description: 'GW price.' })),
  gw_price_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'GW price invoiced.' }),
  ),
  gw_price_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'GW price refunded.' }),
  ),
  gw_tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'GW tax amount.' })),
  gw_tax_amount_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'GW tax amount invoiced.' }),
  ),
  gw_tax_amount_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'GW tax amount refunded.' }),
  ),
  is_qty_decimal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Is-quantity-decimal flag value.',
    }),
  ),
  is_virtual: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Is-virtual flag value.' }),
  ),
  item_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Item ID.' }),
  ),
  locked_do_invoice: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Locked DO invoice flag value.' }),
  ),
  locked_do_ship: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Locked DO ship flag value.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
  no_discount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'No-discount flag value.' }),
  ),
  order_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
  ),
  original_price: Schema.optionalKey(Schema.Number.annotate({ description: 'Original price.' })),
  parent_item: Schema.optionalKey(Schema.suspend(() => SalesDataOrderItemInterfaceSchema)),
  parent_item_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent item ID.' }),
  ),
  price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price.' })),
  price_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Price including tax.' }),
  ),
  product_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Product ID.' }),
  ),
  product_option: Schema.optionalKey(CatalogDataProductOptionInterfaceSchema),
  product_type: Schema.optionalKey(Schema.String.annotate({ description: 'Product type.' })),
  qty_backordered: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quantity backordered.' }),
  ),
  qty_canceled: Schema.optionalKey(Schema.Number.annotate({ description: 'Quantity canceled.' })),
  qty_invoiced: Schema.optionalKey(Schema.Number.annotate({ description: 'Quantity invoiced.' })),
  qty_ordered: Schema.optionalKey(Schema.Number.annotate({ description: 'Quantity ordered.' })),
  qty_refunded: Schema.optionalKey(Schema.Number.annotate({ description: 'Quantity refunded.' })),
  qty_returned: Schema.optionalKey(Schema.Number.annotate({ description: 'Quantity returned.' })),
  qty_shipped: Schema.optionalKey(Schema.Number.annotate({ description: 'Quantity shipped.' })),
  quote_item_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Quote item ID.' }),
  ),
  row_invoiced: Schema.optionalKey(Schema.Number.annotate({ description: 'Row invoiced.' })),
  row_total: Schema.optionalKey(Schema.Number.annotate({ description: 'Row total.' })),
  row_total_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Row total including tax.' }),
  ),
  row_weight: Schema.optionalKey(Schema.Number.annotate({ description: 'Row weight.' })),
  sku: Schema.String.annotate({ description: 'SKU.' }),
  store_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Store ID.' }),
  ),
  tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount.' })),
  tax_before_discount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Tax before discount.' }),
  ),
  tax_canceled: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax canceled.' })),
  tax_invoiced: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax invoiced.' })),
  tax_percent: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax percent.' })),
  tax_refunded: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax refunded.' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: 'Updated-at timestamp.' })),
  weee_tax_applied: Schema.optionalKey(
    Schema.String.annotate({ description: 'WEEE tax applied.' }),
  ),
  weee_tax_applied_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WEEE tax applied amount.' }),
  ),
  weee_tax_applied_row_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WEEE tax applied row amount.' }),
  ),
  weee_tax_disposition: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WEEE tax disposition.' }),
  ),
  weee_tax_row_disposition: Schema.optionalKey(
    Schema.Number.annotate({ description: 'WEEE tax row disposition.' }),
  ),
  weight: Schema.optionalKey(Schema.Number.annotate({ description: 'Weight.' })),
})
  .annotate({
    description:
      'Order item interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })
  .annotate({ identifier: 'sales-data-order-item-interface' })

export type SalesDataOrderItemInterface = Schema.Schema.Type<
  typeof SalesDataOrderItemInterfaceSchema
>

export const TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema = Schema.Struct({
  city: Schema.String,
  collection_point_id: Schema.String,
  country: Schema.String,
  name: Schema.String,
  postcode: Schema.String,
  recipient_address_id: Schema.Number.check(Schema.isInt()),
  region: Schema.String,
  street: Schema.Array(Schema.String),
})
  .annotate({ description: 'Temando Order Collection Point Interface – Order Details/Fulfillment' })
  .annotate({
    identifier: 'temando-shipping-data-collection-point-order-collection-point-interface',
  })

export type TemandoShippingDataCollectionPointOrderCollectionPointInterface = Schema.Schema.Type<
  typeof TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema
>

export const TemandoShippingDataOrderShippingExperienceInterfaceSchema = Schema.Struct({
  code: Schema.String,
  cost: Schema.Number,
  label: Schema.String,
})
  .annotate({
    description:
      'Temando Shipping Experience Interface Local representation of a shipping rate in checkout. A set of shipping experiences is the result of creating an order at the Temando platform. (!) Needs to reside in Api namespace because selected shipping experience is exposed to public as a ShippingInterface extension attribute.',
  })
  .annotate({ identifier: 'temando-shipping-data-order-shipping-experience-interface' })

export type TemandoShippingDataOrderShippingExperienceInterface = Schema.Schema.Type<
  typeof TemandoShippingDataOrderShippingExperienceInterfaceSchema
>

export const SalesDataShippingExtensionInterfaceSchema = Schema.Struct({
  collection_point: Schema.optionalKey(
    TemandoShippingDataCollectionPointOrderCollectionPointInterfaceSchema,
  ),
  ext_order_id: Schema.optionalKey(Schema.String),
  shipping_experience: Schema.optionalKey(
    TemandoShippingDataOrderShippingExperienceInterfaceSchema,
  ),
})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShippingInterface',
  })
  .annotate({ identifier: 'sales-data-shipping-extension-interface' })

export type SalesDataShippingExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShippingExtensionInterfaceSchema
>

export const SalesDataTotalExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TotalInterface',
  })
  .annotate({ identifier: 'sales-data-total-extension-interface' })

export type SalesDataTotalExtensionInterface = Schema.Schema.Type<
  typeof SalesDataTotalExtensionInterfaceSchema
>

export const SalesDataTotalInterfaceSchema = Schema.Struct({
  base_shipping_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping amount.' }),
  ),
  base_shipping_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping canceled.' }),
  ),
  base_shipping_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping discount amount.' }),
  ),
  base_shipping_discount_tax_compensation_amnt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping discount tax compensation amount.' }),
  ),
  base_shipping_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping including tax.' }),
  ),
  base_shipping_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping invoiced.' }),
  ),
  base_shipping_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping refunded.' }),
  ),
  base_shipping_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping tax amount.' }),
  ),
  base_shipping_tax_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping tax refunded.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataTotalExtensionInterfaceSchema),
  shipping_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Shipping amount.' })),
  shipping_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping canceled amount.' }),
  ),
  shipping_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping discount amount.' }),
  ),
  shipping_discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping discount tax compensation amount.' }),
  ),
  shipping_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping including tax amount.' }),
  ),
  shipping_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping invoiced amount.' }),
  ),
  shipping_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping refunded amount.' }),
  ),
  shipping_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping tax amount.' }),
  ),
  shipping_tax_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping tax refunded amount.' }),
  ),
})
  .annotate({ description: 'Interface TotalInterface' })
  .annotate({ identifier: 'sales-data-total-interface' })

export type SalesDataTotalInterface = Schema.Schema.Type<typeof SalesDataTotalInterfaceSchema>

export const SalesDataShippingInterfaceSchema = Schema.Struct({
  address: Schema.optionalKey(SalesDataOrderAddressInterfaceSchema),
  extension_attributes: Schema.optionalKey(SalesDataShippingExtensionInterfaceSchema),
  method: Schema.optionalKey(Schema.String.annotate({ description: 'Shipping method' })),
  total: Schema.optionalKey(SalesDataTotalInterfaceSchema),
})
  .annotate({ description: 'Interface ShippingInterface' })
  .annotate({ identifier: 'sales-data-shipping-interface' })

export type SalesDataShippingInterface = Schema.Schema.Type<typeof SalesDataShippingInterfaceSchema>

export const SalesDataShippingAssignmentInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(SalesDataShippingAssignmentExtensionInterfaceSchema),
  items: Schema.Array(SalesDataOrderItemInterfaceSchema).annotate({
    description: 'Order items of shipping assignment',
  }),
  shipping: SalesDataShippingInterfaceSchema,
  stock_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Stock id' }),
  ),
})
  .annotate({ description: 'Interface ShippingAssignmentInterface' })
  .annotate({ identifier: 'sales-data-shipping-assignment-interface' })

export type SalesDataShippingAssignmentInterface = Schema.Schema.Type<
  typeof SalesDataShippingAssignmentInterfaceSchema
>

export const SalesDataOrderExtensionInterfaceSchema = Schema.Struct({
  amazon_order_reference_id: Schema.optionalKey(Schema.String),
  applied_taxes: Schema.optionalKey(Schema.Array(TaxDataOrderTaxDetailsAppliedTaxInterfaceSchema)),
  base_customer_balance_amount: Schema.optionalKey(Schema.Number),
  base_customer_balance_invoiced: Schema.optionalKey(Schema.Number),
  base_customer_balance_refunded: Schema.optionalKey(Schema.Number),
  base_customer_balance_total_refunded: Schema.optionalKey(Schema.Number),
  base_gift_cards_amount: Schema.optionalKey(Schema.Number),
  base_gift_cards_invoiced: Schema.optionalKey(Schema.Number),
  base_gift_cards_refunded: Schema.optionalKey(Schema.Number),
  base_reward_currency_amount: Schema.optionalKey(Schema.Number),
  company_order_attributes: Schema.optionalKey(CompanyDataCompanyOrderInterfaceSchema),
  converting_from_quote: Schema.optionalKey(Schema.Boolean),
  customer_balance_amount: Schema.optionalKey(Schema.Number),
  customer_balance_invoiced: Schema.optionalKey(Schema.Number),
  customer_balance_refunded: Schema.optionalKey(Schema.Number),
  customer_balance_total_refunded: Schema.optionalKey(Schema.Number),
  gift_cards: Schema.optionalKey(Schema.Array(GiftCardAccountDataGiftCardInterfaceSchema)),
  gift_cards_amount: Schema.optionalKey(Schema.Number),
  gift_cards_invoiced: Schema.optionalKey(Schema.Number),
  gift_cards_refunded: Schema.optionalKey(Schema.Number),
  gift_message: Schema.optionalKey(GiftMessageDataMessageInterfaceSchema),
  gw_add_card: Schema.optionalKey(Schema.String),
  gw_allow_gift_receipt: Schema.optionalKey(Schema.String),
  gw_base_price: Schema.optionalKey(Schema.String),
  gw_base_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_base_price_invoiced: Schema.optionalKey(Schema.String),
  gw_base_price_refunded: Schema.optionalKey(Schema.String),
  gw_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_base_tax_amount_invoiced: Schema.optionalKey(Schema.String),
  gw_base_tax_amount_refunded: Schema.optionalKey(Schema.String),
  gw_card_base_price: Schema.optionalKey(Schema.String),
  gw_card_base_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_card_base_price_invoiced: Schema.optionalKey(Schema.String),
  gw_card_base_price_refunded: Schema.optionalKey(Schema.String),
  gw_card_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_card_base_tax_invoiced: Schema.optionalKey(Schema.String),
  gw_card_base_tax_refunded: Schema.optionalKey(Schema.String),
  gw_card_price: Schema.optionalKey(Schema.String),
  gw_card_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_card_price_invoiced: Schema.optionalKey(Schema.String),
  gw_card_price_refunded: Schema.optionalKey(Schema.String),
  gw_card_tax_amount: Schema.optionalKey(Schema.String),
  gw_card_tax_invoiced: Schema.optionalKey(Schema.String),
  gw_card_tax_refunded: Schema.optionalKey(Schema.String),
  gw_id: Schema.optionalKey(Schema.String),
  gw_items_base_price: Schema.optionalKey(Schema.String),
  gw_items_base_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_items_base_price_invoiced: Schema.optionalKey(Schema.String),
  gw_items_base_price_refunded: Schema.optionalKey(Schema.String),
  gw_items_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_items_base_tax_invoiced: Schema.optionalKey(Schema.String),
  gw_items_base_tax_refunded: Schema.optionalKey(Schema.String),
  gw_items_price: Schema.optionalKey(Schema.String),
  gw_items_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_items_price_invoiced: Schema.optionalKey(Schema.String),
  gw_items_price_refunded: Schema.optionalKey(Schema.String),
  gw_items_tax_amount: Schema.optionalKey(Schema.String),
  gw_items_tax_invoiced: Schema.optionalKey(Schema.String),
  gw_items_tax_refunded: Schema.optionalKey(Schema.String),
  gw_price: Schema.optionalKey(Schema.String),
  gw_price_incl_tax: Schema.optionalKey(Schema.String),
  gw_price_invoiced: Schema.optionalKey(Schema.String),
  gw_price_refunded: Schema.optionalKey(Schema.String),
  gw_tax_amount: Schema.optionalKey(Schema.String),
  gw_tax_amount_invoiced: Schema.optionalKey(Schema.String),
  gw_tax_amount_refunded: Schema.optionalKey(Schema.String),
  item_applied_taxes: Schema.optionalKey(Schema.Array(TaxDataOrderTaxDetailsItemInterfaceSchema)),
  payment_additional_info: Schema.optionalKey(
    Schema.Array(PaymentDataPaymentAdditionalInfoInterfaceSchema),
  ),
  reward_currency_amount: Schema.optionalKey(Schema.Number),
  reward_points_balance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  shipping_assignments: Schema.optionalKey(
    Schema.Array(SalesDataShippingAssignmentInterfaceSchema),
  ),
})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderInterface',
  })
  .annotate({ identifier: 'sales-data-order-extension-interface' })

export type SalesDataOrderExtensionInterface = Schema.Schema.Type<
  typeof SalesDataOrderExtensionInterfaceSchema
>

export const VaultDataPaymentTokenInterfaceSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token creation timestamp' }),
  ),
  customer_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer ID.' }),
  ),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Entity ID.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token expiration timestamp' }),
  ),
  gateway_token: Schema.String.annotate({ description: 'Gateway token ID' }),
  is_active: Schema.Boolean.annotate({ description: 'Is active.' }),
  is_visible: Schema.Boolean.annotate({ description: 'Is visible.' }),
  payment_method_code: Schema.String.annotate({ description: 'Payment method code' }),
  public_hash: Schema.String.annotate({ description: 'Public hash' }),
  token_details: Schema.String.annotate({ description: 'Token details' }),
  type: Schema.String.annotate({ description: 'Type' }),
})
  .annotate({ description: 'Gateway vault payment token interface.' })
  .annotate({ identifier: 'vault-data-payment-token-interface' })

export type VaultDataPaymentTokenInterface = Schema.Schema.Type<
  typeof VaultDataPaymentTokenInterfaceSchema
>

export const SalesDataOrderPaymentExtensionInterfaceSchema = Schema.Struct({
  vault_payment_token: Schema.optionalKey(VaultDataPaymentTokenInterfaceSchema),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderPaymentInterface',
  })
  .annotate({ identifier: 'sales-data-order-payment-extension-interface' })

export type SalesDataOrderPaymentExtensionInterface = Schema.Schema.Type<
  typeof SalesDataOrderPaymentExtensionInterfaceSchema
>

export const SalesDataOrderPaymentInterfaceSchema = Schema.Struct({
  account_status: Schema.String.annotate({ description: 'Account status.' }),
  additional_data: Schema.optionalKey(Schema.String.annotate({ description: 'Additional data.' })),
  additional_information: Schema.Array(Schema.String).annotate({
    description: 'Array of additional information.',
  }),
  address_status: Schema.optionalKey(Schema.String.annotate({ description: 'Address status.' })),
  amount_authorized: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount authorized.' }),
  ),
  amount_canceled: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount canceled.' })),
  amount_ordered: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount ordered.' })),
  amount_paid: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount paid.' })),
  amount_refunded: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount refunded.' })),
  anet_trans_method: Schema.optionalKey(
    Schema.String.annotate({ description: 'Anet transaction method.' }),
  ),
  base_amount_authorized: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base amount authorized.' }),
  ),
  base_amount_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base amount canceled.' }),
  ),
  base_amount_ordered: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base amount ordered.' }),
  ),
  base_amount_paid: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base amount paid.' }),
  ),
  base_amount_paid_online: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base amount paid online.' }),
  ),
  base_amount_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base amount refunded.' }),
  ),
  base_amount_refunded_online: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base amount refunded online.' }),
  ),
  base_shipping_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping amount.' }),
  ),
  base_shipping_captured: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping captured amount.' }),
  ),
  base_shipping_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping refunded amount.' }),
  ),
  cc_approval: Schema.optionalKey(Schema.String.annotate({ description: 'Credit card approval.' })),
  cc_avs_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card avs status.' }),
  ),
  cc_cid_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card CID status.' }),
  ),
  cc_debug_request_body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card debug request body.' }),
  ),
  cc_debug_response_body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card debug response body.' }),
  ),
  cc_debug_response_serialized: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card debug response serialized.' }),
  ),
  cc_exp_month: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card expiration month.' }),
  ),
  cc_exp_year: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card expiration year.' }),
  ),
  cc_last4: Schema.String.annotate({ description: 'Last four digits of the credit card.' }),
  cc_number_enc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Encrypted credit card number.' }),
  ),
  cc_owner: Schema.optionalKey(Schema.String.annotate({ description: 'Credit card number.' })),
  cc_secure_verify: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card secure verify.' }),
  ),
  cc_ss_issue: Schema.optionalKey(Schema.String.annotate({ description: 'Credit card SS issue.' })),
  cc_ss_start_month: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card SS start month.' }),
  ),
  cc_ss_start_year: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card SS start year.' }),
  ),
  cc_status: Schema.optionalKey(Schema.String.annotate({ description: 'Credit card status.' })),
  cc_status_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card status description.' }),
  ),
  cc_trans_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Credit card transaction ID.' }),
  ),
  cc_type: Schema.optionalKey(Schema.String.annotate({ description: 'Credit card type.' })),
  echeck_account_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'eCheck account name.' }),
  ),
  echeck_account_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'eCheck account type.' }),
  ),
  echeck_bank_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'eCheck bank name.' }),
  ),
  echeck_routing_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'eCheck routing number.' }),
  ),
  echeck_type: Schema.optionalKey(Schema.String.annotate({ description: 'eCheck type.' })),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Entity ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataOrderPaymentExtensionInterfaceSchema),
  last_trans_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last transaction ID.' }),
  ),
  method: Schema.String.annotate({ description: 'Method.' }),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent ID.' }),
  ),
  po_number: Schema.optionalKey(Schema.String.annotate({ description: 'PO number.' })),
  protection_eligibility: Schema.optionalKey(
    Schema.String.annotate({ description: 'Protection eligibility.' }),
  ),
  quote_payment_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Quote payment ID.' }),
  ),
  shipping_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Shipping amount.' })),
  shipping_captured: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping captured.' }),
  ),
  shipping_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping refunded.' }),
  ),
})
  .annotate({
    description:
      'Order payment interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })
  .annotate({ identifier: 'sales-data-order-payment-interface' })

export type SalesDataOrderPaymentInterface = Schema.Schema.Type<
  typeof SalesDataOrderPaymentInterfaceSchema
>

export const SalesDataOrderStatusHistoryExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\OrderStatusHistoryInterface',
  })
  .annotate({ identifier: 'sales-data-order-status-history-extension-interface' })

export type SalesDataOrderStatusHistoryExtensionInterface = Schema.Schema.Type<
  typeof SalesDataOrderStatusHistoryExtensionInterfaceSchema
>

export const SalesDataOrderStatusHistoryInterfaceSchema = Schema.Struct({
  comment: Schema.String.annotate({ description: 'Comment.' }),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created-at timestamp.' })),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Order status history ID.' }),
  ),
  entity_name: Schema.optionalKey(Schema.String.annotate({ description: 'Entity name.' })),
  extension_attributes: Schema.optionalKey(SalesDataOrderStatusHistoryExtensionInterfaceSchema),
  is_customer_notified: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-customer-notified flag value.',
  }),
  is_visible_on_front: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-visible-on-storefront flag value.',
  }),
  parent_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent ID.' }),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status.' })),
})
  .annotate({
    description:
      'Order status history interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })
  .annotate({ identifier: 'sales-data-order-status-history-interface' })

export type SalesDataOrderStatusHistoryInterface = Schema.Schema.Type<
  typeof SalesDataOrderStatusHistoryInterfaceSchema
>

export const SalesDataOrderInterfaceSchema = Schema.Struct({
  adjustment_negative: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Negative adjustment value.' }),
  ),
  adjustment_positive: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Positive adjustment value.' }),
  ),
  applied_rule_ids: Schema.optionalKey(
    Schema.String.annotate({ description: 'Applied rule IDs.' }),
  ),
  base_adjustment_negative: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base negative adjustment value.' }),
  ),
  base_adjustment_positive: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base positive adjustment value.' }),
  ),
  base_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base currency code.' }),
  ),
  base_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount amount.' }),
  ),
  base_discount_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount canceled.' }),
  ),
  base_discount_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount invoiced.' }),
  ),
  base_discount_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount refunded.' }),
  ),
  base_discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount tax compensation amount.' }),
  ),
  base_discount_tax_compensation_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount tax compensation invoiced.' }),
  ),
  base_discount_tax_compensation_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount tax compensation refunded.' }),
  ),
  base_grand_total: Schema.Number.annotate({ description: 'Base grand total.' }),
  base_shipping_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping amount.' }),
  ),
  base_shipping_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping canceled.' }),
  ),
  base_shipping_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping discount amount.' }),
  ),
  base_shipping_discount_tax_compensation_amnt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping discount tax compensation amount.' }),
  ),
  base_shipping_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping including tax.' }),
  ),
  base_shipping_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping invoiced.' }),
  ),
  base_shipping_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping refunded.' }),
  ),
  base_shipping_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping tax amount.' }),
  ),
  base_shipping_tax_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping tax refunded.' }),
  ),
  base_subtotal: Schema.optionalKey(Schema.Number.annotate({ description: 'Base subtotal.' })),
  base_subtotal_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base subtotal canceled.' }),
  ),
  base_subtotal_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base subtotal including tax.' }),
  ),
  base_subtotal_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base subtotal invoiced.' }),
  ),
  base_subtotal_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base subtotal refunded.' }),
  ),
  base_tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Base tax amount.' })),
  base_tax_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base tax canceled.' }),
  ),
  base_tax_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base tax invoiced.' }),
  ),
  base_tax_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base tax refunded.' }),
  ),
  base_to_global_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base-to-global rate.' }),
  ),
  base_to_order_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base-to-order rate.' }),
  ),
  base_total_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base total canceled.' }),
  ),
  base_total_due: Schema.optionalKey(Schema.Number.annotate({ description: 'Base total due.' })),
  base_total_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base total invoiced.' }),
  ),
  base_total_invoiced_cost: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base total invoiced cost.' }),
  ),
  base_total_offline_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base total offline refunded.' }),
  ),
  base_total_online_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base total online refunded.' }),
  ),
  base_total_paid: Schema.optionalKey(Schema.Number.annotate({ description: 'Base total paid.' })),
  base_total_qty_ordered: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base total quantity ordered.' }),
  ),
  base_total_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base total refunded.' }),
  ),
  billing_address: Schema.optionalKey(SalesDataOrderAddressInterfaceSchema),
  billing_address_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Billing address ID.' }),
  ),
  can_ship_partially: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Can-ship-partially flag value.' }),
  ),
  can_ship_partially_item: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Can-ship-partially-item flag value.',
    }),
  ),
  coupon_code: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon code.' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created-at timestamp.' })),
  customer_dob: Schema.optionalKey(
    Schema.String.annotate({ description: 'Customer date-of-birth (DOB).' }),
  ),
  customer_email: Schema.String.annotate({ description: 'Customer email address.' }),
  customer_firstname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Customer first name.' }),
  ),
  customer_gender: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer gender.' }),
  ),
  customer_group_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer group ID.' }),
  ),
  customer_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer ID.' }),
  ),
  customer_is_guest: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer-is-guest flag value.' }),
  ),
  customer_lastname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Customer last name.' }),
  ),
  customer_middlename: Schema.optionalKey(
    Schema.String.annotate({ description: 'Customer middle name.' }),
  ),
  customer_note: Schema.optionalKey(Schema.String.annotate({ description: 'Customer note.' })),
  customer_note_notify: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Customer-note-notify flag value.',
    }),
  ),
  customer_prefix: Schema.optionalKey(Schema.String.annotate({ description: 'Customer prefix.' })),
  customer_suffix: Schema.optionalKey(Schema.String.annotate({ description: 'Customer suffix.' })),
  customer_taxvat: Schema.optionalKey(
    Schema.String.annotate({ description: 'Customer value-added tax (VAT).' }),
  ),
  discount_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Discount amount.' })),
  discount_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount canceled.' }),
  ),
  discount_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Discount description.' }),
  ),
  discount_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount invoiced.' }),
  ),
  discount_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount refunded amount.' }),
  ),
  discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount tax compensation amount.' }),
  ),
  discount_tax_compensation_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount tax compensation invoiced amount.' }),
  ),
  discount_tax_compensation_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount tax compensation refunded amount.' }),
  ),
  edit_increment: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Edit increment value.' }),
  ),
  email_sent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Email-sent flag value.' }),
  ),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
  ),
  ext_customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'External customer ID.' }),
  ),
  ext_order_id: Schema.optionalKey(Schema.String.annotate({ description: 'External order ID.' })),
  extension_attributes: Schema.optionalKey(SalesDataOrderExtensionInterfaceSchema),
  forced_shipment_with_invoice: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Forced-shipment-with-invoice flag value.',
    }),
  ),
  global_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Global currency code.' }),
  ),
  grand_total: Schema.Number.annotate({ description: 'Grand total.' }),
  hold_before_state: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hold before state.' }),
  ),
  hold_before_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hold before status.' }),
  ),
  increment_id: Schema.optionalKey(Schema.String.annotate({ description: 'Increment ID.' })),
  is_virtual: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Is-virtual flag value.' }),
  ),
  items: Schema.Array(SalesDataOrderItemInterfaceSchema).annotate({
    description: 'Array of items.',
  }),
  order_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Order currency code.' }),
  ),
  original_increment_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Original increment ID.' }),
  ),
  payment: Schema.optionalKey(SalesDataOrderPaymentInterfaceSchema),
  payment_auth_expiration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Payment authorization expiration date.',
    }),
  ),
  payment_authorization_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Payment authorization amount.' }),
  ),
  protect_code: Schema.optionalKey(Schema.String.annotate({ description: 'Protect code.' })),
  quote_address_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Quote address ID.' }),
  ),
  quote_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Quote ID.' }),
  ),
  relation_child_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relation child ID.' }),
  ),
  relation_child_real_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relation child real ID.' }),
  ),
  relation_parent_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relation parent ID.' }),
  ),
  relation_parent_real_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relation parent real ID.' }),
  ),
  remote_ip: Schema.optionalKey(Schema.String.annotate({ description: 'Remote IP address.' })),
  shipping_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Shipping amount.' })),
  shipping_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping canceled amount.' }),
  ),
  shipping_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shipping description.' }),
  ),
  shipping_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping discount amount.' }),
  ),
  shipping_discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping discount tax compensation amount.' }),
  ),
  shipping_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping including tax amount.' }),
  ),
  shipping_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping invoiced amount.' }),
  ),
  shipping_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping refunded amount.' }),
  ),
  shipping_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping tax amount.' }),
  ),
  shipping_tax_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping tax refunded amount.' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State.' })),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status.' })),
  status_histories: Schema.optionalKey(
    Schema.Array(SalesDataOrderStatusHistoryInterfaceSchema).annotate({
      description: 'Array of status histories.',
    }),
  ),
  store_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Store currency code.' }),
  ),
  store_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Store ID.' }),
  ),
  store_name: Schema.optionalKey(Schema.String.annotate({ description: 'Store name.' })),
  store_to_base_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Store-to-base rate.' }),
  ),
  store_to_order_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Store-to-order rate.' }),
  ),
  subtotal: Schema.optionalKey(Schema.Number.annotate({ description: 'Subtotal.' })),
  subtotal_canceled: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal canceled amount.' }),
  ),
  subtotal_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal including tax amount.' }),
  ),
  subtotal_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal invoiced amount.' }),
  ),
  subtotal_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal refunded amount.' }),
  ),
  tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount.' })),
  tax_canceled: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax canceled amount.' })),
  tax_invoiced: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax invoiced amount.' })),
  tax_refunded: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax refunded amount.' })),
  total_canceled: Schema.optionalKey(Schema.Number.annotate({ description: 'Total canceled.' })),
  total_due: Schema.optionalKey(Schema.Number.annotate({ description: 'Total due.' })),
  total_invoiced: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total invoiced amount.' }),
  ),
  total_item_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total item count.' }),
  ),
  total_offline_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total offline refunded amount.' }),
  ),
  total_online_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total online refunded amount.' }),
  ),
  total_paid: Schema.optionalKey(Schema.Number.annotate({ description: 'Total paid.' })),
  total_qty_ordered: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total quantity ordered.' }),
  ),
  total_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount refunded.' }),
  ),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: 'Updated-at timestamp.' })),
  weight: Schema.optionalKey(Schema.Number.annotate({ description: 'Weight.' })),
  x_forwarded_for: Schema.optionalKey(
    Schema.String.annotate({ description: 'X-Forwarded-For field value.' }),
  ),
})
  .annotate({
    description:
      'Order interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })
  .annotate({ identifier: 'sales-data-order-interface' })

export type SalesDataOrderInterface = Schema.Schema.Type<typeof SalesDataOrderInterfaceSchema>

export const SalesDataInvoiceExtensionInterfaceSchema = Schema.Struct({
  base_customer_balance_amount: Schema.optionalKey(Schema.Number),
  base_gift_cards_amount: Schema.optionalKey(Schema.Number),
  customer_balance_amount: Schema.optionalKey(Schema.Number),
  gift_cards_amount: Schema.optionalKey(Schema.Number),
  gw_base_price: Schema.optionalKey(Schema.String),
  gw_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_card_base_price: Schema.optionalKey(Schema.String),
  gw_card_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_card_price: Schema.optionalKey(Schema.String),
  gw_card_tax_amount: Schema.optionalKey(Schema.String),
  gw_items_base_price: Schema.optionalKey(Schema.String),
  gw_items_base_tax_amount: Schema.optionalKey(Schema.String),
  gw_items_price: Schema.optionalKey(Schema.String),
  gw_items_tax_amount: Schema.optionalKey(Schema.String),
  gw_price: Schema.optionalKey(Schema.String),
  gw_tax_amount: Schema.optionalKey(Schema.String),
  vertex_tax_calculation_billing_address: Schema.optionalKey(SalesDataOrderAddressInterfaceSchema),
  vertex_tax_calculation_order: Schema.optionalKey(SalesDataOrderInterfaceSchema),
  vertex_tax_calculation_shipping_address: Schema.optionalKey(SalesDataOrderAddressInterfaceSchema),
})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceInterface',
  })
  .annotate({ identifier: 'sales-data-invoice-extension-interface' })

export type SalesDataInvoiceExtensionInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceExtensionInterfaceSchema
>

export const SalesDataInvoiceItemExtensionInterfaceSchema = Schema.Struct({
  invoice_text_codes: Schema.optionalKey(Schema.Array(Schema.String)),
  tax_codes: Schema.optionalKey(Schema.Array(Schema.String)),
  vertex_tax_codes: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemInterface',
  })
  .annotate({ identifier: 'sales-data-invoice-item-extension-interface' })

export type SalesDataInvoiceItemExtensionInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceItemExtensionInterfaceSchema
>

export const SalesDataInvoiceItemInterfaceSchema = Schema.Struct({
  additional_data: Schema.optionalKey(Schema.String.annotate({ description: 'Additional data.' })),
  base_cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Base cost.' })),
  base_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount amount.' }),
  ),
  base_discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount tax compensation amount.' }),
  ),
  base_price: Schema.optionalKey(Schema.Number.annotate({ description: 'Base price.' })),
  base_price_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base price including tax.' }),
  ),
  base_row_total: Schema.optionalKey(Schema.Number.annotate({ description: 'Base row total.' })),
  base_row_total_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base row total including tax.' }),
  ),
  base_tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Base tax amount.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Description.' })),
  discount_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Discount amount.' })),
  discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount tax compensation amount.' }),
  ),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Invoice item ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataInvoiceItemExtensionInterfaceSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
  order_item_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order item ID.' }),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent ID.' }),
  ),
  price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price.' })),
  price_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Price including tax.' }),
  ),
  product_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Product ID.' }),
  ),
  qty: Schema.Number.annotate({ description: 'Quantity.' }),
  row_total: Schema.optionalKey(Schema.Number.annotate({ description: 'Row total.' })),
  row_total_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Row total including tax.' }),
  ),
  sku: Schema.String.annotate({ description: 'SKU.' }),
  tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount.' })),
})
  .annotate({
    description:
      'Invoice item interface. An invoice is a record of the receipt of payment for an order. An invoice item is a purchased item in an invoice.',
  })
  .annotate({ identifier: 'sales-data-invoice-item-interface' })

export type SalesDataInvoiceItemInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceItemInterfaceSchema
>

export const SalesDataInvoiceInterfaceSchema = Schema.Struct({
  base_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base currency code.' }),
  ),
  base_discount_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount amount.' }),
  ),
  base_discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base discount tax compensation amount.' }),
  ),
  base_grand_total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base grand total.' }),
  ),
  base_shipping_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping amount.' }),
  ),
  base_shipping_discount_tax_compensation_amnt: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping discount tax compensation amount.' }),
  ),
  base_shipping_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping including tax.' }),
  ),
  base_shipping_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base shipping tax amount.' }),
  ),
  base_subtotal: Schema.optionalKey(Schema.Number.annotate({ description: 'Base subtotal.' })),
  base_subtotal_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base subtotal including tax.' }),
  ),
  base_tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Base tax amount.' })),
  base_to_global_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base-to-global rate.' }),
  ),
  base_to_order_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base-to-order rate.' }),
  ),
  base_total_refunded: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Base total refunded.' }),
  ),
  billing_address_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Billing address ID.' }),
  ),
  can_void_flag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Can void flag value.' }),
  ),
  comments: Schema.optionalKey(
    Schema.Array(SalesDataInvoiceCommentInterfaceSchema).annotate({
      description: 'Array of any invoice comments. Otherwise, null.',
    }),
  ),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created-at timestamp.' })),
  discount_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Discount amount.' })),
  discount_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Discount description.' }),
  ),
  discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount tax compensation amount.' }),
  ),
  email_sent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Email-sent flag value.' }),
  ),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Invoice ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataInvoiceExtensionInterfaceSchema),
  global_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Global currency code.' }),
  ),
  grand_total: Schema.optionalKey(Schema.Number.annotate({ description: 'Grand total.' })),
  increment_id: Schema.optionalKey(Schema.String.annotate({ description: 'Increment ID.' })),
  is_used_for_refund: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Is-used-for-refund flag value.' }),
  ),
  items: Schema.Array(SalesDataInvoiceItemInterfaceSchema).annotate({
    description: 'Array of invoice items.',
  }),
  order_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Order currency code.' }),
  ),
  order_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
  shipping_address_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Shipping address ID.' }),
  ),
  shipping_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Shipping amount.' })),
  shipping_discount_tax_compensation_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping discount tax compensation amount.' }),
  ),
  shipping_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping including tax.' }),
  ),
  shipping_tax_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Shipping tax amount.' }),
  ),
  state: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'State.' }),
  ),
  store_currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Store currency code.' }),
  ),
  store_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Store ID.' }),
  ),
  store_to_base_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Store-to-base rate.' }),
  ),
  store_to_order_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Store-to-order rate.' }),
  ),
  subtotal: Schema.optionalKey(Schema.Number.annotate({ description: 'Subtotal.' })),
  subtotal_incl_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal including tax.' }),
  ),
  tax_amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount.' })),
  total_qty: Schema.Number.annotate({ description: 'Total quantity.' }),
  transaction_id: Schema.optionalKey(Schema.String.annotate({ description: 'Transaction ID.' })),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: 'Updated-at timestamp.' })),
})
  .annotate({
    description:
      'Invoice interface. An invoice is a record of the receipt of payment for an order.',
  })
  .annotate({ identifier: 'sales-data-invoice-interface' })

export type SalesDataInvoiceInterface = Schema.Schema.Type<typeof SalesDataInvoiceInterfaceSchema>

export const SalesDataInvoiceItemCreationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\InvoiceItemCreationInterface',
  })
  .annotate({ identifier: 'sales-data-invoice-item-creation-extension-interface' })

export type SalesDataInvoiceItemCreationExtensionInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceItemCreationExtensionInterfaceSchema
>

export const SalesDataInvoiceItemCreationInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(SalesDataInvoiceItemCreationExtensionInterfaceSchema),
  order_item_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order item ID.' }),
  qty: Schema.Number.annotate({ description: 'Quantity.' }),
})
  .annotate({
    description: 'Input argument for invoice creation Interface InvoiceItemCreationInterface',
  })
  .annotate({ identifier: 'sales-data-invoice-item-creation-interface' })

export type SalesDataInvoiceItemCreationInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceItemCreationInterfaceSchema
>

export const SalesDataInvoiceSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesDataInvoiceInterfaceSchema).annotate({
    description: 'Array of collection items.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({
    description:
      'Invoice search result interface. An invoice is a record of the receipt of payment for an order.',
  })
  .annotate({ identifier: 'sales-data-invoice-search-result-interface' })

export type SalesDataInvoiceSearchResultInterface = Schema.Schema.Type<
  typeof SalesDataInvoiceSearchResultInterfaceSchema
>

export const SalesDataOrderItemSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesDataOrderItemInterfaceSchema).annotate({
    description: 'Array of collection items.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({
    description:
      'Order item search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })
  .annotate({ identifier: 'sales-data-order-item-search-result-interface' })

export type SalesDataOrderItemSearchResultInterface = Schema.Schema.Type<
  typeof SalesDataOrderItemSearchResultInterfaceSchema
>

export const SalesDataOrderSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesDataOrderInterfaceSchema).annotate({
    description: 'Array of collection items.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({
    description:
      'Order search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })
  .annotate({ identifier: 'sales-data-order-search-result-interface' })

export type SalesDataOrderSearchResultInterface = Schema.Schema.Type<
  typeof SalesDataOrderSearchResultInterfaceSchema
>

export const SalesDataOrderStatusHistorySearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesDataOrderStatusHistoryInterfaceSchema).annotate({
    description: 'Array of collection items.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({
    description:
      'Order status history search result interface. An order is a document that a web store issues to a customer. Magento generates a sales order that lists the product items, billing and shipping addresses, and shipping and payment methods. A corresponding external document, known as a purchase order, is emailed to the customer.',
  })
  .annotate({ identifier: 'sales-data-order-status-history-search-result-interface' })

export type SalesDataOrderStatusHistorySearchResultInterface = Schema.Schema.Type<
  typeof SalesDataOrderStatusHistorySearchResultInterfaceSchema
>

export const SalesDataShipmentCommentCreationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentCreationInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-comment-creation-extension-interface' })

export type SalesDataShipmentCommentCreationExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShipmentCommentCreationExtensionInterfaceSchema
>

export const SalesDataShipmentCommentCreationInterfaceSchema = Schema.Struct({
  comment: Schema.String.annotate({ description: 'Comment.' }),
  extension_attributes: Schema.optionalKey(
    SalesDataShipmentCommentCreationExtensionInterfaceSchema,
  ),
  is_visible_on_front: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-visible-on-storefront flag value.',
  }),
})
  .annotate({ description: 'Interface ShipmentCommentCreationInterface' })
  .annotate({ identifier: 'sales-data-shipment-comment-creation-interface' })

export type SalesDataShipmentCommentCreationInterface = Schema.Schema.Type<
  typeof SalesDataShipmentCommentCreationInterfaceSchema
>

export const SalesDataShipmentCommentExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCommentInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-comment-extension-interface' })

export type SalesDataShipmentCommentExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShipmentCommentExtensionInterfaceSchema
>

export const SalesDataShipmentCommentInterfaceSchema = Schema.Struct({
  comment: Schema.String.annotate({ description: 'Comment.' }),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created-at timestamp.' })),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Invoice ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataShipmentCommentExtensionInterfaceSchema),
  is_customer_notified: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-customer-notified flag value.',
  }),
  is_visible_on_front: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Is-visible-on-storefront flag value.',
  }),
  parent_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent ID.' }),
})
  .annotate({
    description:
      'Shipment comment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  })
  .annotate({ identifier: 'sales-data-shipment-comment-interface' })

export type SalesDataShipmentCommentInterface = Schema.Schema.Type<
  typeof SalesDataShipmentCommentInterfaceSchema
>

export const SalesDataShipmentCommentSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesDataShipmentCommentInterfaceSchema).annotate({
    description: 'Array of collection items.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({
    description:
      'Shipment comment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A shipment document can contain comments.',
  })
  .annotate({ identifier: 'sales-data-shipment-comment-search-result-interface' })

export type SalesDataShipmentCommentSearchResultInterface = Schema.Schema.Type<
  typeof SalesDataShipmentCommentSearchResultInterfaceSchema
>

export const SalesDataShipmentCreationArgumentsExtensionInterfaceSchema = Schema.Struct({
  ext_location_id: Schema.optionalKey(Schema.String),
  ext_return_shipment_id: Schema.optionalKey(Schema.String),
  ext_shipment_id: Schema.optionalKey(Schema.String),
  ext_tracking_reference: Schema.optionalKey(Schema.String),
  ext_tracking_url: Schema.optionalKey(Schema.String),
  shipping_label: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentCreationArgumentsInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-creation-arguments-extension-interface' })

export type SalesDataShipmentCreationArgumentsExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShipmentCreationArgumentsExtensionInterfaceSchema
>

export const SalesDataShipmentCreationArgumentsInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(
    SalesDataShipmentCreationArgumentsExtensionInterfaceSchema,
  ),
})
  .annotate({ description: 'Interface for creation arguments for Shipment.' })
  .annotate({ identifier: 'sales-data-shipment-creation-arguments-interface' })

export type SalesDataShipmentCreationArgumentsInterface = Schema.Schema.Type<
  typeof SalesDataShipmentCreationArgumentsInterfaceSchema
>

export const SalesDataShipmentExtensionInterfaceSchema = Schema.Struct({
  ext_location_id: Schema.optionalKey(Schema.String),
  ext_return_shipment_id: Schema.optionalKey(Schema.String),
  ext_shipment_id: Schema.optionalKey(Schema.String),
  ext_tracking_reference: Schema.optionalKey(Schema.String),
  ext_tracking_url: Schema.optionalKey(Schema.String),
})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-extension-interface' })

export type SalesDataShipmentExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShipmentExtensionInterfaceSchema
>

export const SalesDataShipmentItemExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-item-extension-interface' })

export type SalesDataShipmentItemExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShipmentItemExtensionInterfaceSchema
>

export const SalesDataShipmentItemInterfaceSchema = Schema.Struct({
  additional_data: Schema.optionalKey(Schema.String.annotate({ description: 'Additional data.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Description.' })),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Shipment item ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataShipmentItemExtensionInterfaceSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
  order_item_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order item ID.' }),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent ID.' }),
  ),
  price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price.' })),
  product_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Product ID.' }),
  ),
  qty: Schema.Number.annotate({ description: 'Quantity.' }),
  row_total: Schema.optionalKey(Schema.Number.annotate({ description: 'Row total.' })),
  sku: Schema.optionalKey(Schema.String.annotate({ description: 'SKU.' })),
  weight: Schema.optionalKey(Schema.Number.annotate({ description: 'Weight.' })),
})
  .annotate({
    description:
      'Shipment item interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. A product is an item in a shipment.',
  })
  .annotate({ identifier: 'sales-data-shipment-item-interface' })

export type SalesDataShipmentItemInterface = Schema.Schema.Type<
  typeof SalesDataShipmentItemInterfaceSchema
>

export const SalesDataShipmentPackageExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-package-extension-interface' })

export type SalesDataShipmentPackageExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShipmentPackageExtensionInterfaceSchema
>

export const SalesDataShipmentPackageInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(SalesDataShipmentPackageExtensionInterfaceSchema),
})
  .annotate({
    description:
      'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  })
  .annotate({ identifier: 'sales-data-shipment-package-interface' })

export type SalesDataShipmentPackageInterface = Schema.Schema.Type<
  typeof SalesDataShipmentPackageInterfaceSchema
>

export const SalesDataShipmentTrackExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-track-extension-interface' })

export type SalesDataShipmentTrackExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShipmentTrackExtensionInterfaceSchema
>

export const SalesDataShipmentTrackInterfaceSchema = Schema.Struct({
  carrier_code: Schema.String.annotate({ description: 'Carrier code.' }),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created-at timestamp.' })),
  description: Schema.String.annotate({ description: 'Description.' }),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Shipment package ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataShipmentTrackExtensionInterfaceSchema),
  order_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The order_id for the shipment package.',
  }),
  parent_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Parent ID.' }),
  qty: Schema.Number.annotate({ description: 'Quantity.' }),
  title: Schema.String.annotate({ description: 'Title.' }),
  track_number: Schema.String.annotate({ description: 'Track number.' }),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: 'Updated-at timestamp.' })),
  weight: Schema.Number.annotate({ description: 'Weight.' }),
})
  .annotate({
    description:
      'Shipment track interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package. Merchants and customers can track shipments.',
  })
  .annotate({ identifier: 'sales-data-shipment-track-interface' })

export type SalesDataShipmentTrackInterface = Schema.Schema.Type<
  typeof SalesDataShipmentTrackInterfaceSchema
>

export const SalesDataShipmentInterfaceSchema = Schema.Struct({
  billing_address_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Billing address ID.' }),
  ),
  comments: Schema.Array(SalesDataShipmentCommentInterfaceSchema).annotate({
    description: 'Array of comments.',
  }),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created-at timestamp.' })),
  customer_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Customer ID.' }),
  ),
  email_sent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Email-sent flag value.' }),
  ),
  entity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Shipment ID.' }),
  ),
  extension_attributes: Schema.optionalKey(SalesDataShipmentExtensionInterfaceSchema),
  increment_id: Schema.optionalKey(Schema.String.annotate({ description: 'Increment ID.' })),
  items: Schema.Array(SalesDataShipmentItemInterfaceSchema).annotate({
    description: 'Array of items.',
  }),
  order_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
  packages: Schema.optionalKey(
    Schema.Array(SalesDataShipmentPackageInterfaceSchema).annotate({
      description: 'Array of packages, if any. Otherwise, null.',
    }),
  ),
  shipment_status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Shipment status.' }),
  ),
  shipping_address_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Shipping address ID.' }),
  ),
  shipping_label: Schema.optionalKey(Schema.String.annotate({ description: 'Shipping label.' })),
  store_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Store ID.' }),
  ),
  total_qty: Schema.optionalKey(Schema.Number.annotate({ description: 'Total quantity.' })),
  total_weight: Schema.optionalKey(Schema.Number.annotate({ description: 'Total weight.' })),
  tracks: Schema.Array(SalesDataShipmentTrackInterfaceSchema).annotate({
    description: 'Array of tracks.',
  }),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: 'Updated-at timestamp.' })),
})
  .annotate({
    description:
      'Shipment interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  })
  .annotate({ identifier: 'sales-data-shipment-interface' })

export type SalesDataShipmentInterface = Schema.Schema.Type<typeof SalesDataShipmentInterfaceSchema>

export const SalesDataShipmentItemCreationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentItemCreationInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-item-creation-extension-interface' })

export type SalesDataShipmentItemCreationExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShipmentItemCreationExtensionInterfaceSchema
>

export const SalesDataShipmentItemCreationInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(SalesDataShipmentItemCreationExtensionInterfaceSchema),
  order_item_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order item ID.' }),
  qty: Schema.Number.annotate({ description: 'Quantity.' }),
})
  .annotate({
    description:
      'Input argument for shipment item creation Interface ShipmentItemCreationInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-item-creation-interface' })

export type SalesDataShipmentItemCreationInterface = Schema.Schema.Type<
  typeof SalesDataShipmentItemCreationInterfaceSchema
>

export const SalesDataShipmentPackageCreationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentPackageCreationInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-package-creation-extension-interface' })

export type SalesDataShipmentPackageCreationExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShipmentPackageCreationExtensionInterfaceSchema
>

export const SalesDataShipmentPackageCreationInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(
    SalesDataShipmentPackageCreationExtensionInterfaceSchema,
  ),
})
  .annotate({
    description:
      'Shipment package interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  })
  .annotate({ identifier: 'sales-data-shipment-package-creation-interface' })

export type SalesDataShipmentPackageCreationInterface = Schema.Schema.Type<
  typeof SalesDataShipmentPackageCreationInterfaceSchema
>

export const SalesDataShipmentSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesDataShipmentInterfaceSchema).annotate({
    description: 'Array of collection items.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({
    description:
      'Shipment search result interface. A shipment is a delivery package that contains products. A shipment document accompanies the shipment. This document lists the products and their quantities in the delivery package.',
  })
  .annotate({ identifier: 'sales-data-shipment-search-result-interface' })

export type SalesDataShipmentSearchResultInterface = Schema.Schema.Type<
  typeof SalesDataShipmentSearchResultInterfaceSchema
>

export const SalesDataShipmentTrackCreationExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\ShipmentTrackCreationInterface',
  })
  .annotate({ identifier: 'sales-data-shipment-track-creation-extension-interface' })

export type SalesDataShipmentTrackCreationExtensionInterface = Schema.Schema.Type<
  typeof SalesDataShipmentTrackCreationExtensionInterfaceSchema
>

export const SalesDataShipmentTrackCreationInterfaceSchema = Schema.Struct({
  carrier_code: Schema.String.annotate({ description: 'Carrier code.' }),
  extension_attributes: Schema.optionalKey(SalesDataShipmentTrackCreationExtensionInterfaceSchema),
  title: Schema.String.annotate({ description: 'Title.' }),
  track_number: Schema.String.annotate({ description: 'Track number.' }),
})
  .annotate({ description: 'Shipment Track Creation interface.' })
  .annotate({ identifier: 'sales-data-shipment-track-creation-interface' })

export type SalesDataShipmentTrackCreationInterface = Schema.Schema.Type<
  typeof SalesDataShipmentTrackCreationInterfaceSchema
>

export const SalesDataTransactionExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Sales\\Api\\Data\\TransactionInterface',
  })
  .annotate({ identifier: 'sales-data-transaction-extension-interface' })

export type SalesDataTransactionExtensionInterface = Schema.Schema.Type<
  typeof SalesDataTransactionExtensionInterfaceSchema
>

type SalesDataTransactionInterfaceType = {
  additional_information?: readonly string[]
  child_transactions: readonly SalesDataTransactionInterfaceType[]
  created_at: string
  extension_attributes?: Schema.Schema.Type<typeof SalesDataTransactionExtensionInterfaceSchema>
  is_closed: number
  order_id: number
  parent_id?: number
  parent_txn_id: string
  payment_id: number
  transaction_id: number
  txn_id: string
  txn_type: string
}

export const SalesDataTransactionInterfaceSchema: Schema.Codec<
  SalesDataTransactionInterfaceType,
  unknown
> = Schema.Struct({
  additional_information: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of additional information. Otherwise, null.',
    }),
  ),
  child_transactions: Schema.Array(
    Schema.suspend(() => SalesDataTransactionInterfaceSchema),
  ).annotate({ description: 'Array of child transactions.' }),
  created_at: Schema.String.annotate({ description: 'Created-at timestamp.' }),
  extension_attributes: Schema.optionalKey(SalesDataTransactionExtensionInterfaceSchema),
  is_closed: Schema.Number.check(Schema.isInt()).annotate({ description: 'Is-closed flag value.' }),
  order_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Order ID.' }),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The parent ID for the transaction. Otherwise, null.',
    }),
  ),
  parent_txn_id: Schema.String.annotate({ description: 'Parent transaction business ID.' }),
  payment_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Payment ID.' }),
  transaction_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Transaction ID.' }),
  txn_id: Schema.String.annotate({ description: 'Transaction business ID.' }),
  txn_type: Schema.String.annotate({ description: 'Transaction type.' }),
})
  .annotate({
    description:
      'Transaction interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
  })
  .annotate({ identifier: 'sales-data-transaction-interface' })

export type SalesDataTransactionInterface = Schema.Schema.Type<
  typeof SalesDataTransactionInterfaceSchema
>

export const SalesDataTransactionSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesDataTransactionInterfaceSchema).annotate({
    description: 'Array of collection items.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({
    description:
      'Transaction search result interface. A transaction is an interaction between a merchant and a customer such as a purchase, a credit, a refund, and so on.',
  })
  .annotate({ identifier: 'sales-data-transaction-search-result-interface' })

export type SalesDataTransactionSearchResultInterface = Schema.Schema.Type<
  typeof SalesDataTransactionSearchResultInterfaceSchema
>

export const SalesRuleDataConditionExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\ConditionInterface',
  })
  .annotate({ identifier: 'sales-rule-data-condition-extension-interface' })

export type SalesRuleDataConditionExtensionInterface = Schema.Schema.Type<
  typeof SalesRuleDataConditionExtensionInterfaceSchema
>

type SalesRuleDataConditionInterfaceType = {
  aggregator_type?: string
  attribute_name?: string
  condition_type: string
  conditions?: readonly SalesRuleDataConditionInterfaceType[]
  extension_attributes?: Schema.Schema.Type<typeof SalesRuleDataConditionExtensionInterfaceSchema>
  operator: string
  value: string
}

export const SalesRuleDataConditionInterfaceSchema: Schema.Codec<
  SalesRuleDataConditionInterfaceType,
  unknown
> = Schema.Struct({
  aggregator_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The aggregator type' }),
  ),
  attribute_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The attribute name of the condition' }),
  ),
  condition_type: Schema.String.annotate({ description: 'Condition type' }),
  conditions: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => SalesRuleDataConditionInterfaceSchema)).annotate({
      description: 'List of conditions',
    }),
  ),
  extension_attributes: Schema.optionalKey(SalesRuleDataConditionExtensionInterfaceSchema),
  operator: Schema.String.annotate({ description: 'The operator of the condition' }),
  value: Schema.String.annotate({ description: 'The value of the condition' }),
})
  .annotate({ description: 'Interface ConditionInterface' })
  .annotate({ identifier: 'sales-rule-data-condition-interface' })

export type SalesRuleDataConditionInterface = Schema.Schema.Type<
  typeof SalesRuleDataConditionInterfaceSchema
>

export const SalesRuleDataCouponExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponInterface',
  })
  .annotate({ identifier: 'sales-rule-data-coupon-extension-interface' })

export type SalesRuleDataCouponExtensionInterface = Schema.Schema.Type<
  typeof SalesRuleDataCouponExtensionInterfaceSchema
>

export const SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\CouponGenerationSpecInterface',
  })
  .annotate({ identifier: 'sales-rule-data-coupon-generation-spec-extension-interface' })

export type SalesRuleDataCouponGenerationSpecExtensionInterface = Schema.Schema.Type<
  typeof SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema
>

export const SalesRuleDataCouponGenerationSpecInterfaceSchema = Schema.Struct({
  delimiter: Schema.optionalKey(Schema.String.annotate({ description: 'The delimiter' })),
  delimiter_at_every: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The spacing where the delimiter should exist',
    }),
  ),
  extension_attributes: Schema.optionalKey(
    SalesRuleDataCouponGenerationSpecExtensionInterfaceSchema,
  ),
  format: Schema.String.annotate({ description: 'Format of generated coupon code' }),
  length: Schema.Number.check(Schema.isInt()).annotate({ description: 'Length of coupon code' }),
  prefix: Schema.optionalKey(Schema.String.annotate({ description: 'The prefix' })),
  quantity: Schema.Number.check(Schema.isInt()).annotate({ description: 'Of coupons to generate' }),
  rule_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The id of the rule associated with the coupon',
  }),
  suffix: Schema.optionalKey(Schema.String.annotate({ description: 'The suffix' })),
})
  .annotate({ description: 'CouponGenerationSpecInterface' })
  .annotate({ identifier: 'sales-rule-data-coupon-generation-spec-interface' })

export type SalesRuleDataCouponGenerationSpecInterface = Schema.Schema.Type<
  typeof SalesRuleDataCouponGenerationSpecInterfaceSchema
>

export const SalesRuleDataCouponInterfaceSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon code' })),
  coupon_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Coupon id' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the coupon is created' }),
  ),
  expiration_date: Schema.optionalKey(Schema.String.annotate({ description: 'Expiration date' })),
  extension_attributes: Schema.optionalKey(SalesRuleDataCouponExtensionInterfaceSchema),
  is_primary: Schema.Boolean.annotate({
    description: "The coupon is primary coupon for the rule that it's associated with",
  }),
  rule_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The id of the rule associated with the coupon',
  }),
  times_used: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of times the coupon has been used',
  }),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Of coupon' }),
  ),
  usage_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Usage limit' }),
  ),
  usage_per_customer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Usage limit per customer' }),
  ),
})
  .annotate({ description: 'Interface CouponInterface' })
  .annotate({ identifier: 'sales-rule-data-coupon-interface' })

export type SalesRuleDataCouponInterface = Schema.Schema.Type<
  typeof SalesRuleDataCouponInterfaceSchema
>

export const SalesRuleDataCouponMassDeleteResultInterfaceSchema = Schema.Struct({
  failed_items: Schema.Array(Schema.String).annotate({ description: 'List of failed items.' }),
  missing_items: Schema.Array(Schema.String).annotate({ description: 'List of missing items.' }),
})
  .annotate({ description: 'Coupon mass delete results interface.' })
  .annotate({ identifier: 'sales-rule-data-coupon-mass-delete-result-interface' })

export type SalesRuleDataCouponMassDeleteResultInterface = Schema.Schema.Type<
  typeof SalesRuleDataCouponMassDeleteResultInterfaceSchema
>

export const SalesRuleDataCouponSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesRuleDataCouponInterfaceSchema).annotate({ description: 'Rules.' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'sales-rule-data-coupon-search-result-interface' })

export type SalesRuleDataCouponSearchResultInterface = Schema.Schema.Type<
  typeof SalesRuleDataCouponSearchResultInterfaceSchema
>

export const SalesRuleDataRuleExtensionInterfaceSchema = Schema.Struct({
  reward_points_delta: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleInterface',
  })
  .annotate({ identifier: 'sales-rule-data-rule-extension-interface' })

export type SalesRuleDataRuleExtensionInterface = Schema.Schema.Type<
  typeof SalesRuleDataRuleExtensionInterfaceSchema
>

export const SalesRuleDataRuleLabelExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\SalesRule\\Api\\Data\\RuleLabelInterface',
  })
  .annotate({ identifier: 'sales-rule-data-rule-label-extension-interface' })

export type SalesRuleDataRuleLabelExtensionInterface = Schema.Schema.Type<
  typeof SalesRuleDataRuleLabelExtensionInterfaceSchema
>

export const SalesRuleDataRuleLabelInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(SalesRuleDataRuleLabelExtensionInterfaceSchema),
  store_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'StoreId' }),
  store_label: Schema.String.annotate({ description: 'The label for the store' }),
})
  .annotate({ description: 'Interface RuleLabelInterface' })
  .annotate({ identifier: 'sales-rule-data-rule-label-interface' })

export type SalesRuleDataRuleLabelInterface = Schema.Schema.Type<
  typeof SalesRuleDataRuleLabelInterfaceSchema
>

export const SalesRuleDataRuleInterfaceSchema = Schema.Struct({
  action_condition: Schema.optionalKey(SalesRuleDataConditionInterfaceSchema),
  apply_to_shipping: Schema.Boolean.annotate({ description: 'The rule applies to shipping' }),
  condition: Schema.optionalKey(SalesRuleDataConditionInterfaceSchema),
  coupon_type: Schema.String.annotate({ description: 'Coupon type' }),
  customer_group_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Ids of customer groups that the rule applies to',
  }),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Description' })),
  discount_amount: Schema.Number.annotate({ description: 'Discount amount' }),
  discount_qty: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Maximum qty discount is applied' }),
  ),
  discount_step: Schema.Number.check(Schema.isInt()).annotate({ description: 'Discount step' }),
  extension_attributes: Schema.optionalKey(SalesRuleDataRuleExtensionInterfaceSchema),
  from_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The start date when the coupon is active' }),
  ),
  is_active: Schema.Boolean.annotate({ description: 'The coupon is active' }),
  is_advanced: Schema.Boolean.annotate({ description: 'Is this field needed' }),
  is_rss: Schema.Boolean.annotate({ description: 'Whether the rule is in RSS' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule name' })),
  product_ids: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'Product ids' }),
  ),
  rule_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Rule id' }),
  ),
  simple_action: Schema.optionalKey(
    Schema.String.annotate({ description: 'Simple action of the rule' }),
  ),
  simple_free_shipping: Schema.optionalKey(
    Schema.String.annotate({ description: 'To grant free shipping' }),
  ),
  sort_order: Schema.Number.check(Schema.isInt()).annotate({ description: 'Sort order' }),
  stop_rules_processing: Schema.Boolean.annotate({ description: 'To stop rule processing' }),
  store_labels: Schema.optionalKey(
    Schema.Array(SalesRuleDataRuleLabelInterfaceSchema).annotate({ description: 'Display label' }),
  ),
  times_used: Schema.Number.check(Schema.isInt()).annotate({
    description: 'How many times the rule has been used',
  }),
  to_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The end date when the coupon is active' }),
  ),
  use_auto_generation: Schema.Boolean.annotate({ description: 'To auto generate coupon' }),
  uses_per_coupon: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Limit of uses per coupon',
  }),
  uses_per_customer: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of uses per customer',
  }),
  website_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'A list of websites the rule applies to',
  }),
})
  .annotate({ description: 'Interface RuleInterface' })
  .annotate({ identifier: 'sales-rule-data-rule-interface' })

export type SalesRuleDataRuleInterface = Schema.Schema.Type<typeof SalesRuleDataRuleInterfaceSchema>

export const SalesRuleDataRuleSearchResultInterfaceSchema = Schema.Struct({
  items: Schema.Array(SalesRuleDataRuleInterfaceSchema).annotate({ description: 'Rules.' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'sales-rule-data-rule-search-result-interface' })

export type SalesRuleDataRuleSearchResultInterface = Schema.Schema.Type<
  typeof SalesRuleDataRuleSearchResultInterfaceSchema
>

export const SharedCatalogDataSharedCatalogInterfaceSchema = Schema.Struct({
  created_at: Schema.String.annotate({ description: 'Created time for Shared Catalog.' }),
  created_by: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Admin id for Shared Catalog.',
  }),
  customer_group_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Customer Group Id.',
  }),
  description: Schema.String.annotate({ description: 'Shared Catalog description.' }),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'ID.' })),
  name: Schema.String.annotate({ description: 'Shared Catalog name.' }),
  store_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Store id for Shared Catalog.',
  }),
  tax_class_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax class id.' }),
  type: Schema.Number.check(Schema.isInt()).annotate({ description: 'Shared Catalog type.' }),
})
  .annotate({ description: 'SharedCatalogInterface interface.' })
  .annotate({ identifier: 'shared-catalog-data-shared-catalog-interface' })

export type SharedCatalogDataSharedCatalogInterface = Schema.Schema.Type<
  typeof SharedCatalogDataSharedCatalogInterfaceSchema
>

export const SharedCatalogDataSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(SharedCatalogDataSharedCatalogInterfaceSchema).annotate({
    description: 'Shared Catalog list.',
  }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for Shared Catalog search results.' })
  .annotate({ identifier: 'shared-catalog-data-search-results-interface' })

export type SharedCatalogDataSearchResultsInterface = Schema.Schema.Type<
  typeof SharedCatalogDataSearchResultsInterfaceSchema
>

export const StoreDataGroupExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\GroupInterface',
  })
  .annotate({ identifier: 'store-data-group-extension-interface' })

export type StoreDataGroupExtensionInterface = Schema.Schema.Type<
  typeof StoreDataGroupExtensionInterfaceSchema
>

export const StoreDataGroupInterfaceSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Group code.' }),
  default_store_id: Schema.Number.check(Schema.isInt()),
  extension_attributes: Schema.optionalKey(StoreDataGroupExtensionInterfaceSchema),
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  root_category_id: Schema.Number.check(Schema.isInt()),
  website_id: Schema.Number.check(Schema.isInt()),
})
  .annotate({ description: 'Group interface' })
  .annotate({ identifier: 'store-data-group-interface' })

export type StoreDataGroupInterface = Schema.Schema.Type<typeof StoreDataGroupInterfaceSchema>

export const StoreDataStoreConfigExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreConfigInterface',
  })
  .annotate({ identifier: 'store-data-store-config-extension-interface' })

export type StoreDataStoreConfigExtensionInterface = Schema.Schema.Type<
  typeof StoreDataStoreConfigExtensionInterfaceSchema
>

export const StoreDataStoreConfigInterfaceSchema = Schema.Struct({
  base_currency_code: Schema.String.annotate({ description: 'Base currency code' }),
  base_link_url: Schema.String.annotate({ description: 'Base link URL for the store' }),
  base_media_url: Schema.String.annotate({ description: 'Base media URL for the store' }),
  base_static_url: Schema.String.annotate({ description: 'Base static URL for the store' }),
  base_url: Schema.String.annotate({ description: 'Base URL for the store' }),
  code: Schema.String.annotate({ description: 'Store code' }),
  default_display_currency_code: Schema.String.annotate({
    description: 'Default display currency code',
  }),
  extension_attributes: Schema.optionalKey(StoreDataStoreConfigExtensionInterfaceSchema),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Store id' }),
  locale: Schema.String.annotate({ description: 'Store locale' }),
  secure_base_link_url: Schema.String.annotate({
    description: 'Secure base link URL for the store',
  }),
  secure_base_media_url: Schema.String.annotate({
    description: 'Secure base media URL for the store',
  }),
  secure_base_static_url: Schema.String.annotate({
    description: 'Secure base static URL for the store',
  }),
  secure_base_url: Schema.String.annotate({ description: 'Secure base URL for the store' }),
  timezone: Schema.String.annotate({ description: 'Timezone of the store' }),
  website_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Website id of the store',
  }),
  weight_unit: Schema.String.annotate({ description: 'The unit of weight' }),
})
  .annotate({ description: 'StoreConfig interface' })
  .annotate({ identifier: 'store-data-store-config-interface' })

export type StoreDataStoreConfigInterface = Schema.Schema.Type<
  typeof StoreDataStoreConfigInterfaceSchema
>

export const StoreDataStoreExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\StoreInterface',
  })
  .annotate({ identifier: 'store-data-store-extension-interface' })

export type StoreDataStoreExtensionInterface = Schema.Schema.Type<
  typeof StoreDataStoreExtensionInterfaceSchema
>

export const StoreDataStoreInterfaceSchema = Schema.Struct({
  code: Schema.String,
  extension_attributes: Schema.optionalKey(StoreDataStoreExtensionInterfaceSchema),
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String.annotate({ description: 'Store name' }),
  store_group_id: Schema.Number.check(Schema.isInt()),
  website_id: Schema.Number.check(Schema.isInt()),
})
  .annotate({ description: 'Store interface' })
  .annotate({ identifier: 'store-data-store-interface' })

export type StoreDataStoreInterface = Schema.Schema.Type<typeof StoreDataStoreInterfaceSchema>

export const StoreDataWebsiteExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Store\\Api\\Data\\WebsiteInterface',
  })
  .annotate({ identifier: 'store-data-website-extension-interface' })

export type StoreDataWebsiteExtensionInterface = Schema.Schema.Type<
  typeof StoreDataWebsiteExtensionInterfaceSchema
>

export const StoreDataWebsiteInterfaceSchema = Schema.Struct({
  code: Schema.String,
  default_group_id: Schema.Number.check(Schema.isInt()),
  extension_attributes: Schema.optionalKey(StoreDataWebsiteExtensionInterfaceSchema),
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String.annotate({ description: 'Website name' }),
})
  .annotate({ description: 'Website interface' })
  .annotate({ identifier: 'store-data-website-interface' })

export type StoreDataWebsiteInterface = Schema.Schema.Type<typeof StoreDataWebsiteInterfaceSchema>

export const TaxDataTaxClassExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxClassInterface',
  })
  .annotate({ identifier: 'tax-data-tax-class-extension-interface' })

export type TaxDataTaxClassExtensionInterface = Schema.Schema.Type<
  typeof TaxDataTaxClassExtensionInterfaceSchema
>

export const TaxDataTaxClassInterfaceSchema = Schema.Struct({
  class_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax class ID.' }),
  ),
  class_name: Schema.String.annotate({ description: 'Tax class name.' }),
  class_type: Schema.String.annotate({ description: 'Tax class type.' }),
  extension_attributes: Schema.optionalKey(TaxDataTaxClassExtensionInterfaceSchema),
})
  .annotate({ description: 'Tax class interface.' })
  .annotate({ identifier: 'tax-data-tax-class-interface' })

export type TaxDataTaxClassInterface = Schema.Schema.Type<typeof TaxDataTaxClassInterfaceSchema>

export const TaxDataTaxClassSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(TaxDataTaxClassInterfaceSchema).annotate({ description: 'Items' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for tax class search results.' })
  .annotate({ identifier: 'tax-data-tax-class-search-results-interface' })

export type TaxDataTaxClassSearchResultsInterface = Schema.Schema.Type<
  typeof TaxDataTaxClassSearchResultsInterfaceSchema
>

export const TaxDataTaxRateExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateInterface',
  })
  .annotate({ identifier: 'tax-data-tax-rate-extension-interface' })

export type TaxDataTaxRateExtensionInterface = Schema.Schema.Type<
  typeof TaxDataTaxRateExtensionInterfaceSchema
>

export const TaxDataTaxRateTitleExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description:
      'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRateTitleInterface',
  })
  .annotate({ identifier: 'tax-data-tax-rate-title-extension-interface' })

export type TaxDataTaxRateTitleExtensionInterface = Schema.Schema.Type<
  typeof TaxDataTaxRateTitleExtensionInterfaceSchema
>

export const TaxDataTaxRateTitleInterfaceSchema = Schema.Struct({
  extension_attributes: Schema.optionalKey(TaxDataTaxRateTitleExtensionInterfaceSchema),
  store_id: Schema.String.annotate({ description: 'Store id' }),
  value: Schema.String.annotate({ description: 'Title value' }),
})
  .annotate({ description: 'Tax rate title interface.' })
  .annotate({ identifier: 'tax-data-tax-rate-title-interface' })

export type TaxDataTaxRateTitleInterface = Schema.Schema.Type<
  typeof TaxDataTaxRateTitleInterfaceSchema
>

export const TaxDataTaxRateInterfaceSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Tax rate code' }),
  extension_attributes: Schema.optionalKey(TaxDataTaxRateExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' })),
  rate: Schema.Number.annotate({ description: 'Tax rate in percentage' }),
  region_name: Schema.optionalKey(Schema.String.annotate({ description: 'Region name' })),
  tax_country_id: Schema.String.annotate({ description: 'Country id' }),
  tax_postcode: Schema.optionalKey(Schema.String.annotate({ description: 'Postcode' })),
  tax_region_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Region id' }),
  ),
  titles: Schema.optionalKey(
    Schema.Array(TaxDataTaxRateTitleInterfaceSchema).annotate({ description: 'Tax rate titles' }),
  ),
  zip_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Zip range from' }),
  ),
  zip_is_range: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Zip is range' }),
  ),
  zip_to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Zip range to' }),
  ),
})
  .annotate({ description: 'Tax rate interface.' })
  .annotate({ identifier: 'tax-data-tax-rate-interface' })

export type TaxDataTaxRateInterface = Schema.Schema.Type<typeof TaxDataTaxRateInterfaceSchema>

export const TaxDataTaxRateSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(TaxDataTaxRateInterfaceSchema).annotate({ description: 'Items' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for tax rate search results.' })
  .annotate({ identifier: 'tax-data-tax-rate-search-results-interface' })

export type TaxDataTaxRateSearchResultsInterface = Schema.Schema.Type<
  typeof TaxDataTaxRateSearchResultsInterfaceSchema
>

export const TaxDataTaxRuleExtensionInterfaceSchema = Schema.Struct({})
  .annotate({
    description: 'ExtensionInterface class for @see \\Magento\\Tax\\Api\\Data\\TaxRuleInterface',
  })
  .annotate({ identifier: 'tax-data-tax-rule-extension-interface' })

export type TaxDataTaxRuleExtensionInterface = Schema.Schema.Type<
  typeof TaxDataTaxRuleExtensionInterfaceSchema
>

export const TaxDataTaxRuleInterfaceSchema = Schema.Struct({
  calculate_subtotal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Calculate subtotal.' }),
  ),
  code: Schema.String.annotate({ description: 'Tax rule code' }),
  customer_tax_class_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Customer tax class id',
  }),
  extension_attributes: Schema.optionalKey(TaxDataTaxRuleExtensionInterfaceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' })),
  position: Schema.Number.check(Schema.isInt()).annotate({ description: 'Sort order.' }),
  priority: Schema.Number.check(Schema.isInt()).annotate({ description: 'Priority' }),
  product_tax_class_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Product tax class id',
  }),
  tax_rate_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Tax rate ids',
  }),
})
  .annotate({ description: 'Tax rule interface.' })
  .annotate({ identifier: 'tax-data-tax-rule-interface' })

export type TaxDataTaxRuleInterface = Schema.Schema.Type<typeof TaxDataTaxRuleInterfaceSchema>

export const TaxDataTaxRuleSearchResultsInterfaceSchema = Schema.Struct({
  items: Schema.Array(TaxDataTaxRuleInterfaceSchema).annotate({ description: 'Items' }),
  search_criteria: FrameworkSearchCriteriaInterfaceSchema,
  total_count: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count.' }),
})
  .annotate({ description: 'Interface for tax rule search results.' })
  .annotate({ identifier: 'tax-data-tax-rule-search-results-interface' })

export type TaxDataTaxRuleSearchResultsInterface = Schema.Schema.Type<
  typeof TaxDataTaxRuleSearchResultsInterfaceSchema
>

export const TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema = Schema.Struct({
  city: Schema.String,
  collection_point_id: Schema.String,
  country: Schema.String,
  entity_id: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  opening_hours: Schema.Array(Schema.String),
  postcode: Schema.String,
  recipient_address_id: Schema.Number.check(Schema.isInt()),
  region: Schema.String,
  selected: Schema.Boolean,
  shipping_experiences: Schema.Array(Schema.String),
  street: Schema.Array(Schema.String),
})
  .annotate({ description: 'Temando Quote Collection Point Interface – Checkout/Quoting' })
  .annotate({
    identifier: 'temando-shipping-data-collection-point-quote-collection-point-interface',
  })

export type TemandoShippingDataCollectionPointQuoteCollectionPointInterface = Schema.Schema.Type<
  typeof TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema
>

export const TemandoShippingDataCollectionPointSearchRequestInterfaceSchema = Schema.Struct({
  country_id: Schema.String,
  pending: Schema.Boolean,
  postcode: Schema.String,
  shipping_address_id: Schema.Number.check(Schema.isInt()),
})
  .annotate({ description: 'Temando Collection Point Search Request Interface' })
  .annotate({ identifier: 'temando-shipping-data-collection-point-search-request-interface' })

export type TemandoShippingDataCollectionPointSearchRequestInterface = Schema.Schema.Type<
  typeof TemandoShippingDataCollectionPointSearchRequestInterfaceSchema
>

export const AmazonPaymentAddressManagementV1GetBillingAddressPutAmazonpaymentaddressmanagementv1getbillingaddressputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ addressConsentToken: Schema.String })),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ addressConsentToken: Schema.String })),
        ),
      },
    },
  }
export const BundleProductLinkManagementV1SaveChildPutBundleproductlinkmanagementv1savechildputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ linkedProduct: BundleDataLinkInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ linkedProduct: BundleDataLinkInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const BundleProductOptionManagementV1SavePostBundleproductoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ option: BundleDataOptionInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ option: BundleDataOptionInterfaceSchema })),
        ),
      },
    },
  }
export const CatalogBasePriceStorageV1GetPostCatalogbasepricestoragev1getpostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ skus: Schema.Array(Schema.String) })),
      ),
    },
  },
}
export const CatalogCategoryLinkRepositoryV1SavePostCatalogcategorylinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogCategoryRepositoryV1SavePostCatalogcategoryrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ category: CatalogDataCategoryInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ category: CatalogDataCategoryInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogProductAttributeGroupRepositoryV1SavePostCatalogproductattributegrouprepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ group: EavDataAttributeGroupInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ group: EavDataAttributeGroupInterfaceSchema })),
        ),
      },
    },
  }
export const CatalogProductAttributeMediaGalleryManagementV1CreatePostCatalogproductattributemediagallerymanagementv1createpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogProductAttributeRepositoryV1SavePostCatalogproductattributerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ attribute: CatalogDataProductAttributeInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ attribute: CatalogDataProductAttributeInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogProductCustomOptionRepositoryV1SavePostCatalogproductcustomoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ option: CatalogDataProductCustomOptionInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ option: CatalogDataProductCustomOptionInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogProductRepositoryV1SavePostCatalogproductrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            product: CatalogDataProductInterfaceSchema,
            saveOptions: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            product: CatalogDataProductInterfaceSchema,
            saveOptions: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
    },
  },
}
export const CatalogProductWebsiteLinkRepositoryV1SavePostCatalogproductwebsitelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CatalogSpecialPriceStorageV1UpdatePostCatalogspecialpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ prices: Schema.Array(CatalogDataSpecialPriceInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ prices: Schema.Array(CatalogDataSpecialPriceInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const CatalogTierPriceStorageV1UpdatePostCatalogtierpricestoragev1updatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ prices: Schema.Array(CatalogDataTierPriceInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ prices: Schema.Array(CatalogDataTierPriceInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const CheckoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutguestpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
              email: Schema.String,
              paymentMethod: QuoteDataPaymentInterfaceSchema,
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
              email: Schema.String,
              paymentMethod: QuoteDataPaymentInterfaceSchema,
            }),
          ),
        ),
      },
    },
  }
export const CheckoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
              paymentMethod: QuoteDataPaymentInterfaceSchema,
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              billingAddress: Schema.optionalKey(QuoteDataAddressInterfaceSchema),
              paymentMethod: QuoteDataPaymentInterfaceSchema,
            }),
          ),
        ),
      },
    },
  }
export const CheckoutShippingInformationManagementV1SaveAddressInformationPostCheckoutshippinginformationmanagementv1saveaddressinformationpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CheckoutTotalsInformationManagementV1CalculatePostCheckouttotalsinformationmanagementv1calculatepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CmsBlockRepositoryV1SavePostCmsblockrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ block: CmsDataBlockInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ block: CmsDataBlockInterfaceSchema })),
      ),
    },
  },
}
export const CmsPageRepositoryV1SavePostCmspagerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ page: CmsDataPageInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ page: CmsDataPageInterfaceSchema })),
      ),
    },
  },
}
export const CompanyCompanyRepositoryV1SavePostCompanycompanyrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ company: CompanyDataCompanyInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ company: CompanyDataCompanyInterfaceSchema })),
      ),
    },
  },
}
export const CompanyCreditCreditBalanceManagementV1DecreasePostCompanycreditcreditbalancemanagementv1decreasepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              comment: Schema.optionalKey(Schema.String.annotate({ description: '[optional]' })),
              currency: Schema.String,
              operationType: Schema.Number.check(Schema.isInt()),
              options: Schema.optionalKey(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
              value: Schema.Number,
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              comment: Schema.optionalKey(Schema.String.annotate({ description: '[optional]' })),
              currency: Schema.String,
              operationType: Schema.Number.check(Schema.isInt()),
              options: Schema.optionalKey(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
              value: Schema.Number,
            }),
          ),
        ),
      },
    },
  }
export const CompanyRoleRepositoryV1SavePostCompanyrolerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ role: CompanyDataRoleInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ role: CompanyDataRoleInterfaceSchema })),
      ),
    },
  },
}
export const CompanyTeamRepositoryV1CreatePostCompanyteamrepositoryv1createpostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ team: CompanyDataTeamInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ team: CompanyDataTeamInterfaceSchema })),
      ),
    },
  },
}
export const ConfigurableProductOptionRepositoryV1SavePostConfigurableproductoptionrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ option: ConfigurableProductDataOptionInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ option: ConfigurableProductDataOptionInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const CustomerAccountManagementV1ActivateByIdPutCustomeraccountmanagementv1activatebyidputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ confirmationKey: Schema.String })),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ confirmationKey: Schema.String })),
        ),
      },
    },
  }
export const CustomerCustomerRepositoryV1SavePutCustomercustomerrepositoryv1saveputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              customer: CustomerDataCustomerInterfaceSchema,
              passwordHash: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              customer: CustomerDataCustomerInterfaceSchema,
              passwordHash: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      },
    },
  }
export const CustomerGroupRepositoryV1SavePostCustomergrouprepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ group: CustomerDataGroupInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ group: CustomerDataGroupInterfaceSchema })),
      ),
    },
  },
}
export const DownloadableLinkRepositoryV1SavePostDownloadablelinkrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
              link: DownloadableDataLinkInterfaceSchema,
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
              link: DownloadableDataLinkInterfaceSchema,
            }),
          ),
        ),
      },
    },
  }
export const DownloadableSampleRepositoryV1SavePostDownloadablesamplerepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
              sample: DownloadableDataSampleInterfaceSchema,
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              isGlobalScopeContent: Schema.optionalKey(Schema.Boolean),
              sample: DownloadableDataSampleInterfaceSchema,
            }),
          ),
        ),
      },
    },
  }
export const EavAttributeSetRepositoryV1SavePutEavattributesetrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ attributeSet: EavDataAttributeSetInterfaceSchema }),
        ),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ attributeSet: EavDataAttributeSetInterfaceSchema }),
        ),
      ),
    },
  },
}
export const GiftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostGiftcardaccountguestgiftcardaccountmanagementv1addgiftcardpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
            }),
          ),
        ),
      },
    },
  }
export const GiftMessageCartRepositoryV1SavePostGiftmessagecartrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ giftMessage: GiftMessageDataMessageInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const GiftRegistryShippingMethodManagementV1EstimateByRegistryIdPostGiftregistryshippingmethodmanagementv1estimatebyregistryidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              registryId: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The estimate registry id',
              }),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              registryId: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The estimate registry id',
              }),
            }),
          ),
        ),
      },
    },
  }
export const GiftWrappingWrappingRepositoryV1SavePostGiftwrappingwrappingrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              data: GiftWrappingDataWrappingInterfaceSchema,
              storeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              data: GiftWrappingDataWrappingInterfaceSchema,
              storeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        ),
      },
    },
  }
export const IntegrationAdminTokenServiceV1CreateAdminAccessTokenPostIntegrationadmintokenservicev1createadminaccesstokenpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ password: Schema.String, username: Schema.String }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ password: Schema.String, username: Schema.String }),
          ),
        ),
      },
    },
  }
export const QuoteBillingAddressManagementV1AssignPostQuotebillingaddressmanagementv1assignpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              address: QuoteDataAddressInterfaceSchema,
              useForShipping: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              address: QuoteDataAddressInterfaceSchema,
              useForShipping: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        ),
      },
    },
  }
export const QuoteCartItemRepositoryV1SavePostQuotecartitemrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ cartItem: QuoteDataCartItemInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ cartItem: QuoteDataCartItemInterfaceSchema })),
      ),
    },
  },
}
export const QuoteCartManagementV1AssignCustomerPutQuotecartmanagementv1assigncustomerputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              customerId: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The customer ID.',
              }),
              storeId: Schema.Number.check(Schema.isInt()),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              customerId: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The customer ID.',
              }),
              storeId: Schema.Number.check(Schema.isInt()),
            }),
          ),
        ),
      },
    },
  }
export const QuoteCartManagementV1PlaceOrderPutQuotecartmanagementv1placeorderputbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ paymentMethod: Schema.optionalKey(QuoteDataPaymentInterfaceSchema) }),
        ),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ paymentMethod: Schema.optionalKey(QuoteDataPaymentInterfaceSchema) }),
        ),
      ),
    },
  },
}
export const QuoteCartRepositoryV1SavePutQuotecartrepositoryv1saveputbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ quote: QuoteDataCartInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ quote: QuoteDataCartInterfaceSchema })),
      ),
    },
  },
}
export const QuoteCartTotalManagementV1CollectTotalsPutQuotecarttotalmanagementv1collecttotalsputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              additionalData: Schema.optionalKey(QuoteDataTotalsAdditionalDataInterfaceSchema),
              paymentMethod: QuoteDataPaymentInterfaceSchema,
              shippingCarrierCode: Schema.optionalKey(
                Schema.String.annotate({ description: 'The carrier code.' }),
              ),
              shippingMethodCode: Schema.optionalKey(
                Schema.String.annotate({ description: 'The shipping method code.' }),
              ),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              additionalData: Schema.optionalKey(QuoteDataTotalsAdditionalDataInterfaceSchema),
              paymentMethod: QuoteDataPaymentInterfaceSchema,
              shippingCarrierCode: Schema.optionalKey(
                Schema.String.annotate({ description: 'The carrier code.' }),
              ),
              shippingMethodCode: Schema.optionalKey(
                Schema.String.annotate({ description: 'The shipping method code.' }),
              ),
            }),
          ),
        ),
      },
    },
  }
export const QuotePaymentMethodManagementV1SetPutQuotepaymentmethodmanagementv1setputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ method: QuoteDataPaymentInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ method: QuoteDataPaymentInterfaceSchema })),
        ),
      },
    },
  }
export const QuoteShipmentEstimationV1EstimateByExtendedAddressPostQuoteshipmentestimationv1estimatebyextendedaddresspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ address: QuoteDataAddressInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ address: QuoteDataAddressInterfaceSchema })),
        ),
      },
    },
  }
export const QuoteShippingMethodManagementV1EstimateByAddressIdPostQuoteshippingmethodmanagementv1estimatebyaddressidpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              addressId: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The estimate address id',
              }),
            }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              addressId: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The estimate address id',
              }),
            }),
          ),
        ),
      },
    },
  }
export const RmaRmaManagementV1SaveRmaPostRmarmamanagementv1savermapostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ rmaDataObject: RmaDataRmaInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ rmaDataObject: RmaDataRmaInterfaceSchema })),
      ),
    },
  },
}
export const SalesOrderRepositoryV1SavePostSalesorderrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataOrderInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ entity: SalesDataOrderInterfaceSchema })),
      ),
    },
  },
}
export const SalesRuleCouponRepositoryV1SavePostSalesrulecouponrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ coupon: SalesRuleDataCouponInterfaceSchema })),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ coupon: SalesRuleDataCouponInterfaceSchema })),
        ),
      },
    },
  }
export const SalesRuleRuleRepositoryV1SavePostSalesrulerulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ rule: SalesRuleDataRuleInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ rule: SalesRuleDataRuleInterfaceSchema })),
      ),
    },
  },
}
export const SharedCatalogCategoryManagementV1AssignCategoriesPostSharedcatalogcategorymanagementv1assigncategoriespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ categories: Schema.Array(CatalogDataCategoryInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ categories: Schema.Array(CatalogDataCategoryInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const SharedCatalogCompanyManagementV1AssignCompaniesPostSharedcatalogcompanymanagementv1assigncompaniespostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ companies: Schema.Array(CompanyDataCompanyInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ companies: Schema.Array(CompanyDataCompanyInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const SharedCatalogProductManagementV1AssignProductsPostSharedcatalogproductmanagementv1assignproductspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ products: Schema.Array(CatalogDataProductInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ products: Schema.Array(CatalogDataProductInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const SharedCatalogSharedCatalogRepositoryV1SavePostSharedcatalogsharedcatalogrepositoryv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }),
          ),
        ),
      },
    },
  }
export const TaxTaxClassRepositoryV1SavePostTaxtaxclassrepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ taxClass: TaxDataTaxClassInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ taxClass: TaxDataTaxClassInterfaceSchema })),
      ),
    },
  },
}
export const TaxTaxRateRepositoryV1SavePostTaxtaxraterepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ taxRate: TaxDataTaxRateInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ taxRate: TaxDataTaxRateInterfaceSchema })),
      ),
    },
  },
}
export const TaxTaxRuleRepositoryV1SavePostTaxtaxrulerepositoryv1savepostbodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ rule: TaxDataTaxRuleInterfaceSchema })),
      ),
    },
    'application/xml': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ rule: TaxDataTaxRuleInterfaceSchema })),
      ),
    },
  },
}
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SaveSearchRequestPutTemandoshippingcollectionpointcartcollectionpointmanagementv1savesearchrequestputbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ countryId: Schema.String, postcode: Schema.String }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ countryId: Schema.String, postcode: Schema.String }),
          ),
        ),
      },
    },
  }
export const TemandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPostTemandoshippingcollectionpointcartcollectionpointmanagementv1selectcollectionpointpostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ entityId: Schema.Number.check(Schema.isInt()) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ entityId: Schema.Number.check(Schema.isInt()) }),
          ),
        ),
      },
    },
  }
export const TemandoShippingQuoteCartCheckoutFieldManagementV1SaveCheckoutFieldsPostTemandoshippingquotecartcheckoutfieldmanagementv1savecheckoutfieldspostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ serviceSelection: Schema.Array(FrameworkAttributeInterfaceSchema) }),
          ),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({ serviceSelection: Schema.Array(FrameworkAttributeInterfaceSchema) }),
          ),
        ),
      },
    },
  }
export const TemandoShippingQuoteCartDeliveryOptionManagementV1SavePostTemandoshippingquotecartdeliveryoptionmanagementv1savepostbodyRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ selectedOption: Schema.String })),
        ),
      },
      'application/xml': {
        schema: resolver(
          Schema.toStandardSchemaV1(Schema.Struct({ selectedOption: Schema.String })),
        ),
      },
    },
  }
