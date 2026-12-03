import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAutomationKey() {
  return ['automation'] as const
}

export function getAutomationEmailTemplates202609QueryKey(
  options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/email-templates/2026-09', keyArgs] as const
}

export function getAutomationEmailTemplates202609QueryOptions(
  options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['get']>[0],
) {
  return {
    queryKey: getAutomationEmailTemplates202609QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation['email-templates']['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationEmailTemplates202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationEmailTemplates202609QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationEmailTemplates202609QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation['email-templates']['2026-09'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAutomationEmailTemplates202609MutationKey() {
  return ['automation', '/automation/email-templates/2026-09', 'POST'] as const
}

export function getPostAutomationEmailTemplates202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[0]
      options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationEmailTemplates202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation['email-templates']['2026-09'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationEmailTemplates202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[0]
            options?: Parameters<
              (typeof client.automation)['email-templates']['2026-09']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAutomationEmailTemplates202609MutationOptions<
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

export function getAutomationEmailTemplates202609FoldersQueryKey(
  options?: Parameters<
    (typeof client.automation)['email-templates']['2026-09']['folders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/email-templates/2026-09/folders', keyArgs] as const
}

export function getAutomationEmailTemplates202609FoldersQueryOptions(
  options?: Parameters<
    (typeof client.automation)['email-templates']['2026-09']['folders']['get']
  >[0],
) {
  return {
    queryKey: getAutomationEmailTemplates202609FoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation['email-templates']['2026-09'].folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationEmailTemplates202609Folders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationEmailTemplates202609FoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.automation)['email-templates']['2026-09']['folders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationEmailTemplates202609FoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation['email-templates']['2026-09'].folders.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAutomationEmailTemplates202609TemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.automation)['email-templates']['2026-09']>[0]>,
) {
  return [
    'automation',
    '/automation/email-templates/2026-09/{templateId}',
    toValue(params),
  ] as const
}

export function getAutomationEmailTemplates202609TemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.automation)['email-templates']['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAutomationEmailTemplates202609TemplateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation['email-templates']
        ['2026-09'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationEmailTemplates202609TemplateId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.automation)['email-templates']['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationEmailTemplates202609TemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationEmailTemplates202609TemplateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation['email-templates']
          ['2026-09'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchAutomationEmailTemplates202609TemplateIdMutationKey() {
  return ['automation', '/automation/email-templates/2026-09/{templateId}', 'PATCH'] as const
}

export function getPatchAutomationEmailTemplates202609TemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.automation)['email-templates']['2026-09']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAutomationEmailTemplates202609TemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation['email-templates']
        ['2026-09'](toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAutomationEmailTemplates202609TemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.automation)['email-templates']['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAutomationEmailTemplates202609TemplateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
