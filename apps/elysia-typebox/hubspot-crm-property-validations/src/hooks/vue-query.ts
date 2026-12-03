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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmPropertyValidations202609ObjectTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
) {
  return ['crm', '/crm/property-validations/2026-09/{objectTypeId}', toValue(params)] as const
}

export function getCrmPropertyValidations202609ObjectTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCrmPropertyValidations202609ObjectTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm['property-validations']
        ['2026-09'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPropertyValidations202609ObjectTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPropertyValidations202609ObjectTypeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmPropertyValidations202609ObjectTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm['property-validations']
          ['2026-09'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0]
  >,
) {
  return [
    'crm',
    '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm['property-validations']
        ['2026-09'](toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPropertyValidations202609ObjectTypeIdPropertyName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm['property-validations']
          ['2026-09'](toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
    >[0]
  >,
) {
  return [
    'crm',
    '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}/rule-type/{ruleType}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm['property-validations']
        ['2026-09'](toValue(params))(toValue(params2))
        ['rule-type'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                  >['rule-type']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                  >['rule-type']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm['property-validations']
          ['2026-09'](toValue(params))(toValue(params2))
          ['rule-type'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeMutationKey() {
  return [
    'crm',
    '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}/rule-type/{ruleType}',
    'PUT',
  ] as const
}

export function getPutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['property-validations']['2026-09']>
            >['rule-type']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['property-validations']
        ['2026-09'](toValue(params))(toValue(params2))
        ['rule-type'](toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm)['property-validations']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                  >['rule-type']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                >['rule-type']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                >['rule-type']
              >['put']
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
  const mutationDefaults =
    getPutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
