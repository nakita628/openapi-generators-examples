import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getActionBuildSuggestersKey() {
  return ['#Action=BuildSuggesters'] as const
}

export function getActionCreateDomainKey() {
  return ['#Action=CreateDomain'] as const
}

export function getActionDefineAnalysisSchemeKey() {
  return ['#Action=DefineAnalysisScheme'] as const
}

export function getActionDefineExpressionKey() {
  return ['#Action=DefineExpression'] as const
}

export function getActionDefineIndexFieldKey() {
  return ['#Action=DefineIndexField'] as const
}

export function getActionDefineSuggesterKey() {
  return ['#Action=DefineSuggester'] as const
}

export function getActionDeleteAnalysisSchemeKey() {
  return ['#Action=DeleteAnalysisScheme'] as const
}

export function getActionDeleteDomainKey() {
  return ['#Action=DeleteDomain'] as const
}

export function getActionDeleteExpressionKey() {
  return ['#Action=DeleteExpression'] as const
}

export function getActionDeleteIndexFieldKey() {
  return ['#Action=DeleteIndexField'] as const
}

export function getActionDeleteSuggesterKey() {
  return ['#Action=DeleteSuggester'] as const
}

export function getActionDescribeAnalysisSchemesKey() {
  return ['#Action=DescribeAnalysisSchemes'] as const
}

export function getActionDescribeAvailabilityOptionsKey() {
  return ['#Action=DescribeAvailabilityOptions'] as const
}

export function getActionDescribeDomainEndpointOptionsKey() {
  return ['#Action=DescribeDomainEndpointOptions'] as const
}

export function getActionDescribeDomainsKey() {
  return ['#Action=DescribeDomains'] as const
}

export function getActionDescribeExpressionsKey() {
  return ['#Action=DescribeExpressions'] as const
}

export function getActionDescribeIndexFieldsKey() {
  return ['#Action=DescribeIndexFields'] as const
}

export function getActionDescribeScalingParametersKey() {
  return ['#Action=DescribeScalingParameters'] as const
}

export function getActionDescribeServiceAccessPoliciesKey() {
  return ['#Action=DescribeServiceAccessPolicies'] as const
}

export function getActionDescribeSuggestersKey() {
  return ['#Action=DescribeSuggesters'] as const
}

export function getActionIndexDocumentsKey() {
  return ['#Action=IndexDocuments'] as const
}

export function getActionListDomainNamesKey() {
  return ['#Action=ListDomainNames'] as const
}

export function getActionUpdateAvailabilityOptionsKey() {
  return ['#Action=UpdateAvailabilityOptions'] as const
}

export function getActionUpdateDomainEndpointOptionsKey() {
  return ['#Action=UpdateDomainEndpointOptions'] as const
}

export function getActionUpdateScalingParametersKey() {
  return ['#Action=UpdateScalingParameters'] as const
}

export function getActionUpdateServiceAccessPoliciesKey() {
  return ['#Action=UpdateServiceAccessPolicies'] as const
}

export function getActionBuildSuggestersQueryKey(
  options: Parameters<(typeof client)['#Action=BuildSuggesters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=BuildSuggesters', '/#Action=BuildSuggesters', keyArgs] as const
}

export function getActionBuildSuggestersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BuildSuggesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BuildSuggesters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=BuildSuggesters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BuildSuggesters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionBuildSuggestersQueryKey>
  >({
    queryKey: getActionBuildSuggestersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=BuildSuggesters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionBuildSuggesters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BuildSuggesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BuildSuggesters']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=BuildSuggesters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionBuildSuggestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BuildSuggesters']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionBuildSuggestersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionBuildSuggestersMutationKey() {
  return ['#Action=BuildSuggesters', '/#Action=BuildSuggesters', 'POST'] as const
}

export function getPostActionBuildSuggestersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BuildSuggesters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BuildSuggesters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BuildSuggesters']['post']>[0]
      options: Parameters<(typeof client)['#Action=BuildSuggesters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBuildSuggestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BuildSuggesters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionBuildSuggesters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BuildSuggesters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=BuildSuggesters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=BuildSuggesters']['post']>[0]
          options: Parameters<(typeof client)['#Action=BuildSuggesters']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionBuildSuggestersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionCreateDomainQueryKey(
  options: Parameters<(typeof client)['#Action=CreateDomain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateDomain', '/#Action=CreateDomain', keyArgs] as const
}

export function getActionCreateDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateDomain']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateDomainQueryKey>
  >({
    queryKey: getActionCreateDomainQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateDomain'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionCreateDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateDomain']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateDomainQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionCreateDomainMutationKey() {
  return ['#Action=CreateDomain', '/#Action=CreateDomain', 'POST'] as const
}

export function getPostActionCreateDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateDomain']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateDomain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionCreateDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateDomain']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateDomain']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateDomain']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDefineAnalysisSchemeQueryKey(
  options: Parameters<(typeof client)['#Action=DefineAnalysisScheme']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DefineAnalysisScheme', '/#Action=DefineAnalysisScheme', keyArgs] as const
}

export function getActionDefineAnalysisSchemeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DefineAnalysisScheme']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineAnalysisScheme']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DefineAnalysisScheme']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DefineAnalysisScheme']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDefineAnalysisSchemeQueryKey>
  >({
    queryKey: getActionDefineAnalysisSchemeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DefineAnalysisScheme'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDefineAnalysisScheme<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DefineAnalysisScheme']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineAnalysisScheme']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DefineAnalysisScheme']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDefineAnalysisSchemeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DefineAnalysisScheme']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDefineAnalysisSchemeQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDefineAnalysisSchemeMutationKey() {
  return ['#Action=DefineAnalysisScheme', '/#Action=DefineAnalysisScheme', 'POST'] as const
}

export function getPostActionDefineAnalysisSchemeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineAnalysisScheme']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DefineAnalysisScheme']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DefineAnalysisScheme']['post']>[0]
      options: Parameters<(typeof client)['#Action=DefineAnalysisScheme']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDefineAnalysisSchemeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DefineAnalysisScheme'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDefineAnalysisScheme<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineAnalysisScheme']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DefineAnalysisScheme']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DefineAnalysisScheme']['post']>[0]
          options: Parameters<(typeof client)['#Action=DefineAnalysisScheme']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDefineAnalysisSchemeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDefineExpressionQueryKey(
  options: Parameters<(typeof client)['#Action=DefineExpression']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DefineExpression', '/#Action=DefineExpression', keyArgs] as const
}

export function getActionDefineExpressionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DefineExpression']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineExpression']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DefineExpression']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DefineExpression']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDefineExpressionQueryKey>
  >({
    queryKey: getActionDefineExpressionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DefineExpression'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDefineExpression<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DefineExpression']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineExpression']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DefineExpression']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDefineExpressionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DefineExpression']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDefineExpressionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDefineExpressionMutationKey() {
  return ['#Action=DefineExpression', '/#Action=DefineExpression', 'POST'] as const
}

export function getPostActionDefineExpressionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineExpression']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DefineExpression']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DefineExpression']['post']>[0]
      options: Parameters<(typeof client)['#Action=DefineExpression']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDefineExpressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DefineExpression'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDefineExpression<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineExpression']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DefineExpression']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DefineExpression']['post']>[0]
          options: Parameters<(typeof client)['#Action=DefineExpression']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDefineExpressionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDefineIndexFieldQueryKey(
  options: Parameters<(typeof client)['#Action=DefineIndexField']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DefineIndexField', '/#Action=DefineIndexField', keyArgs] as const
}

export function getActionDefineIndexFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DefineIndexField']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineIndexField']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DefineIndexField']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DefineIndexField']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDefineIndexFieldQueryKey>
  >({
    queryKey: getActionDefineIndexFieldQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DefineIndexField'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDefineIndexField<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DefineIndexField']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineIndexField']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DefineIndexField']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDefineIndexFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DefineIndexField']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDefineIndexFieldQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDefineIndexFieldMutationKey() {
  return ['#Action=DefineIndexField', '/#Action=DefineIndexField', 'POST'] as const
}

