import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getActionMetadataUrlPathPlaceholderKey() {
  return ['action.metadata_url_path_placeholder'] as const
}

export function getActionOnChangeCallbackPathPlaceholderKey() {
  return ['action.on_change_callback_path_placeholder'] as const
}

export function getActionOnSubmitCallbackPathPlaceholderKey() {
  return ['action.on_submit_callback_path_placeholder'] as const
}

export function getFormMetadataUrlPathPlaceholderKey() {
  return ['form_metadata_url_path_placeholder'] as const
}

export function getModalFormTypeaheadUrlPathPlaceholderKey() {
  return ['modal_form_typeahead_url_path_placeholder'] as const
}

export function getOnChangeCallbackPathPlaceholderKey() {
  return ['on_change_callback_path_placeholder'] as const
}

export function getOnSubmitCallbackPathPlaceholderKey() {
  return ['on_submit_callback_path_placeholder'] as const
}

export function getResourceAttachUrlPathPlaceholderKey() {
  return ['resource_attach_url_path_placeholder'] as const
}

export function getResourceTypeaheadUrlPathPlaceholderKey() {
  return ['resource_typeahead_url_path_placeholder'] as const
}

export function getRuleActionTypeaheadUrlPathPlaceholderKey() {
  return ['rule_action_typeahead_url_path_placeholder'] as const
}

export function getRunActionUrlPathPlaceholderKey() {
  return ['run_action_url_path_placeholder'] as const
}

export function getWidgetMetadataUrlPathPlaceholderKey() {
  return ['widget_metadata_url_path_placeholder'] as const
}

export function getWidgetMetadataUrlPathPlaceholderQueryKey() {
  return ['widget_metadata_url_path_placeholder', '/widget_metadata_url_path_placeholder'] as const
}

export function getWidgetMetadataUrlPathPlaceholderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.widget_metadata_url_path_placeholder.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWidgetMetadataUrlPathPlaceholderQueryKey>
  >({
    queryKey: getWidgetMetadataUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.widget_metadata_url_path_placeholder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWidgetMetadataUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWidgetMetadataUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.widget_metadata_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWidgetMetadataUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWidgetMetadataUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.widget_metadata_url_path_placeholder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWidgetMetadataUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.widget_metadata_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWidgetMetadataUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostResourceAttachUrlPathPlaceholderMutationKey() {
  return [
    'resource_attach_url_path_placeholder',
    '/resource_attach_url_path_placeholder',
    'POST',
  ] as const
}

export function getPostResourceAttachUrlPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.resource_attach_url_path_placeholder.post>[0]
      options?: Parameters<typeof client.resource_attach_url_path_placeholder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourceAttachUrlPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resource_attach_url_path_placeholder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourceAttachUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.resource_attach_url_path_placeholder.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.resource_attach_url_path_placeholder.post>[0]
          options?: Parameters<typeof client.resource_attach_url_path_placeholder.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourceAttachUrlPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResourceTypeaheadUrlPathPlaceholderQueryKey() {
  return [
    'resource_typeahead_url_path_placeholder',
    '/resource_typeahead_url_path_placeholder',
  ] as const
}

export function getResourceTypeaheadUrlPathPlaceholderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.resource_typeahead_url_path_placeholder.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourceTypeaheadUrlPathPlaceholderQueryKey>
  >({
    queryKey: getResourceTypeaheadUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resource_typeahead_url_path_placeholder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourceTypeaheadUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourceTypeaheadUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resource_typeahead_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourceTypeaheadUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourceTypeaheadUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.resource_typeahead_url_path_placeholder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourceTypeaheadUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resource_typeahead_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourceTypeaheadUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormMetadataUrlPathPlaceholderQueryKey() {
  return ['form_metadata_url_path_placeholder', '/form_metadata_url_path_placeholder'] as const
}

export function getFormMetadataUrlPathPlaceholderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.form_metadata_url_path_placeholder.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormMetadataUrlPathPlaceholderQueryKey>
  >({
    queryKey: getFormMetadataUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.form_metadata_url_path_placeholder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormMetadataUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormMetadataUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.form_metadata_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormMetadataUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormMetadataUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.form_metadata_url_path_placeholder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormMetadataUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.form_metadata_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormMetadataUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getModalFormTypeaheadUrlPathPlaceholderQueryKey() {
  return [
    'modal_form_typeahead_url_path_placeholder',
    '/modal_form_typeahead_url_path_placeholder',
  ] as const
}

export function getModalFormTypeaheadUrlPathPlaceholderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.modal_form_typeahead_url_path_placeholder.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModalFormTypeaheadUrlPathPlaceholderQueryKey>
  >({
    queryKey: getModalFormTypeaheadUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.modal_form_typeahead_url_path_placeholder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useModalFormTypeaheadUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModalFormTypeaheadUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.modal_form_typeahead_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getModalFormTypeaheadUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseModalFormTypeaheadUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.modal_form_typeahead_url_path_placeholder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModalFormTypeaheadUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.modal_form_typeahead_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getModalFormTypeaheadUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRuleActionTypeaheadUrlPathPlaceholderQueryKey() {
  return [
    'rule_action_typeahead_url_path_placeholder',
    '/rule_action_typeahead_url_path_placeholder',
  ] as const
}

export function getRuleActionTypeaheadUrlPathPlaceholderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.rule_action_typeahead_url_path_placeholder.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRuleActionTypeaheadUrlPathPlaceholderQueryKey>
  >({
    queryKey: getRuleActionTypeaheadUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rule_action_typeahead_url_path_placeholder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRuleActionTypeaheadUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRuleActionTypeaheadUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rule_action_typeahead_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRuleActionTypeaheadUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRuleActionTypeaheadUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.rule_action_typeahead_url_path_placeholder.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRuleActionTypeaheadUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rule_action_typeahead_url_path_placeholder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRuleActionTypeaheadUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOnChangeCallbackPathPlaceholderMutationKey() {
  return [
    'on_change_callback_path_placeholder',
    '/on_change_callback_path_placeholder',
    'POST',
  ] as const
}

export function getPostOnChangeCallbackPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.on_change_callback_path_placeholder.post>[0]
      options?: Parameters<typeof client.on_change_callback_path_placeholder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOnChangeCallbackPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.on_change_callback_path_placeholder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOnChangeCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.on_change_callback_path_placeholder.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.on_change_callback_path_placeholder.post>[0]
          options?: Parameters<typeof client.on_change_callback_path_placeholder.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOnChangeCallbackPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOnSubmitCallbackPathPlaceholderMutationKey() {
  return [
    'on_submit_callback_path_placeholder',
    '/on_submit_callback_path_placeholder',
    'POST',
  ] as const
}

export function getPostOnSubmitCallbackPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.on_submit_callback_path_placeholder.post>[0]
      options?: Parameters<typeof client.on_submit_callback_path_placeholder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOnSubmitCallbackPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.on_submit_callback_path_placeholder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOnSubmitCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.on_submit_callback_path_placeholder.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.on_submit_callback_path_placeholder.post>[0]
          options?: Parameters<typeof client.on_submit_callback_path_placeholder.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOnSubmitCallbackPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRunActionUrlPathPlaceholderMutationKey() {
  return ['run_action_url_path_placeholder', '/run_action_url_path_placeholder', 'POST'] as const
}

export function getPostRunActionUrlPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.run_action_url_path_placeholder.post>[0]
      options?: Parameters<typeof client.run_action_url_path_placeholder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRunActionUrlPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.run_action_url_path_placeholder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRunActionUrlPathPlaceholder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.run_action_url_path_placeholder.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.run_action_url_path_placeholder.post>[0]
          options?: Parameters<typeof client.run_action_url_path_placeholder.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRunActionUrlPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionMetadataUrlPathPlaceholderQueryKey() {
  return ['action.metadata_url_path_placeholder', '/action.metadata_url_path_placeholder'] as const
}

export function getActionMetadataUrlPathPlaceholderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['action.metadata_url_path_placeholder']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionMetadataUrlPathPlaceholderQueryKey>
  >({
    queryKey: getActionMetadataUrlPathPlaceholderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['action.metadata_url_path_placeholder'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionMetadataUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionMetadataUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['action.metadata_url_path_placeholder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getActionMetadataUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionMetadataUrlPathPlaceholder<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['action.metadata_url_path_placeholder']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionMetadataUrlPathPlaceholderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['action.metadata_url_path_placeholder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getActionMetadataUrlPathPlaceholderQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionOnChangeCallbackPathPlaceholderMutationKey() {
  return [
    'action.on_change_callback_path_placeholder',
    '/action.on_change_callback_path_placeholder',
    'POST',
  ] as const
}

export function getPostActionOnChangeCallbackPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['action.on_change_callback_path_placeholder']['post']>[0]
      options?: Parameters<(typeof client)['action.on_change_callback_path_placeholder']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionOnChangeCallbackPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['action.on_change_callback_path_placeholder'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionOnChangeCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['action.on_change_callback_path_placeholder']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['action.on_change_callback_path_placeholder']['post']>[0]
          options?: Parameters<
            (typeof client)['action.on_change_callback_path_placeholder']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionOnChangeCallbackPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionOnSubmitCallbackPathPlaceholderMutationKey() {
  return [
    'action.on_submit_callback_path_placeholder',
    '/action.on_submit_callback_path_placeholder',
    'POST',
  ] as const
}

export function getPostActionOnSubmitCallbackPathPlaceholderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['action.on_submit_callback_path_placeholder']['post']>[0]
      options?: Parameters<(typeof client)['action.on_submit_callback_path_placeholder']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionOnSubmitCallbackPathPlaceholderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['action.on_submit_callback_path_placeholder'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionOnSubmitCallbackPathPlaceholder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['action.on_submit_callback_path_placeholder']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['action.on_submit_callback_path_placeholder']['post']>[0]
          options?: Parameters<
            (typeof client)['action.on_submit_callback_path_placeholder']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionOnSubmitCallbackPathPlaceholderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