export function getPostActionDefineIndexFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineIndexField']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DefineIndexField']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DefineIndexField']['post']>[0]
      options: Parameters<(typeof client)['#Action=DefineIndexField']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDefineIndexFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DefineIndexField'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDefineIndexField<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineIndexField']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DefineIndexField']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DefineIndexField']['post']>[0]
          options: Parameters<(typeof client)['#Action=DefineIndexField']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDefineIndexFieldMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDefineSuggesterQueryKey(
  options: Parameters<(typeof client)['#Action=DefineSuggester']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DefineSuggester', '/#Action=DefineSuggester', keyArgs] as const
}

export function getActionDefineSuggesterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DefineSuggester']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineSuggester']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DefineSuggester']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DefineSuggester']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDefineSuggesterQueryKey>
  >({
    queryKey: getActionDefineSuggesterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DefineSuggester'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDefineSuggester<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DefineSuggester']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineSuggester']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DefineSuggester']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDefineSuggesterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DefineSuggester']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDefineSuggesterQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDefineSuggesterMutationKey() {
  return ['#Action=DefineSuggester', '/#Action=DefineSuggester', 'POST'] as const
}

export function getPostActionDefineSuggesterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineSuggester']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DefineSuggester']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DefineSuggester']['post']>[0]
      options: Parameters<(typeof client)['#Action=DefineSuggester']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDefineSuggesterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DefineSuggester'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDefineSuggester<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DefineSuggester']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DefineSuggester']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DefineSuggester']['post']>[0]
          options: Parameters<(typeof client)['#Action=DefineSuggester']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDefineSuggesterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDeleteAnalysisSchemeQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteAnalysisScheme']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteAnalysisScheme', '/#Action=DeleteAnalysisScheme', keyArgs] as const
}

export function getActionDeleteAnalysisSchemeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnalysisScheme']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnalysisScheme']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteAnalysisScheme']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAnalysisScheme']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteAnalysisSchemeQueryKey>
  >({
    queryKey: getActionDeleteAnalysisSchemeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteAnalysisScheme'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDeleteAnalysisScheme<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnalysisScheme']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnalysisScheme']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAnalysisScheme']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteAnalysisSchemeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAnalysisScheme']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteAnalysisSchemeQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDeleteAnalysisSchemeMutationKey() {
  return ['#Action=DeleteAnalysisScheme', '/#Action=DeleteAnalysisScheme', 'POST'] as const
}

export function getPostActionDeleteAnalysisSchemeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnalysisScheme']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAnalysisScheme']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteAnalysisScheme']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteAnalysisScheme']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteAnalysisSchemeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteAnalysisScheme'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDeleteAnalysisScheme<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAnalysisScheme']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAnalysisScheme']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteAnalysisScheme']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteAnalysisScheme']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteAnalysisSchemeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDeleteDomainQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteDomain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteDomain', '/#Action=DeleteDomain', keyArgs] as const
}

export function getActionDeleteDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteDomain']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteDomainQueryKey>
  >({
    queryKey: getActionDeleteDomainQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteDomain'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDeleteDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteDomain']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteDomainQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDeleteDomainMutationKey() {
  return ['#Action=DeleteDomain', '/#Action=DeleteDomain', 'POST'] as const
}

export function getPostActionDeleteDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteDomain']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteDomain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDeleteDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteDomain']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteDomain']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteDomain']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDeleteExpressionQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteExpression']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteExpression', '/#Action=DeleteExpression', keyArgs] as const
}

export function getActionDeleteExpressionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteExpression']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteExpression']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteExpression']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteExpression']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteExpressionQueryKey>
  >({
    queryKey: getActionDeleteExpressionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteExpression'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDeleteExpression<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteExpression']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteExpression']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteExpression']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteExpressionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteExpression']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteExpressionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDeleteExpressionMutationKey() {
  return ['#Action=DeleteExpression', '/#Action=DeleteExpression', 'POST'] as const
}

export function getPostActionDeleteExpressionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteExpression']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteExpression']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteExpression']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteExpression']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteExpressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteExpression'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDeleteExpression<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteExpression']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteExpression']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteExpression']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteExpression']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteExpressionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDeleteIndexFieldQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteIndexField']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteIndexField', '/#Action=DeleteIndexField', keyArgs] as const
}

export function getActionDeleteIndexFieldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIndexField']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIndexField']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteIndexField']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIndexField']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteIndexFieldQueryKey>
  >({
    queryKey: getActionDeleteIndexFieldQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteIndexField'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDeleteIndexField<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIndexField']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIndexField']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteIndexField']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteIndexFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteIndexField']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteIndexFieldQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDeleteIndexFieldMutationKey() {
  return ['#Action=DeleteIndexField', '/#Action=DeleteIndexField', 'POST'] as const
}

export function getPostActionDeleteIndexFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIndexField']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIndexField']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteIndexField']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteIndexField']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteIndexFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteIndexField'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDeleteIndexField<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIndexField']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteIndexField']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteIndexField']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteIndexField']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteIndexFieldMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDeleteSuggesterQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteSuggester']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteSuggester', '/#Action=DeleteSuggester', keyArgs] as const
}

export function getActionDeleteSuggesterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSuggester']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSuggester']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteSuggester']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSuggester']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteSuggesterQueryKey>
  >({
    queryKey: getActionDeleteSuggesterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteSuggester'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDeleteSuggester<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSuggester']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSuggester']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSuggester']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSuggesterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSuggester']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteSuggesterQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDeleteSuggesterMutationKey() {
  return ['#Action=DeleteSuggester', '/#Action=DeleteSuggester', 'POST'] as const
}

export function getPostActionDeleteSuggesterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSuggester']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSuggester']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteSuggester']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteSuggester']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteSuggesterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteSuggester'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDeleteSuggester<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSuggester']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSuggester']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteSuggester']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteSuggester']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteSuggesterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeAnalysisSchemesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAnalysisSchemes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeAnalysisSchemes', '/#Action=DescribeAnalysisSchemes', keyArgs] as const
}

export function getActionDescribeAnalysisSchemesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnalysisSchemes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnalysisSchemes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAnalysisSchemes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAnalysisSchemes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAnalysisSchemesQueryKey>
  >({
    queryKey: getActionDescribeAnalysisSchemesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAnalysisSchemes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeAnalysisSchemes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnalysisSchemes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnalysisSchemes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAnalysisSchemes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAnalysisSchemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAnalysisSchemes']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeAnalysisSchemesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDescribeAnalysisSchemesMutationKey() {
  return ['#Action=DescribeAnalysisSchemes', '/#Action=DescribeAnalysisSchemes', 'POST'] as const
}

export function getPostActionDescribeAnalysisSchemesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnalysisSchemes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAnalysisSchemes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAnalysisSchemes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAnalysisSchemes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAnalysisSchemesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAnalysisSchemes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeAnalysisSchemes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAnalysisSchemes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAnalysisSchemes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeAnalysisSchemes']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeAnalysisSchemes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeAnalysisSchemesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeAvailabilityOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAvailabilityOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeAvailabilityOptions',
    '/#Action=DescribeAvailabilityOptions',
    keyArgs,
  ] as const
}

export function getActionDescribeAvailabilityOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAvailabilityOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAvailabilityOptions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAvailabilityOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAvailabilityOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAvailabilityOptionsQueryKey>
  >({
    queryKey: getActionDescribeAvailabilityOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAvailabilityOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeAvailabilityOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAvailabilityOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAvailabilityOptions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAvailabilityOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAvailabilityOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAvailabilityOptions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeAvailabilityOptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDescribeAvailabilityOptionsMutationKey() {
  return [
    '#Action=DescribeAvailabilityOptions',
    '/#Action=DescribeAvailabilityOptions',
    'POST',
  ] as const
}

export function getPostActionDescribeAvailabilityOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAvailabilityOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAvailabilityOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAvailabilityOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAvailabilityOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAvailabilityOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAvailabilityOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeAvailabilityOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAvailabilityOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAvailabilityOptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeAvailabilityOptions']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeAvailabilityOptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeAvailabilityOptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeDomainEndpointOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDomainEndpointOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDomainEndpointOptions',
    '/#Action=DescribeDomainEndpointOptions',
    keyArgs,
  ] as const
}

export function getActionDescribeDomainEndpointOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomainEndpointOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomainEndpointOptions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeDomainEndpointOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDomainEndpointOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeDomainEndpointOptionsQueryKey>
  >({
    queryKey: getActionDescribeDomainEndpointOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeDomainEndpointOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeDomainEndpointOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomainEndpointOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomainEndpointOptions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDomainEndpointOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeDomainEndpointOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDomainEndpointOptions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeDomainEndpointOptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDescribeDomainEndpointOptionsMutationKey() {
  return [
    '#Action=DescribeDomainEndpointOptions',
    '/#Action=DescribeDomainEndpointOptions',
    'POST',
  ] as const
}

export function getPostActionDescribeDomainEndpointOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomainEndpointOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDomainEndpointOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDomainEndpointOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDomainEndpointOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDomainEndpointOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDomainEndpointOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeDomainEndpointOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomainEndpointOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDomainEndpointOptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeDomainEndpointOptions']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeDomainEndpointOptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeDomainEndpointOptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeDomainsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDomains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDomains', '/#Action=DescribeDomains', keyArgs] as const
}

export function getActionDescribeDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomains']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeDomains']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDomains']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeDomainsQueryKey>
  >({
    queryKey: getActionDescribeDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeDomains'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeDomains<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomains']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDomains']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDomains']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeDomainsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDescribeDomainsMutationKey() {
  return ['#Action=DescribeDomains', '/#Action=DescribeDomains', 'POST'] as const
}

export function getPostActionDescribeDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDomains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDomains']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDomains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDomains'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDomains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDomains']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeDomains']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeDomains']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeDomainsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeExpressionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeExpressions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeExpressions', '/#Action=DescribeExpressions', keyArgs] as const
}

export function getActionDescribeExpressionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeExpressions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeExpressions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeExpressions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeExpressions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeExpressionsQueryKey>
  >({
    queryKey: getActionDescribeExpressionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeExpressions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeExpressions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeExpressions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeExpressions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeExpressions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeExpressionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeExpressions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeExpressionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDescribeExpressionsMutationKey() {
  return ['#Action=DescribeExpressions', '/#Action=DescribeExpressions', 'POST'] as const
}

export function getPostActionDescribeExpressionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeExpressions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeExpressions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeExpressions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeExpressions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeExpressionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeExpressions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeExpressions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeExpressions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeExpressions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeExpressions']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeExpressions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeExpressionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeIndexFieldsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeIndexFields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeIndexFields', '/#Action=DescribeIndexFields', keyArgs] as const
}

export function getActionDescribeIndexFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeIndexFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeIndexFields']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeIndexFields']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeIndexFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeIndexFieldsQueryKey>
  >({
    queryKey: getActionDescribeIndexFieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeIndexFields'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeIndexFields<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeIndexFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeIndexFields']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeIndexFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeIndexFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeIndexFields']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeIndexFieldsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDescribeIndexFieldsMutationKey() {
  return ['#Action=DescribeIndexFields', '/#Action=DescribeIndexFields', 'POST'] as const
}

export function getPostActionDescribeIndexFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeIndexFields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeIndexFields']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeIndexFields']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeIndexFields']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeIndexFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeIndexFields'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeIndexFields<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeIndexFields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeIndexFields']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeIndexFields']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeIndexFields']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeIndexFieldsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeScalingParametersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeScalingParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeScalingParameters',
    '/#Action=DescribeScalingParameters',
    keyArgs,
  ] as const
}

export function getActionDescribeScalingParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingParameters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeScalingParameters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScalingParameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeScalingParametersQueryKey>
  >({
    queryKey: getActionDescribeScalingParametersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeScalingParameters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeScalingParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingParameters']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeScalingParameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeScalingParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeScalingParameters']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeScalingParametersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDescribeScalingParametersMutationKey() {
  return [
    '#Action=DescribeScalingParameters',
    '/#Action=DescribeScalingParameters',
    'POST',
  ] as const
}

export function getPostActionDescribeScalingParametersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScalingParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeScalingParameters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeScalingParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeScalingParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeScalingParameters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeScalingParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScalingParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeScalingParameters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeScalingParameters']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeScalingParameters']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeScalingParametersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeServiceAccessPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeServiceAccessPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeServiceAccessPolicies',
    '/#Action=DescribeServiceAccessPolicies',
    keyArgs,
  ] as const
}

export function getActionDescribeServiceAccessPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceAccessPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceAccessPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeServiceAccessPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeServiceAccessPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeServiceAccessPoliciesQueryKey>
  >({
    queryKey: getActionDescribeServiceAccessPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeServiceAccessPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeServiceAccessPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceAccessPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceAccessPolicies']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeServiceAccessPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeServiceAccessPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeServiceAccessPolicies']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeServiceAccessPoliciesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDescribeServiceAccessPoliciesMutationKey() {
  return [
    '#Action=DescribeServiceAccessPolicies',
    '/#Action=DescribeServiceAccessPolicies',
    'POST',
  ] as const
}

export function getPostActionDescribeServiceAccessPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceAccessPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeServiceAccessPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeServiceAccessPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeServiceAccessPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeServiceAccessPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeServiceAccessPolicies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeServiceAccessPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeServiceAccessPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeServiceAccessPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeServiceAccessPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeServiceAccessPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeServiceAccessPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeSuggestersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeSuggesters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeSuggesters', '/#Action=DescribeSuggesters', keyArgs] as const
}

export function getActionDescribeSuggestersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSuggesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSuggesters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeSuggesters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSuggesters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeSuggestersQueryKey>
  >({
    queryKey: getActionDescribeSuggestersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeSuggesters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeSuggesters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSuggesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSuggesters']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSuggesters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeSuggestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeSuggesters']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeSuggestersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDescribeSuggestersMutationKey() {
  return ['#Action=DescribeSuggesters', '/#Action=DescribeSuggesters', 'POST'] as const
}

export function getPostActionDescribeSuggestersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSuggesters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSuggesters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeSuggesters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeSuggesters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeSuggestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeSuggesters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeSuggesters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSuggesters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSuggesters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeSuggesters']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeSuggesters']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeSuggestersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionIndexDocumentsQueryKey(
  options: Parameters<(typeof client)['#Action=IndexDocuments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=IndexDocuments', '/#Action=IndexDocuments', keyArgs] as const
}

export function getActionIndexDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=IndexDocuments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=IndexDocuments']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=IndexDocuments']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=IndexDocuments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionIndexDocumentsQueryKey>
  >({
    queryKey: getActionIndexDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=IndexDocuments'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionIndexDocuments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=IndexDocuments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=IndexDocuments']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=IndexDocuments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionIndexDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=IndexDocuments']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionIndexDocumentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionIndexDocumentsMutationKey() {
  return ['#Action=IndexDocuments', '/#Action=IndexDocuments', 'POST'] as const
}

export function getPostActionIndexDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=IndexDocuments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=IndexDocuments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=IndexDocuments']['post']>[0]
      options: Parameters<(typeof client)['#Action=IndexDocuments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionIndexDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=IndexDocuments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionIndexDocuments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=IndexDocuments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=IndexDocuments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=IndexDocuments']['post']>[0]
          options: Parameters<(typeof client)['#Action=IndexDocuments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionIndexDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionListDomainNamesQueryKey(
  options: Parameters<(typeof client)['#Action=ListDomainNames']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListDomainNames', '/#Action=ListDomainNames', keyArgs] as const
}

export function getActionListDomainNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListDomainNames']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDomainNames']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListDomainNames']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListDomainNames']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListDomainNamesQueryKey>
  >({
    queryKey: getActionListDomainNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListDomainNames'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionListDomainNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListDomainNames']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDomainNames']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListDomainNames']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListDomainNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListDomainNames']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListDomainNamesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionListDomainNamesMutationKey() {
  return ['#Action=ListDomainNames', '/#Action=ListDomainNames', 'POST'] as const
}

export function getPostActionListDomainNamesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDomainNames']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListDomainNames']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=ListDomainNames']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListDomainNames']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListDomainNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListDomainNames'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionListDomainNames<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListDomainNames']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListDomainNames']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=ListDomainNames']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListDomainNames']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListDomainNamesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionUpdateAvailabilityOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateAvailabilityOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateAvailabilityOptions',
    '/#Action=UpdateAvailabilityOptions',
    keyArgs,
  ] as const
}

export function getActionUpdateAvailabilityOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAvailabilityOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAvailabilityOptions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateAvailabilityOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAvailabilityOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateAvailabilityOptionsQueryKey>
  >({
    queryKey: getActionUpdateAvailabilityOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateAvailabilityOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionUpdateAvailabilityOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAvailabilityOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAvailabilityOptions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAvailabilityOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateAvailabilityOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAvailabilityOptions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateAvailabilityOptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionUpdateAvailabilityOptionsMutationKey() {
  return [
    '#Action=UpdateAvailabilityOptions',
    '/#Action=UpdateAvailabilityOptions',
    'POST',
  ] as const
}

export function getPostActionUpdateAvailabilityOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAvailabilityOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAvailabilityOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateAvailabilityOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateAvailabilityOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateAvailabilityOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateAvailabilityOptions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionUpdateAvailabilityOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAvailabilityOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAvailabilityOptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateAvailabilityOptions']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateAvailabilityOptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateAvailabilityOptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionUpdateDomainEndpointOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateDomainEndpointOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateDomainEndpointOptions',
    '/#Action=UpdateDomainEndpointOptions',
    keyArgs,
  ] as const
}

export function getActionUpdateDomainEndpointOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateDomainEndpointOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateDomainEndpointOptions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateDomainEndpointOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateDomainEndpointOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateDomainEndpointOptionsQueryKey>
  >({
    queryKey: getActionUpdateDomainEndpointOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateDomainEndpointOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionUpdateDomainEndpointOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateDomainEndpointOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateDomainEndpointOptions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateDomainEndpointOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateDomainEndpointOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateDomainEndpointOptions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateDomainEndpointOptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionUpdateDomainEndpointOptionsMutationKey() {
  return [
    '#Action=UpdateDomainEndpointOptions',
    '/#Action=UpdateDomainEndpointOptions',
    'POST',
  ] as const
}

export function getPostActionUpdateDomainEndpointOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateDomainEndpointOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateDomainEndpointOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateDomainEndpointOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateDomainEndpointOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateDomainEndpointOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateDomainEndpointOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionUpdateDomainEndpointOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateDomainEndpointOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateDomainEndpointOptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateDomainEndpointOptions']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateDomainEndpointOptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateDomainEndpointOptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionUpdateScalingParametersQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateScalingParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateScalingParameters', '/#Action=UpdateScalingParameters', keyArgs] as const
}

export function getActionUpdateScalingParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateScalingParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateScalingParameters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateScalingParameters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateScalingParameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateScalingParametersQueryKey>
  >({
    queryKey: getActionUpdateScalingParametersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateScalingParameters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionUpdateScalingParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateScalingParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateScalingParameters']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateScalingParameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateScalingParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateScalingParameters']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateScalingParametersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionUpdateScalingParametersMutationKey() {
  return ['#Action=UpdateScalingParameters', '/#Action=UpdateScalingParameters', 'POST'] as const
}

export function getPostActionUpdateScalingParametersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateScalingParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateScalingParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateScalingParameters']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateScalingParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateScalingParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateScalingParameters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionUpdateScalingParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateScalingParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateScalingParameters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateScalingParameters']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateScalingParameters']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateScalingParametersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionUpdateServiceAccessPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateServiceAccessPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateServiceAccessPolicies',
    '/#Action=UpdateServiceAccessPolicies',
    keyArgs,
  ] as const
}

export function getActionUpdateServiceAccessPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceAccessPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceAccessPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateServiceAccessPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateServiceAccessPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateServiceAccessPoliciesQueryKey>
  >({
    queryKey: getActionUpdateServiceAccessPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateServiceAccessPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionUpdateServiceAccessPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceAccessPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceAccessPolicies']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateServiceAccessPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateServiceAccessPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateServiceAccessPolicies']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateServiceAccessPoliciesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionUpdateServiceAccessPoliciesMutationKey() {
  return [
    '#Action=UpdateServiceAccessPolicies',
    '/#Action=UpdateServiceAccessPolicies',
    'POST',
  ] as const
}

export function getPostActionUpdateServiceAccessPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceAccessPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateServiceAccessPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateServiceAccessPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateServiceAccessPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateServiceAccessPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateServiceAccessPolicies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionUpdateServiceAccessPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateServiceAccessPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateServiceAccessPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateServiceAccessPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateServiceAccessPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateServiceAccessPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
